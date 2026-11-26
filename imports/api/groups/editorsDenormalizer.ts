import { Mongo } from "meteor/mongo";

import { GroupEntity, Groups } from "./groups";
import * as eventOrganizationsAndEditorsDenormalizer from "../events/organizationsAndEditorsDenormalizer";
import { isSameRole } from "/imports/api/groups/lib/isRole";
import { predefinedRole } from "/imports/api/groups/lib/Role";
import { loadRoles } from "/imports/api/regions/loadRoles";

/**
 * Recalculate the editors field
 */
export async function updateEditors(groupIdOrSelector: string | Mongo.Selector<GroupEntity>) {
  for (const group of await Groups.find(groupIdOrSelector).fetchAsync()) {
    const regionRoles = await loadRoles(group.region);

    const editors = group.teamOrganizations.slice();

    // Members of a role with the `editGroup` permission can edit the group
    const rolesThatCanEditGroup = regionRoles
      .filter((regionRole) => regionRole.permissions?.editGroup)
      .map((regionRole) => predefinedRole(regionRole.id));

    editors.push(
      ...group.members
        .filter((m) =>
          m.roles.some((r) => rolesThatCanEditGroup.some((role) => isSameRole(role, r))),
        )
        .map((m) => m.user),
    );

    const update = { $set: { editors } };

    await Groups.updateAsync({ _id: group._id }, update);

    // At some point we'll have to figure out a proper caching hierarchy
    await eventOrganizationsAndEditorsDenormalizer.updateOrganizationsAndEditors({
      groupId: group._id,
    });
  }
}
