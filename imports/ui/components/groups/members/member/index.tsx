import { useState } from "react";
import { useTranslation } from "react-i18next";

import * as Alert from "/imports/api/alerts/alert";
import { GroupMember, GroupModel, GroupRole } from "/imports/api/groups/groups";
import {
  addMemberToRole,
  removeMemberFromRole,
  updateMemberMessage,
} from "/imports/api/groups/methods";
import { RoleType } from "/imports/api/groups/lib/Role";

import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { cx } from "/imports/utils/cx";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";
import { isCustom, isParticipant, isPredefined } from "/imports/api/groups/lib/isRole";
import { canAddToRole, canRemoveFromRole } from "/imports/api/groups/lib/rolePermissions";
import { RoleEntityDefault } from "/imports/utils/PublicSettings";

import { ProfileLink } from "/imports/ui/components/profile-link";
import { Contribution } from "../../../Contribution";
import { ParticipantContact } from "/imports/ui/components/participant/contact";
import { RemoveFromRoleDropdown } from "../remove-from-team-dropdown";
import { Editable } from "/imports/ui/components/editable";
import { RoleIcon } from "/imports/ui/components/RoleIcon";
import { Button } from "/imports/ui/components/Buttons";

import "./styles.scss";

export function Member({ member, group }: { member: GroupMember; group: GroupModel }) {
  const { t } = useTranslation();
  const currentUser = useUser();

  const [isRolesLoading, regionRoles] = useRegionRoles(group.region);
  const { roleShort } = useRoleDisplay(regionRoles);

  const memberIsCurrentUser = member.user === currentUser?._id;

  const roles = member.roles.filter((role) => !isParticipant(role));
  const memberRoles = group.roles.filter((role) =>
    roles.some((memberRole) => memberRole.id === role.id && memberRole.type === role.type),
  );

  /**
   * Only show the comment by default if it was written by the current user.
   * Otherwise it has to be manually expanded.
   *
   * By hiding most comments by default, we reduce the likelyhood that the join comments are confused for a chat.
   */
  const [showComment, setShowComment] = useState(member.comment && memberIsCurrentUser);

  function isProposalRole(role: GroupRole) {
    switch (role.type) {
      case RoleType.Predefined:
        return (
          regionRoles.find((r) => r.id === role.id)?.appearance.proposal ??
          RoleEntityDefault.appearance.proposal
        );

      case RoleType.Custom:
        return true;

      default:
        throw new Error("Unexpected value for role.type");
    }
  }

  return (
    <div
      className={cx("group-member", memberIsCurrentUser && "bg-user")}
      data-test={`group-member-${member.user}`}
    >
      <div className="d-flex flex-wrap align-items-center">
        <div className="me-1">
          <ProfileLink userId={member.user} />
          <Contribution userId={member.user} />
        </div>
        {!!member.comment && (
          <button
            className="btn btn-link p-0 me-3"
            onClick={() => setShowComment(!showComment)}
            aria-label={t("groupMember.showComment", "Show comment")}
          >
            <i className={cx("fa-solid fa-fw", showComment ? "fa-angle-up" : "fa-angle-down")}></i>
          </button>
        )}
        <ParticipantContact participant={member.user} group={group} />
        <div className="ms-auto d-flex flex-wrap align-items-center gap-1">
          {!isRolesLoading() && (
            <>
              {memberRoles.map((role) => (
                <div
                  key={`${role.id}${role.type}`}
                  className={cx("group-member-role", isProposalRole(role) && "is-proposal")}
                >
                  <span className="group-member-role-text">
                    <RoleIcon role={role} regionRoles={regionRoles} />{" "}
                    <span className="role-short">{roleShort(role)}</span>
                  </span>{" "}
                  {canRemoveFromRole(regionRoles, currentUser, group, role, member.user) && (
                    <RemoveFromRoleDropdown
                      regionRoles={regionRoles}
                      role={role}
                      member={member}
                      onClick={() =>
                        removeMemberFromRole(group._id, member.user, {
                          id: role.id,
                          type: role.type,
                        })
                      }
                    />
                  )}
                </div>
              ))}
              {group.roles.map(
                (role) =>
                  canAddToRole(regionRoles, currentUser, group, role, member.user) && (
                    <Button
                      key={`${role.id}${role.type}-add`}
                      id={`group-member-${member.user}-add-to-${role.id}-${role.type}-btn`}
                      className="btn-sm btn-add add-to-role-btn"
                      data-bs-title={t("group.roles.maketeam", "Add as {ROLE}", {
                        ROLE: roleShort(role),
                      })}
                      onClick={() =>
                        addMemberToRole(group._id, member.user, { id: role.id, type: role.type })
                      }
                    >
                      <i className={cx("fa-solid fa-plus", member.user)} />{" "}
                      {isPredefined(role) && <RoleIcon regionRoles={regionRoles} role={role} />}
                      {isCustom(role) && roleShort(role)}
                    </Button>
                  ),
              )}
            </>
          )}
        </div>
      </div>

      {showComment && (
        <div className="group-member-comment">
          <div className="group-member-comment-arrow" />
          <div className="group-member-comment-body">
            {memberIsCurrentUser ? (
              <Editable
                multiline={false}
                placeholder={t("groupMember.message.placeholder", "My interests…")}
                store={{
                  onSave: (newMessage) => updateMemberMessage(group._id, newMessage),
                  onSuccess: () =>
                    Alert.success(
                      t("groupMember.messageChanged", "Your enroll-message has been changed."),
                    ),
                }}
                text={member.comment}
              />
            ) : (
              member.comment
            )}
          </div>
        </div>
      )}
    </div>
  );
}
