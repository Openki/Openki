import { GroupsCollection } from "/imports/api/groups/groups";
import { EventsCollection } from "/imports/api/events/events";

export async function update() {
  let updated = 0;

  const Groups = new GroupsCollection("Courses");
  const Events = new EventsCollection("Events");

  for (const group of await Groups.find({ image: { $exists: true } }).fetchAsync()) {
    updated += await Groups.updateAsync(
      { _id: group._id },
      { $set: { compactImage: group.image } },
    );

    updated += await Events.updateAsync(
      { groupId: group._id },
      { $set: { groupImage: group.image, groupCompactImage: group.image } },
      { multi: true },
    );
  }

  return updated;
}
