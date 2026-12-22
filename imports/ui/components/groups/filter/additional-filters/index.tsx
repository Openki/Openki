import { useTranslation } from "react-i18next";

import { useCurrentRegionId } from "/imports/ui/hooks/useCurrentRegion";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";
import { cx } from "/imports/utils/cx";
import { predefinedRole } from "/imports/api/groups/lib/Role";

import { FilterCategories } from "/imports/ui/components/filter-categories";
import { FormControl } from "/imports/ui/components/form-control";
import { RoleIcon } from "/imports/ui/components/RoleIcon";
import { RoleEntity } from "/imports/utils/PublicSettings";

import "./styles.scss";

export interface RolesFilterProps {
  regionId: string;
  needsRole: string[];
  onNeedsRoleClick: (role: string) => void;
  onNeedsRoleMouseOver: (role: string) => void;
  onNeedsRoleMouseOut: (role: string) => void;
}

function RolesFilter({
  regionId,
  needsRole,
  onNeedsRoleClick,
  onNeedsRoleMouseOver,
  onNeedsRoleMouseOut,
}: RolesFilterProps) {
  const { t } = useTranslation();
  const [isLoadingRoles, regionRoles] = useRegionRoles(regionId);

  const filterableRoles = regionRoles.filter((role) => role.appearance.filter !== false);

  if (isLoadingRoles() || filterableRoles.length === 0) {
    return null;
  }

  return (
    <div aria-labelledby="filter-group-roles" className="col-md-3 filter-component" role="group">
      <h5 className="filter-component-header" id="find-filter-groups">
        {t("find.filter.groupRoles", "Roles")}
      </h5>
      <RolesButton
        regionRoles={filterableRoles}
        needsRole={needsRole}
        onNeedsRoleClick={onNeedsRoleClick}
        onNeedsRoleMouseOver={onNeedsRoleMouseOver}
        onNeedsRoleMouseOut={onNeedsRoleMouseOut}
      />
    </div>
  );
}

interface RolesButtonProps {
  regionRoles: RoleEntity[];
  needsRole: string[];
  onNeedsRoleClick: (role: string) => void;
  onNeedsRoleMouseOver: (role: string) => void;
  onNeedsRoleMouseOut: (role: string) => void;
}

function RolesButton({
  regionRoles,
  needsRole,
  onNeedsRoleMouseOver,
  onNeedsRoleMouseOut,
  onNeedsRoleClick,
}: RolesButtonProps) {
  const { roleNeeded } = useRoleDisplay(regionRoles);

  return (
    <div className="d-flex flex-column gap-1">
      {regionRoles.map((regionRole) => {
        const role = predefinedRole(regionRole.id);
        const active = needsRole?.includes(role.id);
        return (
          <button
            key={role.id}
            id={`groups-filter-role-${role.id}`}
            className={cx("filter-group-role", active && "active")}
            type="button"
            onMouseOver={() => onNeedsRoleMouseOver(role.id)}
            onMouseOut={() => onNeedsRoleMouseOut(role.id)}
            onClick={() => onNeedsRoleClick(role.id)}
          >
            <span className="filter-group-role-icon me-2 px-2 py-1 d-inline-block">
              <RoleIcon role={role} regionRoles={regionRoles} />
            </span>
            {roleNeeded(role)}
            {active && <i className="ms-1 fa-solid fa-check" />}
          </button>
        );
      })}
    </div>
  );
}

export interface Props {
  categories: string[];
  onCategoriesChange: (categories: string[]) => void;
  needsRole: string[];
  onNeedsRoleClick: (role: string) => void;
  onNeedsRoleMouseOver: (role: string) => void;
  onNeedsRoleMouseOut: (role: string) => void;
  sort: string;
  onSortChange: (sort: string) => void;
}

export function AdditionalFilters(props: Props) {
  const { t } = useTranslation();
  const currentRegionId = useCurrentRegionId();

  return (
    <>
      {/*
        NOTE: Since regions can have different roles, the current role-based filters
        don't work for "All regions" because we could potentially need to show 20+ roles.
        We need a better UI to filter by roles and until we fix this properly, we hide the
        role-based filtering when "All regions is selected".
      */}
      {!!currentRegionId && (
        <RolesFilter
          regionId={currentRegionId}
          needsRole={props.needsRole}
          onNeedsRoleClick={props.onNeedsRoleClick}
          onNeedsRoleMouseOver={props.onNeedsRoleMouseOver}
          onNeedsRoleMouseOut={props.onNeedsRoleMouseOut}
        />
      )}
      <div className="col-md-3 filter-component">
        <label className="form-label" htmlFor="groups-filter-categories">
          {t("find.filter.categories", "Categories")}
        </label>
        <FilterCategories
          inputId="groups-filter-categories"
          categories={props.categories}
          onChange={props.onCategoriesChange}
        />
        <div className="mt-3">
          <FormControl
            id="groups-sort"
            type="select"
            label={t("find.filter.sort.label", "Sort by")}
            options={{
              "": t("find.filter.sort.lastChanged", "Last changed"),
              "-time_created": t("find.filter.sort.lastCreated", "Last created"),
              "-interested": t("find.filter.sort.mostInterested", "Most interested"),
            }}
            value={props.sort}
            onChange={props.onSortChange}
          />
        </div>
      </div>
    </>
  );
}
