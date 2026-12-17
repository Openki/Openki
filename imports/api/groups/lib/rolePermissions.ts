import { GroupModel, GroupRole } from "/imports/api/groups/groups";
import { hasRole } from "/imports/api/groups/lib/hasRole";
import { isCustom, isPredefined } from "/imports/api/groups/lib/isRole";
import { Role, RoleType } from "/imports/api/groups/lib/Role";
import { UserModel } from "/imports/api/users/users";
import { RoleEntity, RoleEntityDefault } from "/imports/utils/PublicSettings";

/**
 * Resolve the `behavior.subscription.manual` setting of a group role.
 *
 * Custom roles have no role entity and always default to "always".
 */
function manualSubscription(regionRoles: RoleEntity[], role: GroupRole) {
  switch (role.type) {
    case RoleType.Predefined:
      return (
        regionRoles.find((r) => r.id === role.id)?.behavior?.subscription?.manual ??
        RoleEntityDefault.behavior.subscription.manual
      );

    case RoleType.Custom:
      return "always";

    default:
      throw new Error("Unexpected value for role.type");
  }
}

/**
 * Check whether a role is displayed in the group so that the user can subscribe to it.
 * Subscribed users always see the role, e.g. to be able to unsubscribe again.
 */
export function isManualSubscriptionVisible(
  regionRoles: RoleEntity[],
  group: GroupModel,
  currentUser: UserModel | null | undefined,
  role: GroupRole,
) {
  const manual = manualSubscription(regionRoles, role);

  switch (manual) {
    case "always":
      return true;
    case "unless-occupied":
      // If the role is not occupied, anybody can subscribe
      if (!hasRole(group.members, role)) {
        return true;
      }

      if (!currentUser) {
        return false;
      }
      // Visible when already subscribed
      if (group.userHasRole(currentUser._id, role)) {
        return true;
      }

      // Admins can subscribe to all roles
      if (currentUser.hasPrivilege("admin")) {
        return true;
      }

      return false;

    default:
      throw new Error(`Unexpected value for manual: ${manual}`);
  }
}

/**
 * Check whether a user is allowed to manually subscribe to a role,
 * based on the resolved `manual` subscription setting.
 */
export function canManuallySubscribeToRole(
  regionRoles: RoleEntity[],
  group: GroupModel,
  user: UserModel,
  role: GroupRole,
) {
  // Do not allow subscribing when already subscribed
  if (group.userHasRole(user._id, role)) {
    return false;
  }

  const manual = manualSubscription(regionRoles, role);

  switch (manual) {
    case "always":
      return true;
    case "unless-occupied":
      // Admins can subscribe to all roles
      if (user.hasPrivilege("admin")) {
        return true;
      }

      // If the role is not occupied, anybody can join
      if (!hasRole(group.members, role)) {
        return true;
      }
      return false;

    default:
      throw new Error(`Unexpected value for manual: ${manual}`);
  }
}

type PermissionArgs =
  | [permission: "assignRoles", role: Role]
  | [permission: Exclude<keyof RoleEntity["permissions"], "assignRoles">];

export function hasPermission(
  regionRoles: RoleEntity[],
  group: Pick<GroupModel, "members">,
  user: UserModel | null,
  ...args: PermissionArgs
) {
  const [permission, role] = args;

  if (!user) {
    return false;
  }

  // Admins can do anything
  if (user.hasPrivilege("admin")) {
    return true;
  }

  const member = group.members.find((m) => m.user === user._id);
  if (!member) {
    // user has to be part of the group
    return false;
  }

  const membersRoles = regionRoles.filter((regionRole) =>
    member.roles.some((r) => isPredefined(r) && regionRole.id === r.id),
  );

  if (permission === "assignRoles") {
    // Members of a role can assign the roles listed in its permissions
    return membersRoles.some((memberRole) =>
      memberRole.permissions?.assignRoles?.some(
        (assignRole) =>
          (isPredefined(role) && assignRole === role.id) ||
          (isCustom(role) && assignRole === "CustomRole"),
      ),
    );
  }

  return membersRoles.some((memberRole) => memberRole.permissions?.[permission] === true);
}

export function canAddToRole(
  regionRoles: RoleEntity[],
  operator: UserModel | null,
  group: GroupModel,
  role: Role,
  userId: string,
) {
  // Do not allow subscribing when already subscribed
  if (group.userHasRole(userId, role)) {
    return false;
  }

  return hasPermission(regionRoles, group, operator, "assignRoles", role);
}

export function canRemoveFromRole(
  regionRoles: RoleEntity[],
  operator: UserModel | null,
  group: GroupModel,
  role: Role,
  userId: string,
) {
  // Do not allow unsubscribing when not subscribed
  if (!group.userHasRole(userId, role)) {
    return false;
  }

  return hasPermission(regionRoles, group, operator, "assignRoles", role);
}
