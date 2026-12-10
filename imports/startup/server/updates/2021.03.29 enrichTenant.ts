import { Meteor } from "meteor/meteor";
import { TenantsCollection } from "/imports/api/tenants/tenants";
import { RegionsCollection } from "/imports/api/regions/regions";
import { GroupsCollection } from "/imports/api/groups/groups";
import { EventsCollection } from "/imports/api/events/events";
import { Users } from "/imports/api/users/users";

export async function update() {
  let updated = 0;

  const Tenants = new TenantsCollection("Tenants");
  const Regions = new RegionsCollection("Regions");
  const Groups = new GroupsCollection("Courses");
  const Events = new EventsCollection("Events");

  const tenantId = (await Tenants.insertAsync({
    name: Meteor.settings.public.siteName,
    members: [],
  } as any)) as string;

  updated += 1;

  updated += await Regions.updateAsync({}, { $set: { tenant: tenantId } }, { multi: true });
  updated += await Groups.updateAsync({}, { $set: { tenant: tenantId } }, { multi: true });
  updated += await Events.updateAsync({}, { $set: { tenant: tenantId } }, { multi: true });
  updated += await Users.updateAsync({}, { $set: { tenants: [] } }, { multi: true });

  return updated;
}
