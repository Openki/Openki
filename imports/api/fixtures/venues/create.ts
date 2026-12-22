import { assignIn } from "es-toolkit/compat";

import { ensure } from "/imports/api/fixtures/ensureFixture";
import { Regions } from "/imports/api/regions/regions";
import { FacilityOption, Venues } from "/imports/api/venues/venues";

import { venues as venuesBase } from "./data";
import { venues as zuerichlerntVenues } from "./zuerichlernt";
import { venues as conferenceVenues } from "./selforganized-conference";
import { Log } from "../../log/log";

export interface VenueTemplate {
  _id?: string;
  name: string;
  region?: string;
  maxPeople?: number;
  maxWorkplaces?: number;
  address: string;
  route?: string;
  slug?: string;
  short?: string;
  loc?: {
    type: string;
    coordinates: number[];
  };
  otherFacilities?: string;
  description?: string;
  website?: string;
  facilities?: Partial<Record<FacilityOption, boolean>>;
  bookingIcal?: string;
  allowParallelEvents?: boolean;
  editOrganization?: string;
  createdby?: string;
  editor?: string;
  restrictedUse?: boolean;
}

export async function create() {
  const venues = [...venuesBase, ...zuerichlerntVenues, ...conferenceVenues];
  const testRegion = await Regions.findOneAsync("9JyFCoKWkxnf8LWPh");
  if (!testRegion) {
    throw new Error("Unexpected undefined");
  }

  for (const template of venues) {
    const venueData = { ...template };

    venueData.region = template.region ? template.region : testRegion._id;

    if (venueData.editOrganization) {
      venueData.editOrganization = await ensure.organization(venueData.editOrganization);
    }

    const venue = await ensure.venue(venueData.name, venueData.region, venueData._id);

    assignIn(venue, venueData);

    // make a exception for the online venue
    if (venueData.name === "Online" ) {
      delete venue.loc;
    }

    venue.createdby = (await ensure.user(venue.createdby, venueData.region))._id;
    venue.editor = venue.editor
      ? (await ensure.user(venue.editor, venueData.region))._id
      : (await ensure.user(venue.createdby, venueData.region))._id;

    if (venue.restrictedUse) {
      venue.name += " (only Hosts)";
    }

    venue.allowParallelEvents = venueData.allowParallelEvents ?? true;

    await Venues.updateAsync(venue._id, venue);
  }

  Log.record("testdata", ["Venues"], { message: `Inserted ${venues.length} venue fixtures.` });
}
