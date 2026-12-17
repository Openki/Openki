import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  components,
  createFilter,
  InputProps,
  MenuProps,
  MultiValueRemoveProps,
} from "react-select";
import { uniq } from "es-toolkit/compat";

import { GroupRole } from "/imports/api/groups/groups";
import { OrganizationModel } from "/imports/api/organizations/organizations";
import { predefinedRole, RoleType } from "/imports/api/groups/lib/Role";
import { isCustom, isSameRole } from "/imports/api/groups/lib/isRole";
import { uniqGroupRole } from "/imports/api/groups/lib/uniqGroupRole";

import { useRegionRoles } from "../../../hooks/useRegionRoles";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { slug } from "/imports/utils/string-tools";

import { ReactSelectCreate } from "/imports/ui/components/react-select/ReactSelectCreate";
import { RoleIcon } from "/imports/ui/components/RoleIcon";
import { ReactSelect } from "/imports/ui/components/react-select";

interface Props {
  regionId: string;

  organizations: OrganizationModel[];

  value: GroupRole[] | undefined;

  isNewGroup: boolean;

  onChange: (role: Props["value"]) => void;
}

interface RoleOption {
  role: GroupRole;
  value: string;
  ariaLabel: string;
  label: React.JSX.Element;
}

function buildId(role: GroupRole) {
  switch (role.type) {
    case RoleType.Predefined:
      return `${role.id}-${role.type}`;

    case RoleType.Custom:
      return `${slug(role.label)}-${role.type}`;

    default:
      throw new Error("Unexpected value for role.type");
  }
}

function CustomMultiValueRemove(props: MultiValueRemoveProps<RoleOption>) {
  const { t } = useTranslation();
  const { role } = props.data;

  return (
    <components.MultiValueRemove
      {...props}
      innerProps={{
        ...props.innerProps,
        id: `role-select-${buildId(role)}`,
        "aria-label": t("group.edit.needs.role.ariaLabel", 'Remove "{ROLE}"', {
          ROLE: props.data.ariaLabel,
        }),
      }}
    />
  );
}

function CustomInput(props: InputProps<RoleOption, true>) {
  return (
    <components.Input
      {...props}
      aria-describedby={`group-edit-role-help ${props["aria-describedby"]}`}
    />
  );
}

const buildMenuWithHint = (show: boolean, hint: string) =>
  function CustomMenu(props: MenuProps<RoleOption, true>) {
    return (
      <components.Menu {...props}>
        {show && <div className="form-text px-3 py-2">{hint}</div>}
        {props.children}
      </components.Menu>
    );
  };

export function RoleSelect({
  regionId,
  organizations,
  value: outerValue,
  isNewGroup,
  onChange,
}: Props) {
  const { t } = useTranslation();
  const [isLoadingRegionRoles, regionRoles, region] = useRegionRoles(regionId);
  const [inputValue, setInputValue] = useState("");

  const { roleShort, roleDescription } = useRoleDisplay(regionRoles);

  const disabledCreateRoles = useMemo(() => {
    return uniq(organizations.flatMap(({ disableCreateRoles }) => disableCreateRoles ?? []));
  }, [organizations]);

  function availableRoles() {
    if (isLoadingRegionRoles()) {
      return [];
    }

    return regionRoles
      .filter((role) => {
        // Skip non-editable roles
        if (!role.behavior.editable) {
          return false;
        }

        if (isNewGroup && disabledCreateRoles.includes(role.id)) {
          return false;
        }

        return true;
      })
      .map((r) => predefinedRole(r.id));
  }

  function isRoleEnabled(roleId: string) {
    return regionRoles.find((regionRole) => regionRole.id === roleId)?.behavior.preset || false;
  }

  useEffect(() => {
    if (isLoadingRegionRoles()) {
      return;
    }
    // When no roles have yet been defined, initialize with the preset roles.
    // NOTE: This data loading should ideally be handled in the parent component instead.
    // The parent Edit component knows about outerValue, isNewGroup and can load the availableRoles too.
    // However, we might need to create a custom hook to load available region roles, which re-runs
    // multiple times until get the expected data.
    if (!outerValue && isNewGroup) {
      onChange(availableRoles().filter((r) => isRoleEnabled(r.id)));
    }
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingRegionRoles]);

  if (isLoadingRegionRoles()) {
    return null;
  }

  const value = outerValue || [];

  const options = availableRoles()
    .filter((r) => !value.some((v) => isSameRole(r, v)))
    .map((r) => ({
      role: r,
      value: buildId(r),
      ariaLabel: roleShort(r),
      label: (
        <>
          <RoleIcon role={r} regionRoles={regionRoles} /> {roleDescription(r)}
        </>
      ),
    }));

  const selectValue = value
    .filter((r) => isCustom(r) || availableRoles().some((o) => isSameRole(r, o)))
    .map((r) => ({
      role: r,
      value: buildId(r),
      ariaLabel: roleShort(r),
      label: (
        <>
          <RoleIcon role={r} regionRoles={regionRoles} /> {roleShort(r)}
        </>
      ),
    }));

  const commonSelectProps = {
    inputId: "group-edit-role-select",
    isMulti: true,
    isClearable: false,
    isSearchable: true,
    hideSelectedOptions: true,
    components: {
      Input: CustomInput,
      MultiValueRemove: CustomMultiValueRemove,
    },
    options,
    value: selectValue,
  } as const;

  // Mirrors the filtering react-select applies to the rendered menu, so the hint
  // can be hidden exactly when no option is left and noOptionsMessage is shown.
  const roleFilter = createFilter<RoleOption>({
    stringify: (option) =>
      `${roleDescription(option.data.role)} ${roleShort(option.data.role)} ${option.value}`,
  });

  const hasVisibleOptions = options.some((roleOption) =>
    roleFilter(
      { data: roleOption, value: roleOption.value, label: roleOption.ariaLabel },
      inputValue,
    ),
  );

  const hint = t(
    "group.edit.needs.role.hint",
    "Missing a role? Propose a new one for others to take on.",
  );

  return (
    <div className="col-md">
      <label className="form-label" htmlFor="group-edit-role-select">
        {t("group.edit.needs.role", "Roles")}
        <small> {t("_inputField.optional")}</small>
      </label>
      {region?.allowUserCustomRoleCreation ? (
        <ReactSelectCreate
          createOptionPosition="first"
          {...commonSelectProps}
          components={{
            ...commonSelectProps.components,
            Menu: buildMenuWithHint(hasVisibleOptions, hint),
          }}
          placeholder={t("group.edit.needs.role.placeholder", "Create roles or select")}
          formatCreateLabel={(inputValue) =>
            t("group.edit.needs.role.create", 'Create role "{ROLE}"', {
              ROLE: inputValue,
            })
          }
          noOptionsMessage={() => hint}
          onInputChange={(newValue) => setInputValue(newValue)}
          filterOption={roleFilter}
          onCreateOption={(newValue) =>
            onChange(uniqGroupRole([...value, { id: "", label: newValue, type: "custom" }]))
          }
          onChange={(newValue) => onChange(newValue.map(({ role }) => role))}
        />
      ) : (
        <ReactSelect
          {...commonSelectProps}
          placeholder={t("group.edit.needs.role.selectOnly.placeholder", "Select")}
          noOptionsMessage={() => t("group.edit.needs.role.selectOnly.noOptions", "No roles")}
          onChange={(newValue) => onChange(newValue.map(({ role }) => role))}
        />
      )}
      <div id="group-edit-role-help" className="form-text">
        {t(
          "group.edit.needs.role.help",
          "Define roles to share responsibilities among group members.",
        )}
      </div>
    </div>
  );
}
