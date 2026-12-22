import { Router } from "meteor/iron:router";
import { useTranslation } from "react-i18next";
import { UserModel } from "/imports/api/users/users";

export function AddMember({
  user,
  onClick,
}: {
  user: UserModel;
  onClick: (user: UserModel) => void;
}) {
  const { t } = useTranslation();

  return (
    <div key={user._id} className="tag-group-addon-unit">
      <div className="tag tag-btn organization-member-tag-btn-add ">
        <button
          title={t("organizations.settings.addMember", "add as member")}
          type="button"
          onClick={() => onClick(user)}
        >
          <i className="fa-solid fa-plus fa-fw" /> {user.getDisplayName()}
        </button>
      </div>
      <div className="tag tag-link organization-member-tag-profile addon">
        <a
          href={Router.path("userprofile", user)}
          aria-label={t("organizations.settings.member.profile", "Visit profile for {USER}", {
            USER: user.getDisplayName(),
          })}
          data-bs-title={t("organizations.settings.member.profile", "Visit profile for {USER}", {
            USER: user.getDisplayName(),
          })}
        >
          <i className="fa-solid fa-user fa-fw" />
        </a>
      </div>
    </div>
  );
}
