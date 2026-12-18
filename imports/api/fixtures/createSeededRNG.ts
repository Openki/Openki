import seedrandom from "seedrandom";

import { PrivateSettings } from "../../utils/PrivateSettings";

export function createSeededRNG(staticseed: string) {
  // PrivateSettings is only populated on the server. Fixture data modules can
  // end up in the client bundle through the admin test data page, where the
  // static seed decision is irrelevant anyway, so fall back to a random seed.
  return seedrandom(PrivateSettings?.prng === "static" ? staticseed : undefined);
}
