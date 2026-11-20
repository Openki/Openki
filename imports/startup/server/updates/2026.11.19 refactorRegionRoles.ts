import { Regions } from "/imports/api/regions/regions";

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
    ).map((currentRole) => {
      return {
        id: currentRole.id,
        presentation: {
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
    });

    updated += await Regions.updateAsync(region._id, region);
  }

  return updated;
}
