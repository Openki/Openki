import { GroupMember } from "../groups/groups";
import { UserModel } from "../users/users";
import { hasPermission } from "../groups/lib/teamPermissions";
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
