import { Log } from "../../log/log";
import { RegionEntity, Regions } from "../../regions/regions";
import { ensure } from "../ensureFixture";
import regionsData from "./data.jsonc";
const { regions } = regionsData;

export async function create() {
  for (const template of regions) {
    const region = {
      ...template,
      tenant: template.tenant
        ? await ensure.tenant(
            template.tenant,
            template.admin ? (await ensure.user(template.admin))._id : undefined,
          )
        : await ensure.tenant("Hmmm"),
      defaultTeamOrganizations: template.defaultTeamOrganizations,
    } as unknown as RegionEntity;
    if (template.loc) {
      const coordinates = template.loc.toReversed() as [long: number, lat: number]; // GeoJSON takes latitude first
      region.loc = { type: "Point", coordinates };
    }
    if (template.calendarStartDate) {
      const startDate = new Date();
      startDate.setHours(0);
      startDate.setMinutes(0);
      startDate.setSeconds(0);
      if (template.calendarStartDate === "weekStart") {
        // The calendar shows the events of the week, so start on the
        // monday of the current week. On weekends the events go into
        // the next week, so start on the next monday then.
        const weekday = startDate.getDay(); // 0 = sunday ... 6 = saturday
        startDate.setDate(startDate.getDate() - ((weekday + 6) % 7));
        if (weekday === 0 || weekday === 6) {
          startDate.setDate(startDate.getDate() + 7);
        }
      } else {
        // simulate that we start two days after beginning
        startDate.setDate(startDate.getDate() - 2);
      }
      region.calendarStartDate = startDate;
    }
    await Regions.insertAsync(region);
  }

  Log.record("testdata", ["Regions"], { message: `Inserted ${regions.length} region fixtures.` });
}
