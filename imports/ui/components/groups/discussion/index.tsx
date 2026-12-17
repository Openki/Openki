import { useTranslation } from "react-i18next";

import { useDetails } from "/imports/api/groups/publications";
import { type GroupRole, type GroupModel } from "/imports/api/groups/groups";
import { predefinedRole } from "/imports/api/groups/lib/Role";

import { GeneralGroupDiscussion } from "/imports/ui/components/groups/discussion/general-group-discussion";
import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";
import { useRoleDisplay } from "/imports/utils/getRoleDisplay";
import { GroupRoleChat } from "./group-role-chat";
import { cx } from "/imports/utils/cx";
import { isSameRole } from "/imports/api/groups/lib/isRole";

import "./styles.scss";

export interface Props {
  select: string | undefined;
  groupId: string;
  eventId?: string | undefined;
}

function useAvailableRoleChats(group: GroupModel | undefined): GroupRole[] {
  const [isRegionRolesLoading, regionRoles] = useRegionRoles(group?.region);

  const user = useUser();

  if (
    isRegionRolesLoading() ||
    !group ||
    // Only available for signed in users
    !user
  ) {
    return [];
  }

  const rolesWithChatEnabled: GroupRole[] = regionRoles
    .filter((r) => r.behavior.hasChat)
    .map((r) => predefinedRole(r.id));

  const rolesThatCanAccessAllChats = regionRoles
    .filter((regionRole) => regionRole.permissions?.accessAllChats)
    .map((r) => predefinedRole(r.id));

  const availableRoleChats = group.roles.filter((groupRole) =>
    rolesWithChatEnabled.some(
      (role) =>
        // The chat needs to be enabled for the specific role
        isSameRole(groupRole, role) &&
        // The user needs the specific role,
        (group.userHasRole(user._id, role) ||
          // unless they have a role with the `accessAllChats` permission and should have access to all role chats within a group.
          rolesThatCanAccessAllChats.some((regionRole) => group.userHasRole(user._id, regionRole))),
    ),
  );
  return availableRoleChats;
}

export function Discussion({ select, groupId, eventId }: Props) {
  const [isLoading, group] = useDetails(groupId);
  const { t } = useTranslation();
  const availableRoleChats = useAvailableRoleChats(group);

  if (isLoading() || !group) {
    return null;
  }

  return (
    <div className="page-component discussion mt-4 mb-5">
      <div className="page-component-header">
        <h4>{t("group.title.Discussion", "Discussion")}</h4>
      </div>

      {availableRoleChats.length ? (
        <DiscussionWithGroupChatTabs
          select={select}
          group={group}
          eventId={eventId}
          availableRoleChats={availableRoleChats}
        />
      ) : (
        <GeneralGroupDiscussion select={select} groupId={groupId} eventId={eventId} />
      )}
    </div>
  );
}

/**
 * This component only exists so we only load data for the role chats for users with access.
 */
function DiscussionWithGroupChatTabs({
  select,
  group,
  eventId,
  availableRoleChats,
}: Omit<Props, "groupId"> & { group: GroupModel; availableRoleChats: GroupRole[] }) {
  const [isLoading, regionRoles] = useRegionRoles(group.region);
  const { roleShort } = useRoleDisplay(regionRoles);
  const { t } = useTranslation();

  if (isLoading()) {
    return null;
  }

  const tabs: { id: string; title: string }[] = [
    // The general group discussions
    { id: "discussions", title: t("group.discussion.tabTitle", "Public") },
    // Role chat tabs
    ...availableRoleChats.map((role) => ({
      id: role.id,
      title: t("group.roleChats.tabTitle", "{ROLE} chat", { ROLE: roleShort(role) }),
    })),
  ] as const;

  return (
    <>
      <nav className="mt-2 group-role-chat-tabs">
        <div className="nav nav-tabs" role="tablist">
          {tabs.map(({ id, title }, i) => {
            const tabId = `tab-${id}`;
            const tabContentId = `tab-${id}-content`;
            return (
              <button
                key={id}
                className={cx("nav-link border-bottom-0", i === 0 && "active")}
                id={tabId}
                data-bs-toggle="tab"
                data-bs-target={`#${tabContentId}`}
                role="tab"
                aria-controls={tabContentId}
                aria-selected={i === 0}
              >
                {title}
              </button>
            );
          })}
        </div>
      </nav>
      <div className="tab-content border-0">
        {tabs.map(({ id }, i) => {
          const tabId = `tab-${id}`;
          const tabContentId = `tab-${id}-content`;
          const isChatTab = id !== "discussions";
          return (
            <div
              key={id}
              className={cx(
                "tab-pane max-h-none",
                i === 0 && "show active",
                isChatTab && "group-chat-tab",
              )}
              id={tabContentId}
              role="tabpanel"
              aria-labelledby={tabId}
              tabIndex={0}
            >
              {isChatTab ? (
                <GroupRoleChat roleId={id} group={group} />
              ) : (
                <GeneralGroupDiscussion select={select} groupId={group._id} eventId={eventId} />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
