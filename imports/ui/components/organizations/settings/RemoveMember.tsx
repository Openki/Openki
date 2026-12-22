import { useTranslation } from "react-i18next";
import { OrganizationMember } from "/imports/api/organizations/organizations";
import { useUserId } from "/imports/ui/hooks/react-meteor-data";
import { getUserName } from "/imports/ui/lib/getUserName";
import { useTracker } from "meteor/react-meteor-data";

export function RemoveMember({
  user,
  notify,
  onRemove,
}: OrganizationMember & { onRemove: (memberId: string) => void }) {
  const { t } = useTranslation();
  const userName = useTracker(() => getUserName(user));
  const currentUserId = useUserId();

  return (
    <div className="tag tag-btn organization-member-tag-btn-remove ">
      <button
        type="button"
        aria-label={t("organizations.settings.removeMember", "remove member")}
        data-bs-title={t("organizations.settings.removeMember", "remove member")}
        onClick={() => onRemove(user)}
      >
        <i className="fa-solid fa-xmark fa-fw" /> {userName}
        {currentUserId !== user &&
          (notify ? (
            <i className="fa-solid fa-bell fa-fw" />
          ) : (
            <i className="fa-solid fa-bell-slash fa-fw" />
          ))}
      </button>
    </div>
  );
}
