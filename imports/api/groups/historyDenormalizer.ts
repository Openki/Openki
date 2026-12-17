import { GroupCustomRole, GroupEntity, GroupMember, GroupModel, Groups } from "./groups";
import { isSameRole } from "/imports/api/groups/lib/isRole";
import { RoleType } from "/imports/api/groups/lib/Role";
import { UserEntity } from "/imports/api/users/users";

export async function afterUpdate(groupId: string, userId: string) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "updated",
        data: { updatedBy: userId },
      },
    },
  });
}

export async function afterUpdateImage(groupId: string, userId: string) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "updated",
        data: { updatedBy: userId },
      },
    },
  });
}

export async function afterDeleteImage(groupId: string, userId: string) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "updated",
        data: { updatedBy: userId },
      },
    },
  });
}

export async function afterSubscribeToRole(groupId: string, userId: string, roleId: string) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "userSubscribed",
        data: { user: userId, role: roleId },
      },
    },
  });
}

export async function afterUnsubscribeFromAllRoles(group: GroupModel, member: GroupMember) {
  const historyEntries = group.roles
    .filter((r) => member.roles.some((mr) => isSameRole(mr, r)))
    .map((groupRole) => {
      switch (groupRole.type) {
        case RoleType.Predefined:
          return {
            dateTime: new Date(),
            type: "userUnsubscribed",
            data: { user: member.user, role: groupRole.id },
          };
        case RoleType.Custom:
          return {
            dateTime: new Date(),
            type: "userUnsubscribedFromCustomRole",
            // We store the roleLabel so we can show it even if the custom role changes.
            data: { user: member.user, role: groupRole.label },
          };

        default:
          throw new Error("Unexpected value for groupRole.type");
      }
    });

  await Groups.updateAsync(group._id, {
    $addToSet: {
      history: { $each: historyEntries },
    },
  });
}

export async function afterUnsubscribeFromRole(groupId: string, userId: string, roleId: string) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "userUnsubscribed",
        data: { user: userId, role: roleId },
      },
    },
  });
}

export async function afterSubscribeToCustomRole(
  groupId: GroupEntity["_id"],
  userId: UserEntity["_id"],
  roleLabel: GroupCustomRole["label"],
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "userSubscribedToCustomRole",
        // We store the roleLabel so we can show it even if the custom role changes.
        data: { user: userId, role: roleLabel },
      },
    },
  });
}

export async function afterUnsubscribeFromCustomRole(
  groupId: GroupEntity["_id"],
  userId: UserEntity["_id"],
  roleLabel: GroupCustomRole["label"],
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "userUnsubscribedFromCustomRole",
        // We store the roleLabel so we can show it even if the custom role changes.
        data: { user: userId, role: roleLabel },
      },
    },
  });
}

export async function afterOrganizationPromoteUpdate(
  groupId: string,
  organizationId: string,
  enable: boolean,
  userId: string,
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "organizationPromote",
        data: { user: userId, organization: organizationId, enable },
      },
    },
  });
}
export async function afterOrganizationTeamUpdate(
  groupId: string,
  organizationId: string,
  enable: boolean,
  userId: string,
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "organizationTeam",
        data: { user: userId, organization: organizationId, enable },
      },
    },
  });
}

export async function afterEventInsert(
  groupId: string,
  userId: string,
  event: {
    _id: string;
    title: string;
    slug: string;
    startLocal: string;
  },
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "eventInserted",
        data: { createdBy: userId, ...event },
      },
    },
  });
}

export async function afterEventUpdate(
  groupId: string,
  userId: string,
  event: {
    _id: string;
    title: string;
    slug: string;
    startLocal: string;
    replicasUpdated: boolean;
  },
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "eventUpdated",
        data: { updatedBy: userId, ...event },
      },
    },
  });
}

export async function afterEventRemove(
  groupId: string,
  userId: string,
  event: {
    title: string;
    startLocal: string;
  },
) {
  await Groups.updateAsync(groupId, {
    $addToSet: {
      history: {
        dateTime: new Date(),
        type: "eventRemoved",
        data: { removedBy: userId, ...event },
      },
    },
  });
}
