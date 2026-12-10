import { useTranslation } from "react-i18next";

import { OrganizationTag } from "../organizations/tag";
import { Add } from "./Add";
import { cx } from "/imports/utils/cx";
import { UserModel } from "/imports/api/users/users";
import { OrganizationTagAddon } from "./TagAddon";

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
          {teamOrganizations.map(({ id, readonly }) => (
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
          ))}
        </>
      )}

      {(!!organizationsToAdd?.length || organizations.length > 0) && (
        <>
          <div className={cx("tag", teamOrganizations.length > 0 && "ms-4")}>
            {t("group.organizationList.featuredBy", "Featured by:")}
          </div>
          {organizations.map(({ id, readonly }) => (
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
          ))}

          {!!organizationsToAdd?.length && (
            <Add onClick={onAdd} organizations={organizationsToAdd} />
          )}
        </>
      )}
    </div>
  );
}
