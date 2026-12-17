import { useRef } from "react";
import { useTranslation } from "react-i18next";

import { GroupMember, GroupRole } from "/imports/api/groups/groups";
import { isPredefined } from "/imports/api/groups/lib/isRole";

import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { RoleEntity } from "/imports/utils/PublicSettings";

import "./styles.scss";

export interface Props {
  regionRoles: RoleEntity[];
  member: GroupMember;
  role: GroupRole;
  onClick: () => void;
}

export function RemoveFromRoleDropdown({ regionRoles, member, role, onClick }: Props) {
  const { t } = useTranslation();
  const user = useUser();
  const { roleShort } = useRoleDisplay(regionRoles);
  const tooltipRef = useRef<HTMLElement | null>(null);

  const isNotPrivilegedSelf = member.user === user?._id && !user?.hasPrivilege("admin");

  const isProposalRole =
    isPredefined(role) && Boolean(regionRoles.find((r) => r.id === role.id)?.appearance.proposal);

  return (
    <span
      className="dropdown"
      data-bs-title={t("group.roles.removeTeam", "Remove as {ROLE}", { ROLE: roleShort(role) })}
      ref={tooltipRef}
    >
      <button
        data-test={`member-${member.user}-remove-from-${role.id}-dropdown`}
        type="button"
        className="btn btn-sm btn-close"
        data-bs-theme={!isProposalRole ? "dark" : "light"}
        aria-expanded="false"
        data-bs-toggle="dropdown"
        aria-label={t("group.roles.removeTeam", "Remove as {ROLE}", { ROLE: roleShort(role) })}
      />
      <ul className="dropdown-menu dropdown-menu-end dialog-dropdown">
        <li className="dropdown-header text-wrap">
          <button type="button" className="btn-close" aria-label={t("_button.close")} />
          {isNotPrivilegedSelf
            ? t("group.details.removeTeam.self.header", "Unsubscribe yourself as {ROLE}", {
                ROLE: roleShort(role),
              })
            : t("group.details.removeTeam.others.header", "Unsubscribe this member as {ROLE}", {
                ROLE: roleShort(role),
              })}
        </li>
        <li>
          <hr className="dropdown-divider" />
        </li>
        {isNotPrivilegedSelf && (
          <li className="dialog-dropdown-text">
            {t("group.detail.remove.yourself.team", "Maybe only another member can add you back.", {
              ROLE: roleShort(role),
            })}
          </li>
        )}
        <li className="dialog-dropdown-btn">
          <button
            data-test={`member-${member.user}-remove-from-${role.id}`}
            type="button"
            className="btn btn-danger"
            onClick={onClick}
          >
            {t("group.organizationList.remove", "Remove")}
          </button>
        </li>
      </ul>
    </span>
  );
}
