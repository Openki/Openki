import { TenantsCollection } from "/imports/api/tenants/tenants";

export async function update() {
  let updated = 0;

  const Tenants = new TenantsCollection("Tenants");
  updated += await Tenants.updateAsync({}, { $set: { admins: [] } }, { multi: true });

  return updated;
}
