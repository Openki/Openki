import { useTranslation } from "react-i18next";
import { UserModel } from "/imports/api/users/users";
import { Tools } from "./Tools";

export function OrganizationTagAddon({
  organizationId,
  isTeam,
  isReadonly,
  makeTeamConfirmHint,
  user,
  userIsEditor,
  onRemove,
  onMakeTeam,
  onRemoveTeam,
}: {
  organizationId: string;
  isTeam?: boolean | undefined;
  isReadonly?: boolean | undefined;
  makeTeamConfirmHint: string;
  user: UserModel | undefined;
  userIsEditor: boolean;
  onRemove: () => void;
  onMakeTeam: () => void;
  onRemoveTeam: () => void;
}) {
  const { t } = useTranslation();

  if (isReadonly || (!user?.canPromoteWith(organizationId) && !userIsEditor)) {
    return null;
  }

  return (
    <div className="btn-group tag-btn organization-tag-btn addon align-top">
      <button
        type="button"
        className="dropdown-toggle"
        aria-expanded="false"
        aria-haspopup="true"
        data-bs-toggle="dropdown"
        aria-label={t("_button.open")}
      />
      <ul className="dropdown-menu dropdown-menu-end dialog-dropdown">
        <li className="dropdown-header">
          {t("group.organizationList.dropdownTitle.editOrganization", "Edit organization")}
          <button type="button" className="btn-close" aria-label={t("_button.close")} />
        </li>
        <li>
          <hr className="dropdown-divider" />
        </li>
        <Tools
          organizationId={organizationId}
          isTeam={isTeam}
          makeTeamConfirmHint={makeTeamConfirmHint}
          user={user}
          userIsEditor={userIsEditor}
          onRemove={onRemove}
          onMakeTeam={onMakeTeam}
          onRemoveTeam={onRemoveTeam}
        />
      </ul>
    </div>
  );
}
