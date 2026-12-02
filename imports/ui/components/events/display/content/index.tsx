import { useTranslation } from "react-i18next";
import { Router } from "meteor/iron:router";
import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { difference } from "es-toolkit";

import * as Alert from "/imports/api/alerts/alert";
import { useDetails as useRegionDetails } from "/imports/api/regions/publications";
import { useDetails } from "/imports/api/groups/publications";
import { EventModel } from "/imports/api/events/events";
import * as EventsMethods from "/imports/api/events/methods";

import { CustomFieldDisplay } from "../../../groups/CustomFieldDisplay";
import { InternalIndicator } from "../../../internal-indicator";
import { Display } from "../../../location/display";
import { PricePolicy } from "../../../price-policy";
import { Sharing } from "../../../sharing";
import { VenueLink } from "../../../venues/link";
import { OrganizationList } from "../../../organization-list";
import { EventHeader } from "../header";

import "./styles.scss";

function EventOrganizationsList({ event }: { event: EventModel }) {
  const user = useUser();
  const { t } = useTranslation();

  const [isRegionLoading, region] = useRegionDetails(event.region);

  if (isRegionLoading()) {
    return null;
  }

  const visibleOrganizations =
    event.allOrganizations?.filter(
      (organizationId) =>
        // hide organization where are from the region set
        !(
          // hide organization where are from the region set
          (
            region?.defaultTeamOrganizations?.includes(organizationId) &&
            // when user ist not member of the organization or a editor
            !user?.canPromoteWith(organizationId) &&
            !event.editableBy(user)
          )
        ),
    ) || [];

  function isTeam(id: string) {
    return event.editors.includes(id);
  }
  function isReadonly(id: string) {
    return !event.organizations.includes(id);
  }

  const organizations = visibleOrganizations
    .filter((o) => !isTeam(o))
    .map((o) => ({ id: o, readonly: isReadonly(o) }));
  const teamOrganizations = visibleOrganizations
    .filter(isTeam)
    .map((o) => ({ id: o, readonly: isReadonly(o) }));
  const organizationsToAdd = (user && difference(user.organizations, visibleOrganizations)) || [];

  return (
    <OrganizationList
      user={user ?? undefined}
      userIsEditor={event.editableBy(user)}
      organizationsToAdd={organizationsToAdd}
      onAdd={async (id) => {
        try {
          await EventsMethods.promote(event._id, id, true);
        } catch (err) {
          Alert.serverError(err, t("groups.organizationList.organizationAdded.error"));
        }
      }}
      organizations={organizations}
      onRemove={async (id) => {
        try {
          await EventsMethods.promote(event._id, id, false);
        } catch (err) {
          Alert.serverError(
            err,
            t("group.organizationList.remove.organizationRemoved.error", "Removing failed"),
          );
        }
      }}
      makeTeamConfirmHint={t(
        "event.organizationList.confirmOrgNotes",
        "All members of the organization will be able to edit the event.",
      )}
      onMakeTeam={async (id) => {
        try {
          await EventsMethods.editing(event._id, id, true);
        } catch (err) {
          Alert.serverError(err, t("group.organizationList.makeTeam.membersCanEditGroup.error"));
        }
      }}
      teamOrganizations={teamOrganizations}
      teamTooltip={t("group.organizationList.title.organizedBy", {
        GROUP: event.title,
      })}
      onRemoveTeam={async (id) => {
        try {
          await EventsMethods.editing(event._id, id, false);
        } catch (err) {
          Alert.serverError(
            err,
            t("group.organizationList.removeTeam.membersCanNoLongerEditGroup.error"),
          );
        }
      }}
    />
  );
}

export function Content({ event }: { event: EventModel }) {
  const { t } = useTranslation();

  const [isLoading, group] = useDetails({ when: !!event.groupId }, event.groupId);

  return (
    <>
      {event.groupId ? (
        <EventHeader start={event.startLocal} end={event.endLocal} />
      ) : (
        <EventHeader regionId={event.region} start={event.startLocal} end={event.endLocal} />
      )}

      <div className="details-body event-details-body">
        <div className="details-content">
          {event.internal && <InternalIndicator />}

          <div className="row">
            <div className="col-md-7">
              {!isLoading() && !group?.singleEvent && (
                <>
                  <h3>{event.title}</h3>
                  <EventOrganizationsList event={event} />
                </>
              )}

              <p
                className="event-details-description"
                dangerouslySetInnerHTML={{ __html: event.description }}
              ></p>

              {!!event.groupId && <CustomFieldDisplay groupId={event.groupId} />}
            </div>
            <div className="col-md-5">
              <div className="details-map">
                {!!event.venue?.loc?.coordinates && (
                  <Display
                    region={event.region}
                    level={event.venue.level}
                    coordinates={event.venue.loc.coordinates}
                  />
                )}

                <div className="tag-group multiline mt-1">
                  {!!event.venue && <VenueLink venue={event.venue} room={event.room} />}
                </div>
                {!!event.venue?.address && (
                  <div className="tag">
                    <i className="fa-solid fa-location-dot fa-fw" />
                    {event.venue.address}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {!event.isPrivate() && (
          <>
            <PricePolicy dismissible wrap="px-3" />
            <div className="p-3 text-end" id="share">
              <h4>
                {t("sharing.title", "Invite your friends")}{" "}
                <Sharing url={Router.url("showEvent", event)} />
              </h4>
            </div>
          </>
        )}
      </div>
    </>
  );
}
