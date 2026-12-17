import { GroupMember } from "../groups/groups";
import { UserModel } from "../users/users";
import { hasPermission } from "../groups/lib/rolePermissions";
import { RoleEntity } from "/imports/utils/PublicSettings";

export function canDeletePost(
  user: UserModel | undefined | null,
  regionRoles: RoleEntity[],
  group: { members: GroupMember[] },
  post: { userId?: string },
) {
  if (!user) {
    return false;
  }
  return (
    // is admin
    user.hasPrivilege("admin") ||
    // Roles with the `moderateDiscussion` permission can delete posts of other users
    hasPermission(regionRoles, group, user, "moderateDiscussion") ||
    // is creator
    post.userId === user._id
  );
}

export function canEditPost(user: { _id: string } | undefined | null, post: { userId?: string }) {
  // only the creator of a post can edit it
  if (!user || !post.userId) {
    return false;
  }
  return post.userId === user._id;
}

export function canNotifyAll(
  user: UserModel | undefined | null,
  regionRoles: RoleEntity[],
  group: { members: GroupMember[]; teamOrganizations: string[] },
) {
  if (!user) {
    return false;
  }

  return (
    // Admins can notify all
    user.hasPrivilege("admin") ||
    // Roles with the `notifyAllMembers` permission can notify all members
    hasPermission(regionRoles, group, user, "notifyAllMembers") ||
    // is in a teamOrganization
    user.organizations.some((organizationId) => group.teamOrganizations.includes(organizationId))
  );
}
