import { EventsCollection } from "/imports/api/events/events";
import { PublicSettings } from "/imports/utils/PublicSettings";

export async function update() {
  let updated = 0;

  const Events = new EventsCollection("Events");
  for (const originalEvent of await Events.find({
    sendReminder: { $exists: false },
  }).fetchAsync()) {
    const event = { ...originalEvent };
    event.sendReminder = PublicSettings.sendReminderPreset;

    updated += await Events.updateAsync(event._id, event);
  }

  return updated;
}
