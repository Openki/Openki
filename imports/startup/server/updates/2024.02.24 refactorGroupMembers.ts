import { OrganizationsCollection } from "/imports/api/organizations/organizations";

export async function update() {
  let updated = 0;

  const Organizations = new OrganizationsCollection("Groups");
  for (const originalGroup of await Organizations.find({}).fetchAsync()) {
    const group = { ...originalGroup };
    group.members = (group.members as unknown as string[]).map((m) => ({
      user: m,
      notify: true,
    }));

    updated += await Organizations.updateAsync(group._id, group);
  }

  return updated;
}
