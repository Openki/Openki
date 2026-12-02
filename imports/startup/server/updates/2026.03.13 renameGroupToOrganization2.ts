import { GroupEntity, GroupsCollection } from "/imports/api/groups/groups";
import { EventEntity, EventsCollection } from "/imports/api/events/events";
import { RegionEntity, RegionsCollection } from "/imports/api/regions/regions";
import { VenueCollection, VenueEntity } from "/imports/api/venues/venues";
import { UserEntity, Users } from "/imports/api/users/users";

export async function update() {
  let updated = 0;

  for (const originalUser of await Users.find().fetchAsync()) {
    const user = { ...originalUser } as UserEntity & {
      groups?: UserEntity["organizations"];
    };

    if (user.groups) {
      user.organizations = user.groups;
    }
    delete user.groups;

    updated += await Users.updateAsync(user._id, user);
  }

  const Venues = new VenueCollection("Venues");
  for (const originalVenue of await Venues.find().fetchAsync()) {
    const venue = { ...originalVenue } as VenueEntity & {
      editGroup?: VenueEntity["editOrganization"];
    };

    if (venue.editGroup) {
      venue.editOrganization = venue.editGroup;
    }
    delete venue.editGroup;

    updated += await Venues.updateAsync(venue._id, venue);
  }

  const Regions = new RegionsCollection("Regions");
  for (const originalRegion of await Regions.find().fetchAsync()) {
    const region = { ...originalRegion } as RegionEntity & {
      featuredGroup?: RegionEntity["featuredOrganization"];
    };

    if (region.featuredGroup) {
      region.featuredOrganization = region.featuredGroup;
    }
    delete region.featuredGroup;

    updated += await Regions.updateAsync(region._id, region);
  }

  const Events = new EventsCollection("Events");
  for (const originalEvent of await Events.find().fetchAsync()) {
    const event = { ...originalEvent } as EventEntity & {
      groups?: EventEntity["organizations"];
    };

    if (event.groups) {
      event.organizations = event.groups;
    }
    delete event.groups;

    updated += await Events.updateAsync(event._id, event);
  }

  const Groups = new GroupsCollection("Courses");
  for (const originalGroup of await Groups.find().fetchAsync()) {
    const group = { ...originalGroup } as GroupEntity & {
      groups?: GroupEntity["organizations"];
    };

    if (group.groups) {
      group.organizations = group.groups;
    }
    delete group.groups;

    updated += await Groups.updateAsync(group._id, group);
  }

  return updated;
}
