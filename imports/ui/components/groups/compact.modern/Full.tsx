import { useTranslation } from "react-i18next";
import { Router } from "meteor/iron:router";

import { useRegionRoles } from "../../../hooks/useRegionRoles";
import { GroupModel } from "/imports/api/groups/groups";

import { useSiteName } from "/imports/utils/getSiteName";
import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { reactJoin } from "../../../../utils/reactJoin";
import { useDateTimeFormat } from "/imports/ui/hooks/useDateTimeFormat";
import { cx } from "/imports/utils/cx";

import { Discussion } from "../../groups/discussion.modern";
import { CustomFieldDisplay } from "../../groups/CustomFieldDisplay";
import { ImagePlaceholder } from "/imports/ui/components/ImagePlaceholder";
import { OrganizationName } from "/imports/ui/components/OrganizationName";
import { Roles } from "./roles";
import { isPredefined } from "/imports/api/groups/lib/isRole";
import { isParticipant } from "/imports/api/groups/lib/isRole";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { isManualSubscriptionVisible } from "/imports/api/groups/lib/rolePermissions";

export function Full({ group }: { group: GroupModel }) {
  const { t } = useTranslation();
  const { dateFormat, timeFormat } = useDateTimeFormat();
  const siteName = useSiteName();
  const user = useUser();

  const [isRegionLoading, regionRoles, region] = useRegionRoles(group.region);
  const { roleShort } = useRoleDisplay(regionRoles);

  const visibleOrganizations = group.organizations?.filter(
    (organizationId) =>
      // hide organization where are from the region set
      !(
        region?.defaultTeamOrganizations?.includes(organizationId) &&
        // when user is not member of the organization or a admin
        !user?.canPromoteWith(organizationId) &&
        !group.editableBy(user)
      ),
  );

  const organizedByOrganizations = visibleOrganizations?.filter((organization) =>
    group.editors.includes(organization),
  );

  // use short name if available, fallback to full name, fallback to address
  const locationPreview =
    (group.nextEvent?.venue && "short" in group.nextEvent.venue && group.nextEvent.venue.short) ||
    group.nextEvent?.venue?.name ||
    group.nextEvent?.venue?.address;

  const groupRoles = group.roles
    /* Show custom roles and predefined roles that exists in the region's roles */
    .filter((role) => !isPredefined(role) || regionRoles.some((r) => r.id === role.id))
    /* Only show roles that can be manually subscribed or are already subscribed */
    .filter((role) => isManualSubscriptionVisible(regionRoles, group, user, role));

  const groupRolesWithoutParticipant = groupRoles.filter((role) => !isParticipant(role));

  return (
    <div className="card border-none">
      {group?.publicUrlForDetailsImage() ? (
        <div
          className="position-relative card-header bg-img-cover border-bottom"
          style={{
            backgroundImage: `url('${group.publicUrlForDetailsImage()}'), url('${group.publicUrlForCompactImage()}')`,
          }}
        />
      ) : (
        <ImagePlaceholder seed={group._id} regionId={group.region} />
      )}
      <div className={cx("card-body animated-bg", group.hasState("upcomingEvent") && "bg-group")}>
        <h3 className="card-title min-h-[2lh] fw-bold">{group.name}</h3>
        <div className="panel-hide-line-1">
          <i className="fs-4 fa-solid fa-arrow-right-long" />
        </div>

        <p className="card-text" dangerouslySetInnerHTML={{ __html: group.description || "" }}></p>
        {!!group._id && <CustomFieldDisplay groupId={group._id} customClassName="card-text mb-1" />}
        {groupRolesWithoutParticipant.length > 0 &&
          !group.members.some((m) => m.user === user?._id) && (
            <div className="fw-bold">
              {t("group.details.contributeAsRoles", "You can contribute as: {ROLES}", {
                ROLES: reactJoin(
                  groupRolesWithoutParticipant.map((r) => (
                    <span
                      className="rounded-pill border border-1 px-2"
                      key={r.id}
                      style={{ borderColor: "lab(90.952 0 -0.0000119209)" }}
                    >
                      {roleShort(r)}
                    </span>
                  )),
                  <> </>,
                ),
              })}
            </div>
          )}

        {group.editableBy(user) && (
          <a
            className="btn btn-sm btn-secondary mt-3"
            href={Router.path("showGroup", group, { query: { edit: "1" } })}
            target="_blank"
            rel="noreferrer"
          >
            {t("groups.details.editMode", "Edit mode", {
              SITENAME: siteName,
            })}{" "}
            <i className="fa-fw fa-solid fa-arrow-up-right-from-square" />
          </a>
        )}

        <hr className="hr-flush border-dark" />

        <div className="mw-sm">
          <Roles group={group} />
        </div>

        <hr className="hr-flush border-dark" />

        {group.nextEvent && (
          <>
            <h4 className="card-title">{t("groups.details.nextEvent", "Next event")}</h4>
            <div className="card d-inline-flex border-2">
              <div className="card-body bg-event">
                <i className="fa-regular fa-fw fa-calendar" />{" "}
                {dateFormat(group.nextEvent.startLocal)} · {timeFormat(group.nextEvent.startLocal)}
                <br />
                {!!locationPreview && (
                  <>
                    <i className="fa-solid fa-fw fa-location-dot" />
                    {locationPreview}
                  </>
                )}
              </div>
            </div>
          </>
        )}

        {!isRegionLoading() && !!organizedByOrganizations?.length && (
          <p className="card-text">
            <strong>{t("groups.details.organizedBy", "Organized by:")}</strong>{" "}
            {reactJoin(
              organizedByOrganizations.map((organization) => (
                <OrganizationName key={organization} id={organization} />
              )),
            )}
          </p>
        )}

        {group.members.some((m) => m.user === user?._id) && (
          <>
            <hr className="hr-flush border-dark" />
            <Discussion groupId={group._id} />
          </>
        )}

        <hr className="hr-flush border-dark" />

        <p className="card-text text-center mb-0">
          <a
            className="btn btn-secondary"
            href={Router.path("showGroup", group)}
            target="_blank"
            rel="noreferrer"
          >
            {t("groups.details.moreAboutThisGroup", "More about this group on {SITENAME}", {
              SITENAME: siteName,
            })}{" "}
            <i className="fa-fw fa-solid fa-arrow-up-right-from-square" />
          </a>
        </p>
      </div>
    </div>
  );
}
