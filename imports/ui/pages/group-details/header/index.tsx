import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { useTranslation } from "react-i18next";
import { difference } from "es-toolkit";

import * as Alert from "/imports/api/alerts/alert";
import { useDetails as useRegionDetails } from "/imports/api/regions/publications";
import * as GroupsMethods from "/imports/api/groups/methods";
import { GroupModel } from "/imports/api/groups/groups";

import { Editable, Props as EditableProps } from "/imports/ui/components/editable";
import { InternalIndicator } from "/imports/ui/components/internal-indicator";
import { SingleEventIndicator } from "/imports/ui/components/single-event-indicator";
import { Tag } from "/imports/ui/components/regions/tag";

import { OrganizationList } from "../../../components/organization-list";

import "./styles.scss";

export function Header({ group }: { group: GroupModel }) {
  const { t } = useTranslation();

  const user = useUser();

  const editableNameAttr: EditableProps = {
    text: group.name,
    multiline: false,
    placeholder: t("group.title.placeholder"),
    store: {
      onSave: async (newName) => {
        await GroupsMethods.save(group._id, { name: newName });
      },
      onSuccess: (newName) => {
        Alert.success(
          t("groupDetails.message.nameChanged", 'The name has been changed to "{NAME}".', {
            NAME: newName,
          }),
        );
      },
      onError: (err) => {
        Alert.serverError(err as string | Error, t("group.save.error", "Saving went wrong"));
      },
    },
  };

  return (
    <div className="details-header">
      {group?.publicUrlForDetailsImage() && (
        <div
          className="bg-img-cover h-[150px] md:h-[300px]"
          style={{
            backgroundImage: `url('${group?.publicUrlForDetailsImage()}')`,
          }}
        />
      )}
      {group.internal && <InternalIndicator />}
      {group.singleEvent && <SingleEventIndicator />}
      <div className="details-header-tags">
        {group.hasState("proposal") && (
          <div className="proposal-tag">
            <i className="fa-regular fa-lightbulb fa-fw" />
            {t("group.details.is-proposalTag", "Proposal")}
          </div>
        )}
        <Tag region={group.region} />
      </div>
      <div className="group-details-title fs-2">
        {group?.editableBy(user) ? (
          <Editable className="fw-bold" {...editableNameAttr} />
        ) : (
          <h2 className="fw-bold mt-0">{group.name}</h2>
        )}
      </div>
      <GroupOrganizationList group={group} />
    </div>
  );
}

export function GroupOrganizationList({ group }: { group: GroupModel }) {
  const user = useUser();
  const { t } = useTranslation();

  const [isRegionLoading, region] = useRegionDetails(group.region);

  if (isRegionLoading()) {
    return null;
  }

  const visibleOrganizations = group.organizations.filter(
    (organizationId) =>
      !(
        // hide organization where are from the region set
        region?.defaultTeamOrganizations?.includes(organizationId) &&
        // when user ist not member of the organization or a editor
        !user?.canPromoteWith(organizationId) &&
        !group.editableBy(user)
      ),
  );

  function isTeamOrganization(id: string) {
    return group.teamOrganizations.includes(id);
  }

  const organizations = visibleOrganizations
    .filter((o) => !isTeamOrganization(o))
    .map((o) => ({ id: o, readonly: false }));
  const teamOrganizations = visibleOrganizations
    .filter(isTeamOrganization)
    .map((o) => ({ id: o, readonly: false }));
  const organizationsToAdd = (user && difference(user.organizations, visibleOrganizations)) || [];

  return (
    <OrganizationList
      user={user ?? undefined}
      userIsEditor={group.editableBy(user)}
      organizationsToAdd={organizationsToAdd}
      onAdd={async (organizationId) => {
        try {
          await GroupsMethods.promote(group._id, organizationId, true);
        } catch (err) {
          Alert.serverError(
            err,
            t("groups.organizationList.organizationAdded.error", "Adding failed"),
          );
        }
      }}
      organizations={organizations}
      onRemove={async (organizationId) => {
        try {
          await GroupsMethods.promote(group._id, organizationId, false);
        } catch (err) {
          Alert.serverError(
            err,
            t("group.organizationList.remove.organizationRemoved.error", "Removing failed"),
          );
        }
      }}
      teamOrganizations={teamOrganizations}
      teamTooltip={t("group.organizationList.title.organizedBy", {
        GROUP: group.name,
      })}
      makeTeamConfirmHint={t(
        "group.organizationList.confirmOrgNotes",
        "All members of the organization will be able to edit the group and create new events for it.",
      )}
      onMakeTeam={async (organizationId) => {
        try {
          await GroupsMethods.editing(group._id, organizationId, true);
        } catch (err) {
          Alert.serverError(
            err,
            t(
              "group.organizationList.makeTeam.membersCanEditGroup.error",
              "Failed to give editing rights",
            ),
          );
        }
      }}
      onRemoveTeam={async (organizationId) => {
        try {
          await GroupsMethods.editing(group._id, organizationId, false);
        } catch (err) {
          Alert.serverError(
            err,
            t(
              "group.organizationList.removeTeam.membersCanNoLongerEditGroup.error",
              "Failed to remove coordination-organization status",
            ),
          );
        }
      }}
    />
  );
}
