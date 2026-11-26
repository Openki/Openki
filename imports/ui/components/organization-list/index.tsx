import { useTranslation } from "react-i18next";

import { OrganizationTag } from "../organizations/tag";
import { Add } from "./Add";
import { Remove } from "./Remove";
import { RemoveTeam } from "./RemoveTeam";
import { MakeTeam } from "./MakeTeam";
import { cx } from "/imports/utils/cx";
import { UserModel } from "/imports/api/users/users";

function Tools({
  organizationId,
  isTeam,
  makeTeamConfirmHint,
  user,
  userIsEditor,
  onRemove,
  onRemoveTeam,
  onMakeTeam,
}: {
  organizationId: string;
  isTeam?: boolean | undefined;
  makeTeamConfirmHint: string;
  user: UserModel | undefined;
  userIsEditor: boolean;
  onRemove: (organizationId: string) => void;
  onRemoveTeam: (organizationId: string) => void;
  onMakeTeam: (organizationId: string) => void;
}) {
  return (
    <>
      {(!!user?.canPromoteWith(organizationId) || userIsEditor) && (
        <li className="dialog-dropdown-btn">
          <Remove organizationId={organizationId} onClick={() => onRemove(organizationId)} />
        </li>
      )}
      {userIsEditor && (
        <li className="dialog-dropdown-btn">
          {isTeam ? (
            <RemoveTeam
              organizationId={organizationId}
              onClick={() => onRemoveTeam(organizationId)}
            />
          ) : (
            <MakeTeam
              organizationId={organizationId}
              confirmHint={makeTeamConfirmHint}
              onClick={() => onMakeTeam(organizationId)}
            />
          )}
        </li>
      )}
    </>
  );
}

export interface Props {
  organizationsToAdd: string[];
  organizations: { id: string; readonly?: boolean | undefined }[];
  teamOrganizations: { id: string; readonly?: boolean | undefined }[];
  user: UserModel | undefined;
  userIsEditor: boolean;
  makeTeamConfirmHint: string;
  teamTooltip: string;
  onAdd: (organizationId: string) => void;
  onRemove: (organizationId: string) => void;
  onMakeTeam: (organizationId: string) => void;
  onRemoveTeam: (organizationId: string) => void;
}

export function OrganizationList({
  organizationsToAdd,
  organizations,
  teamOrganizations,
  user,
  userIsEditor,
  makeTeamConfirmHint,
  teamTooltip,
  onAdd,
  onRemove,
  onMakeTeam,
  onRemoveTeam,
}: Props) {
  const { t } = useTranslation();

  return (
    <div className="tag-group multiline">
      {teamOrganizations.length > 0 && (
        <>
          <div className="tag">{t("group.organizationList.supportedBy", "Supported by:")}</div>
          {teamOrganizations.map(({ id, readonly }) => {
            return (
              <div key={id} className="tag-group-addon-unit">
                <OrganizationTag organizationId={id} isTeam />
                <div className="tag organization-tag addon">
                  <i className="fa-solid fa-bullhorn fa-fw" data-bs-title={teamTooltip} />
                </div>
                <OrganizationTagAddon
                  organizationId={id}
                  isReadonly={readonly}
                  isTeam
                  user={user}
                  userIsEditor={userIsEditor}
                  makeTeamConfirmHint={makeTeamConfirmHint}
                  onRemove={() => onRemove(id)}
                  onRemoveTeam={() => onRemoveTeam(id)}
                  onMakeTeam={() => onMakeTeam(id)}
                />
              </div>
            );
          })}
        </>
      )}

      {(!!organizationsToAdd?.length || organizations.length > 0) && (
        <>
          <div className={cx("tag", teamOrganizations.length > 0 && "ms-4")}>
            {t("group.organizationList.featuredBy", "Featured by:")}
          </div>
          {organizations.map(({ id, readonly }) => {
            return (
              <div key={id} className="tag-group-addon-unit">
                <OrganizationTag organizationId={id} />

                <OrganizationTagAddon
                  organizationId={id}
                  isReadonly={readonly}
                  user={user}
                  userIsEditor={userIsEditor}
                  makeTeamConfirmHint={makeTeamConfirmHint}
                  onRemove={() => onRemove(id)}
                  onRemoveTeam={() => onRemoveTeam(id)}
                  onMakeTeam={() => onMakeTeam(id)}
                />
              </div>
            );
          })}

          {!!organizationsToAdd?.length && (
            <Add onClick={onAdd} organizations={organizationsToAdd} />
          )}
        </>
      )}
    </div>
  );
}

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
      <ul className="dropdown-menu dialog-dropdown">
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
