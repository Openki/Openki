import { Regions } from "/imports/api/regions/regions";
import { RoleEntity } from "/imports/utils/PublicSettings";

/**
 * The behavior and permissions of the `participant` and `team` roles were hardcoded in the
 * system before, now they are configured per role.
 */
const ParticipantRoleSubscription: NonNullable<RoleEntity["behavior"]["subscription"]> = {
  onPropose: true,
  onRsvp: true,
};

const TeamRoleSubscription: NonNullable<RoleEntity["behavior"]["subscription"]> = {
  manual: "unless-occupied",
  onPropose: true,
};

const TeamRoleNotifications: NonNullable<RoleEntity["behavior"]["notifications"]> = {
  onJoin: true,
  onRsvp: true,
  onComment: true,
};

const TeamRolePermissions: RoleEntity["permissions"] = {
  editGroup: true,
  moderateDiscussion: true,
  notifyAllMembers: true,
  accessAllChats: true,
  assignRoles: ["team"],
};

export async function update() {
  let updated = 0;

  for (const originalRegion of await Regions.find({ roles: { $exists: true } }).fetchAsync()) {
    const region = { ...originalRegion };
    region.roles = (
      region.roles as unknown as {
        id: string;
        icon: string;
        proposal: boolean;
        preset: boolean;
        editable: boolean;
        translations: object;
      }[]
    ).map((currentRole): RoleEntity => {
      const role: RoleEntity = {
        id: currentRole.id,
        appearance: {
          icon: currentRole.icon,
          proposal: currentRole.proposal,
          translations: currentRole.translations,
        },
        behavior: {
          preset: currentRole.preset,
          editable: currentRole.editable,
        },
        permissions: {},
      };

      switch (currentRole.id) {
        case "participant":
          // The participant role was previously hardcoded:
          // Group proposers automatically became participants and the role was hidden from the
          // search filter
          role.appearance.filter = false;
          role.behavior.subscription = ParticipantRoleSubscription;
          break;
        case "team":
          // The team role was previously hardcoded:
          // It had a group chat, got all notifications and its members could edit the group
          role.behavior.hasChat = true;
          role.behavior.subscription = TeamRoleSubscription;
          role.behavior.notifications = TeamRoleNotifications;
          role.permissions = TeamRolePermissions;
          break;
      }

      return role;
    });

    updated += await Regions.updateAsync(region._id, region);
  }

  return updated;
}
