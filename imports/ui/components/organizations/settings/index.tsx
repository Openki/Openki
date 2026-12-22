import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Router } from "meteor/iron:router";
import { PublicSettings } from "/imports/utils/PublicSettings";
import { useDateTimeFormat } from "/imports/ui/hooks/useDateTimeFormat";
import { useUser, useUserId } from "/imports/ui/hooks/react-meteor-data";
import { useTracker } from "meteor/react-meteor-data";

import * as Alert from "/imports/api/alerts/alert";
import {
  OrganizationModel,
  Organizations,
  OrganizationMember,
} from "/imports/api/organizations/organizations";
import * as OrganizationsMethods from "/imports/api/organizations/methods";
import { UserModel } from "/imports/api/users/users";
import { useFindFilter } from "/imports/api/users/publications";

import {
  type UploadImage,
  type Props as EditableImageProps,
  EditableImage,
} from "/imports/ui/components/editable-image";
import { getUserName } from "/imports/ui/lib/getUserName";
import { DeleteConfirm } from "../../DeleteConfirm";
import { ProfileLink } from "/imports/ui/components/profile-link";
import { FormControl } from "/imports/ui/components/form-control";

import "./styles.scss";

function RemoveMember({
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

function AddMember({ user, onClick }: { user: UserModel; onClick: (user: UserModel) => void }) {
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

function FoundUsers({
  organization,
  userSearch,
  onAdd,
}: {
  organization: OrganizationModel;
  userSearch: string;
  onAdd: (user: UserModel) => void;
}) {
  const [isLoading, users] = useFindFilter(userSearch, {
    exclude: organization.members.map((m) => m.user),
  });

  if (isLoading()) {
    return null;
  }

  return (
    <>
      {users.map((user) => (
        <AddMember key={user._id} user={user} onClick={onAdd} />
      ))}
    </>
  );
}

const WikiBaseUrl = "https://gitlab.com/Openki/Openki/-/wikis/";
function wikiUrl(slug: string) {
  return `${WikiBaseUrl}${slug}`;
}

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
}

export interface Props {
  organization: OrganizationModel;
}

export function OrganizationSettings({ organization }: Props) {
  const { t } = useTranslation();
  const currentUser = useUser();
  const { calendarDayFormat } = useDateTimeFormat();
  const [userSearch, setUserSearch] = useState("");

  function logoFileUploadArgs(): EditableImageProps {
    return {
      thumbnail: { src: organization?.publicLogoUrl?.(), maxSize: 150 },
      maxSize: 600, // scale the image to max width/height. Note: image scaling also happens on the server
      async onUpload(file: UploadImage) {
        const organizationId = organization._id;
        try {
          await OrganizationsMethods.updateLogo(organizationId, file);
          const organizationName = Organizations.findOne(organizationId)?.name;
          Alert.success(
            t(
              "organizations.settings.logo.updated.success",
              'Changes to the "{ORGANIZATION}" organization settings have been saved.',
              { ORGANIZATION: organizationName },
            ),
          );
        } catch (err) {
          Alert.serverError(
            err,
            t("organizations.settings.logo.updated.error", "Could not save settings"),
          );
        }
      },
      onDelete: organization?.logoUrl
        ? async function () {
            const organizationId = organization._id;
            try {
              await OrganizationsMethods.deleteLogo(organizationId);
              const organizationName = Organizations.findOne(organizationId)?.name;
              Alert.success(
                t(
                  "organizations.settings.organization.logo.removed",
                  'Changes to the "{ORGANIZATION}" organization settings have been saved.',
                  { ORGANIZATION: organizationName },
                ),
              );
            } catch (err) {
              Alert.serverError(
                err,
                t("organizations.settings.logo.removed.error", "Could not save settings"),
              );
            }
          }
        : undefined,
    };
  }

  function deleteConfirmAttr() {
    return {
      confirmText: t(
        "organizations.settings.reallyDelete",
        "Please confirm that you would like to delete {ORGANIZATION}. This cannot be undone.",
        { ORGANIZATION: organization.name },
      ),
      confirmButton: t("organizations.settings.delete.confirm.button", "Delete {ORGANIZATION}", {
        ORGANIZATION: organization.name,
      }),
      onRemove: async () => {
        const organizationId = organization._id;
        await OrganizationsMethods.remove(organizationId);

        Alert.success(t("organizations.settings.deleted", "Organization has been deleted"));
      },
      busyButton: t("organizations.settings.delete.confirm.button.busy", "Deleting organization…"),
    };
  }

  async function handleMemberRemove(memberId: string) {
    try {
      await OrganizationsMethods.updateMembership(memberId, organization._id, false);
    } catch (err) {
      Alert.serverError(
        err,
        t("organizations.settings.memberRemoved.error", "Could not remove member"),
      );
    }
  }

  async function handleMemberAdd(user: UserModel) {
    try {
      await OrganizationsMethods.updateMembership(user._id, organization._id, true);
    } catch (err) {
      Alert.serverError(err, t("organizations.settings.memberAdded.error", "Could not add member"));
    }
  }

  async function handleMemberToggleNotify() {
    try {
      await OrganizationsMethods.toggleMemberNotify(organization._id);
    } catch (err) {
      Alert.serverError(
        err,
        t(
          "organizations.settings.memberToggleNotify.error",
          "Could not change members notify setting.",
        ),
      );
    }
  }

  return (
    <div className="mt-3">
      <div className="details-form">
        <div className="row">
          <div className="col-md">
            <h3>{t("organizations.settings.title", "Settings")}</h3>
            <div className="mb-3">
              <label className="form-label">{t("organizations.settings.field.logo", "Logo")}</label>
              <EditableImage {...logoFileUploadArgs()} />
            </div>
          </div>

          <div className="col-md">
            <h3>{t("organizations.settings.title.Members", "Members")}</h3>
            <div className="tag-group multiline">
              {organization.members.map((member) => {
                const userName = getUserName(member.user);
                return (
                  <div key={member.user} className="tag-group-addon-unit">
                    <RemoveMember {...member} onRemove={handleMemberRemove} />

                    {currentUser?._id === member.user &&
                      (member.notify ? (
                        <div className="tag tag-btn organization-member-tag-notify addon">
                          <button
                            type="button"
                            aria-label={t(
                              "organizations.settings.member.turnNotifyOff",
                              "Turn my notifications off",
                            )}
                            data-bs-title={t(
                              "organizations.settings.member.turnNotifyOff",
                              "Turn my notifications off",
                            )}
                            onClick={handleMemberToggleNotify}
                          >
                            <i className="fa-solid fa-bell fa-fw" />
                          </button>
                        </div>
                      ) : (
                        <div className="tag tag-btn organization-member-tag-notify addon">
                          <button
                            type="button"
                            aria-label={t(
                              "organization.settings.member.turnNotifyOn",
                              "Turn my notifications on",
                            )}
                            data-bs-title={t(
                              "organization.settings.member.turnNotifyOn",
                              "Turn my notifications on",
                            )}
                            onClick={handleMemberToggleNotify}
                          >
                            <i className="fa-solid fa-bell-slash fa-fw" />
                          </button>
                        </div>
                      ))}

                    <div className="tag tag-link organization-member-tag-profile addon">
                      <a
                        href={Router.path("userprofile", { _id: member.user })}
                        aria-label={t(
                          "organizations.settings.member.profile",
                          "Visit profile for {USER}",
                          { USER: userName },
                        )}
                        data-bs-title={t(
                          "organizations.settings.member.profile",
                          "Visit profile for {USER}",
                          { USER: userName },
                        )}
                      >
                        <i className="fa-solid fa-user fa-fw" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mb-3">
              <FormControl
                id="group-settings-members-search"
                type="text"
                label={t(
                  "organizations.settings.field.addMembers",
                  "Add a new member to your organization",
                )}
                prepend="fa-solid fa-user fa-fw"
                placeholder={t(
                  "organizations.settings.field.addMember.placeholder",
                  "Type name of buddy",
                )}
                value={userSearch}
                onChange={(value) => setUserSearch(value)}
              />
            </div>
            {!!userSearch && (
              <div className="tag-group multiline">
                <FoundUsers
                  organization={organization}
                  userSearch={userSearch}
                  onAdd={handleMemberAdd}
                />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="details-addition">
        <h3>
          {t("organizations.settings.linksCollection.title", "{NAME}-views", {
            NAME: PublicSettings.siteName,
          })}
        </h3>
        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="fw-bold text-nowrap">
            {t("organization.settings.organizationId", "Organization ID")}:
          </span>
          <code className="text-truncate">{organization._id}</code>
          <button
            className="btn btn-sm py-0 px-1"
            type="button"
            onClick={() => copyToClipboard(organization._id)}
            data-bs-title={t("organization.settings.copyId", "Copy ID")}
            aria-label={t("organization.settings.copyId", "Copy ID")}
          >
            <i className="fa-regular fa-copy" />
          </button>
          <a
            href={wikiUrl("Organization-Settings")}
            target="_blank"
            rel="noreferrer"
            aria-label={t("organizations.settings.links.wikiInfo", "Wiki documentation")}
            data-bs-title={t("organizations.settings.links.wikiInfo", "Wiki documentation")}
          >
            <i className="fa-solid fa-circle-info fa-fw" />
          </a>
        </div>
        {/* Frame views */}
        <h5 className="mt-4 mb-3">
          {t("organizations.settings.links.section.frame", "Frame to integrate into your website")}
        </h5>
        <div className="mb-3">
          {[
            {
              key: "frame-grouplist",
              label: t("organizations.settings.links.grouplist", "Grouplist"),
              url: Router.url("frameGroupList", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Grouplist",
            },
            {
              key: "frame-propose",
              label: t("organizations.settings.links.propose", "Propose"),
              url: Router.url("framePropose", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Propose",
            },
            {
              key: "frame-calendar",
              label: t("organizations.settings.links.calendar", "Calendar"),
              url: Router.url("frameCalendar", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Calendar",
            },
            {
              key: "frame-schedule",
              label: t("organizations.settings.links.schedule", "Schedule"),
              url: Router.url("frameSchedule", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Schedule",
            },
            {
              key: "frame-events",
              label: t("organizations.settings.links.events", "Events"),
              url: Router.url("frameEvents", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Events",
            },
            {
              key: "frame-week",
              label: t("organizations.settings.links.week", "Week"),
              url: Router.url("frameWeek", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Week",
            },
            {
              key: "frame-program",
              label: t("organizations.settings.links.program", "Program"),
              url: Router.url("frameProgram", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Program",
            },
            {
              key: "frame-map",
              label: t("organizations.settings.links.map", "Map"),
              url: Router.url("frame/eventsMap", {}, { query: { organization: organization._id } }),
              wikiSlug: "Frame/Map",
            },
          ].map((link) => (
            <div key={link.key} className="d-flex align-items-center gap-2">
              <span className="text-nowrap">{link.label}:</span>
              <a href={link.url} target="_blank" rel="noreferrer" className="text-truncate">
                {link.url}
              </a>
              <button
                className="btn btn-sm py-0 px-1"
                type="button"
                onClick={() => copyToClipboard(link.url)}
                data-bs-title={t("organizations.settings.links.copy", "Copy link")}
                aria-label={t("organizations.settings.links.copy", "Copy link")}
              >
                <i className="fa-regular fa-copy" />
              </button>
              <a
                href={wikiUrl(link.wikiSlug)}
                target="_blank"
                rel="noreferrer"
                aria-label={t("organizations.settings.links.wikiInfo", "Wiki documentation")}
                data-bs-title={t("organizations.settings.links.wikiInfo", "Wiki documentation")}
              >
                <i className="fa-solid fa-circle-info fa-fw" />
              </a>
            </div>
          ))}
        </div>

        {/* Kiosk views */}
        <h5 className="mt-4 mb-3">
          {t(
            "organizations.settings.links.section.kiosk",
            "Info & Interactive Screens for your venue",
          )}
        </h5>
        <div className="mb-3">
          {[
            {
              key: "kiosk-events",
              label: t("organizations.settings.links.events", "Events"),
              url: Router.url("kioskEvents", {}, { query: { organization: organization._id } }),
              wikiSlug: "Kiosk/Events",
            },
            {
              key: "kiosk-timetable",
              label: t("organizations.settings.links.timetable", "Timetable"),
              url: Router.url("timetable", {}, { query: { organization: organization._id } }),
              wikiSlug: "Kiosk/Timetable",
            },
            {
              key: "kiosk-dashboard",
              label: t("organizations.settings.links.dashboard", "Dashboard"),
              url: Router.url("kioskDashboard", {}, { query: { organization: organization._id } }),
              wikiSlug: "Kiosk/Dashboard",
            },
            {
              key: "kiosk-rummage",
              label: t("organizations.settings.links.rummage", "Rummage"),
              url: Router.url("kioskRummage", {}, { query: { organization: organization._id } }),
              wikiSlug: "kiosk/rummage",
            },
          ].map((link) => (
            <div key={link.key} className="d-flex align-items-center gap-2">
              <span className="text-nowrap">{link.label}:</span>
              <a href={link.url} target="_blank" rel="noreferrer" className="text-truncate">
                {link.url}
              </a>
              <button
                className="btn btn-sm py-0 px-1"
                type="button"
                onClick={() => copyToClipboard(link.url)}
                data-bs-title={t("organizations.settings.links.copy", "Copy link")}
                aria-label={t("organizations.settings.links.copy", "Copy link")}
              >
                <i className="fa-regular fa-copy" />
              </button>
              <a
                href={wikiUrl(link.wikiSlug)}
                target="_blank"
                rel="noreferrer"
                aria-label={t("organizations.settings.links.wikiInfo", "Wiki documentation")}
                data-bs-title={t("organizations.settings.links.wikiInfo", "Wiki documentation")}
              >
                <i className="fa-solid fa-circle-info fa-fw" />
              </a>
            </div>
          ))}
        </div>

        {organization.editableBy(currentUser) && (
          <p>
            {!!organization.createdby && (
              <>
                <span className="fw-bold">
                  {t("organizations.settings.createdBy", "Created by")}
                </span>
                : <ProfileLink userId={organization.createdby} />
                <br />
              </>
            )}
            {!!organization.time_created && (
              <>
                <span className="fw-bold">
                  {t("organizations.settings.timeCreated", "Created at")}
                </span>
                : {calendarDayFormat(organization.time_created)}
                <br />
              </>
            )}

            {!!organization.time_lastedit && (
              <>
                <span className="fw-bold">
                  {t("organizations.settings.timeLastEdit", "Last edit at")}
                </span>
                : {calendarDayFormat(organization.time_lastedit)}
              </>
            )}
          </p>
        )}
      </div>

      {organization.editableBy(currentUser) && (
        <div className="actions">
          <DeleteConfirm {...deleteConfirmAttr()} />
        </div>
      )}
    </div>
  );
}
