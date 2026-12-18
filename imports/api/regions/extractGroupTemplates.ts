import { GroupTemplate, PublicSettings } from "../../utils/PublicSettings";
import { RegionModel } from "./regions";

export function extractGroupTemplates(region: RegionModel | undefined) {
  if (!region?.groupTemplates?.length) {
    return (PublicSettings.groupTemplates || []) as GroupTemplate[];
  }

  return region.groupTemplates;
}
