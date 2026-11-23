import { GroupModel } from "/imports/api/groups/groups";
import { hasRole } from "/imports/api/groups/lib/hasRole";
import { isCustom, isPredefined } from "/imports/api/groups/lib/isRole";
import { Role, SystemRoles } from "/imports/api/groups/lib/Role";
import { UserModel } from "/imports/api/users/users";
import { RoleEntity } from "/imports/utils/PublicSettings";

export function isTeamRoleVisible(group: GroupModel, currentUser: UserModel | null) {
  // If there are no team-members, anybody can join
  if (!hasRole(group.members, SystemRoles.Team)) {
    return true;
  }

  if (!currentUser) {
    return false;
  }

  // Visible when already subscribed
  if (group.userHasRole(currentUser._id, SystemRoles.Team)) {
    return true;
  }

  // Admins can subscribe to all roles
  if (currentUser.hasPrivilege("admin")) {
    return true;
  }

  return false;
}

export function canSubscribeToTeam(group: GroupModel, user: UserModel) {
  // Do not allow subscribing when already subscribed
  if (group.userHasRole(user._id, SystemRoles.Team)) {
    return false;
  }

  // Admins can subscribe to all roles
  if (user.hasPrivilege("admin")) {
    return true;
  }

  // If there are no team-members, anybody can join
  if (!hasRole(group.members, SystemRoles.Team)) {
    return true;
  }

  return false;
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
