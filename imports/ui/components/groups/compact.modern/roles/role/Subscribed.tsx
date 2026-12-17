import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { GroupModel, GroupRole } from "/imports/api/groups/groups";
import { Regions } from "/imports/api/regions/regions";
import { unsubscribeFromRole } from "/imports/api/groups/methods";
import { predefinedRole, RoleType } from "/imports/api/groups/lib/Role";
import * as Alert from "/imports/api/alerts/alert";

import * as Analytics from "/imports/ui/lib/analytics";
import { routerAutoscroll } from "/imports/ui/lib/router-autoscroll";
import { useRegionRoles } from "../../../../../hooks/useRegionRoles";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { Collapse } from "/imports/startup/client/bootstrap";
import { cx } from "/imports/utils/cx";

import { Guide } from "/imports/ui/components/groups/roles/role/Guide";

export interface Props {
  role: GroupRole;
  group: GroupModel;
  showFirstSteps: boolean;
  onToggle: (value: boolean) => void;
}

export function Subscribed({ role, group, showFirstSteps, onToggle }: Props) {
  const { t } = useTranslation();
  const collapseRef = useRef<HTMLDivElement>(null);

  const [isRolesLoading, roles] = useRegionRoles(group.region);

  const { roleShort, roleSubscribed, roleGroupFirstSteps } = useRoleDisplay(roles);

  async function handleRoleUnsubscribeClick(
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) {
    event.stopPropagation();
    routerAutoscroll.cancelNext();
    try {
      await unsubscribeFromRole(group._id, { id: role.id, type: role.type });

      onToggle(false);
      routerAutoscroll.cancelNext();

      switch (role.type) {
        case RoleType.Predefined:
          Analytics.trackEvent(
            "Unsubscribes from groups",
            `Unsubscribes from groups as ${role.id}`,
            Regions.findOne(group.region)?.nameEn,
          );
          break;
        case RoleType.Custom:
          Analytics.trackEvent(
            "CustomRoles: Unsubscribes from groups",
            `Unsubscribes from groups as ${role.label}`,
            Regions.findOne(group.region)?.nameEn,
          );
          break;

        default:
          throw new Error("Unexpected value for role.type");
      }
    } catch (err) {
      Alert.serverError(err, t("group.roles.unsubscribed.error", "Failed to unsubscribe"));
    }
  }

  useEffect(() => {
    const collapseElement = collapseRef.current;
    if (!collapseElement) {
      return;
    }

    if (showFirstSteps) {
      Collapse.getOrCreateInstance(collapseElement, {
        toggle: false,
      })?.show();
    } else {
      Collapse.getOrCreateInstance(collapseElement, {
        toggle: false,
      })?.hide();
    }
  }, [collapseRef, showFirstSteps]);

  if (isRolesLoading()) {
    return null;
  }

  const name = `group-${group._id}-role-enrolled-${role.id}-${role.type}-content`;
  const firstSteps = roleGroupFirstSteps(role, { GUIDE: <Guide key={role.id} /> });
  return (
    <div className="d-grid" key={name}>
      <button
        className={cx(
          "group-role-btn btn btn-user btn-lg d-flex flex-row align-items-center gap-1",
          !showFirstSteps && "collapsed",
        )}
        type="button"
        data-bs-toggle="collapse"
        aria-expanded={showFirstSteps}
        aria-controls={name}
        onClick={() => onToggle(!showFirstSteps)}
      >
        <span className="fw-bold text-start">{roleSubscribed(role)}</span>
        {!showFirstSteps && (
          <button
            type="button"
            className="role-unsubscribe-btn btn btn-sm btn-cancel"
            onClick={handleRoleUnsubscribeClick}
          >
            {t("group.roles.retract", "Retract")}
          </button>
        )}
        <i
          className={cx("fa-solid fa-fw ms-auto", showFirstSteps ? "fa-angle-up" : "fa-angle-down")}
        />
      </button>

      <div className="collapse" id={name} ref={collapseRef}>
        <div className="border border-top-0 border-user rounded-bottom-3 bg-user-subtle p-3">
          <span className="fw-bold">
            {t("group.roles.firstSteps.title", "Thank you for your interest in {GROUP}.", {
              GROUP: group.name,
            })}
          </span>
          {Boolean(firstSteps) && (
            <>
              <br />
              <span className="pre-line">{firstSteps}</span>
            </>
          )}
          <br />
          <br />
          {t(
            "group.roles.firstSteps.ifQuestions",
            "Please write questions concerning the group in the discussion below.",
          )}
          <br />
          {t("group.roles.firstSteps.allMembersInformed", "{ROLES} will be informed.", {
            ROLES: roles
              .filter((r) => r.behavior.notifications?.onComment)
              .map((r) => roleShort(predefinedRole(r.id)))
              .join(", "),
          })}
          <div className="text-end mt-1">
            {showFirstSteps && (
              <button type="button" className="btn btn-cancel" onClick={handleRoleUnsubscribeClick}>
                {t("group.roles.retract", "Retract")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
