import { RegionModel } from "./regions";
import { PublicSettings } from "../../utils/PublicSettings";

export function extractRoles(region: RegionModel) {
  if (!region.roles?.length) {
    return PublicSettings.defaultRoles;
  }

  return region.roles;
}
