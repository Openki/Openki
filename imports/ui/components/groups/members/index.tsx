import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUser } from "/imports/ui/hooks/react-meteor-data";

import { GroupModel } from "/imports/api/groups/groups";
import { isParticipant } from "/imports/api/groups/lib/isRole";
import * as GroupDiscussionUtils from "/imports/api/group-discussions/utils";

import { Member } from "./member";
import { Button, ButtonIcon } from "/imports/ui/components/Buttons";
import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";

import "./styles.scss";

function handleContactAllMembersClick() {
  document.getElementById("discussion")?.dispatchEvent(new Event("notifyAll"));
}

export function Members({ group }: { group: GroupModel }) {
  const { t } = useTranslation();
  const user = useUser();
  const [isRolesLoading, regionRoles] = useRegionRoles(group.region);

  const increaseBy = 10;
  const [membersDisplayLimit, setMembersDisplayLimit] = useState(increaseBy);

  function howManyEnrolled() {
    if (!group) {
      return undefined;
    }
    return group.members.length;
  }
  function canNotifyAll() {
    if (isRolesLoading()) {
      return false;
    }

    return GroupDiscussionUtils.canNotifyAll(user, regionRoles, group);
  }
  function sortedMembers() {
    if (!group) {
      return undefined;
    }
    const { members } = group;
    members.sort((a, b) => {
      const aRoles = a.roles.filter((role) => !isParticipant(role));
      const bRoles = b.roles.filter((role) => !isParticipant(role));
      return bRoles.length - aRoles.length;
    });
    // check if logged-in user is in members and if so put him on top
    const userId = user?._id;
    if (userId && members.some((member) => member.user === userId)) {
      const userArrayPosition = members.findIndex((member) => member.user === userId);
      const currentMember = members[userArrayPosition];
      // remove current user form array and readd him at index 0
      members.splice(userArrayPosition, 1); // remove
      members.splice(0, 0, currentMember); // readd
    }
    return members.slice(0, membersDisplayLimit);
  }
  function limited() {
    return (group?.members.length || 0) > membersDisplayLimit;
  }

  function handleShowMoreMembersClick() {
    setMembersDisplayLimit(membersDisplayLimit + increaseBy);
  }

  return (
    <>
      <div className="page-component-header d-flex align-items-center gap-4 justify-content-between">
        <h4>
          {t(
            "group.details.members.title",
            "{NUM, plural, =0{No interested yet} one{1 interested} other{# interested} }",
            { NUM: howManyEnrolled() },
          )}
        </h4>
        {canNotifyAll() && (
          <ButtonIcon
            id="group-members-notify-all"
            className="btn-lg btn-primary"
            onClick={handleContactAllMembersClick}
            label={t("group.details.members.contact-members", "Contact all members")}
            icon="fa-solid fa-paper-plane"
          />
        )}
      </div>
      {!!group?.members && (
        <div className="group-members">
          {sortedMembers()?.map((member) => (
            <Member key={member.user} member={member} group={group} />
          ))}
          {limited() && (
            <Button
              id="group-members-show-more"
              className="btn btn-add page-component-btn"
              onClick={handleShowMoreMembersClick}
            >
              {t("_button.more")}
            </Button>
          )}
        </div>
      )}
    </>
  );
}
