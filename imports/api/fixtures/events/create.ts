import { Mongo } from "meteor/mongo";
import { Events, EventEntity } from "../../events/events";
import { Groups } from "../../groups/groups";
import { Venues } from "../../venues/venues";
import { Log } from "../../log/log";
import { ensure } from "../ensureFixture";
import { events as eventsNhw } from "./nachhaltigkeitswoche";
import { events as eventsZuerichlernt } from "./zuerichlernt";
import { buildEvents, type FixtureConferenceEvent } from "./selforganized-conference";
import { LocalTime } from "/imports/utils/local-time";
import { PublicSettings } from "/imports/utils/PublicSettings";
import * as StringTools from "/imports/utils/string-tools";

async function mapSync<T, U>(
  array: T[],
  callbackfn: (value: T, index: number, array: T[]) => Promise<U>,
): Promise<U[]> {
  const result = [];
  let i = 0;
  for (const item of array) {
    result.push(await callbackfn(item, i, array));
    i += 1;
  }

  return result;
}

function mapAsync<T, U>(
  array: T[],
  callbackfn: (value: T, index: number, array: T[]) => Promise<U>,
): Promise<U[]> {
  return Promise.all(array.map(callbackfn));
}

async function filterAsync<T>(
  array: T[],
  callbackfn: (value: T, index: number, array: T[]) => Promise<boolean>,
): Promise<T[]> {
  const filterMap = await mapAsync(array, callbackfn);
  return array.filter((_value, index) => filterMap[index]);
}

export async function create() {
  // These events are most useful if they show up in the calendar for the
  // current week, so we move them from their original day into this
  // week but keep the weekday. On weekends we use the next week, so the
  // events stay in the future.
  // We place the first event in the series on the monday of this week
  // and all other events relative to it.
  const weekstart = new Date();
  weekstart.setHours(0);
  weekstart.setMinutes(0);
  weekstart.setSeconds(0);
  const weekday = weekstart.getDay(); // 0 = sunday ... 6 = saturday
  weekstart.setDate(weekstart.getDate() - ((weekday + 6) % 7));
  // On weekends the events go into the next week, so they stay in the future.
  if (weekday === 0 || weekday === 6) {
    weekstart.setDate(weekstart.getDate() + 7);
  }

  // The events are not sorted by date, so anchor the offset on the
  // earliest event of the series to keep the weekdays.
  let dayOfFirstEvent = new Date(Math.min(...eventsNhw.map((e) => e.start.$date)));
  dayOfFirstEvent.setHours(0);
  dayOfFirstEvent.setMinutes(0);
  dayOfFirstEvent.setSeconds(0);
  let dateOffset = weekstart.getTime() - dayOfFirstEvent.getTime();

  for (const template of await filterAsync(
    eventsNhw,
    // Don't create events that exist already
    async (e) => !(e._id && (await Events.findOneAsync({ _id: e._id }))),
  )) {
    const startLocal = LocalTime.toString(new Date(template.start.$date + dateOffset));
    const endLocal = LocalTime.toString(new Date(template.end.$date + dateOffset));
    const regionZone = await LocalTime.zoneAsync(template.region);

    const event = {
      _id: template._id,
      region: template.region,
      title: template.title,
      slug: StringTools.slug(template.title),
      description: template.description,
      categories: template.categories,
      startLocal,
      endLocal,
      venue: await ensure.venue(template.venue, template.region),
      room: template.room || "",
      createdBy: (await ensure.user(template.createdBy, template.region))._id,
      time_created: new Date(template.time_created.$date),
      time_lastedit: new Date(template.time_lastedit.$date),
      groupId: template.groupId,
      internal: template.internal || false,
      sendReminder: PublicSettings.sendReminderPreset,
      organizations: template.organizations?.map((o) => ensure.organization(o)) || [],
      teamOrganizations: [],
      start: regionZone.fromString(startLocal).toDate(),
      end: regionZone.fromString(endLocal).toDate(),
    } as unknown as EventEntity;

    event.venue = {
      _id: (event.venue as any)?._id,
      name: event.venue?.name,
      loc: event.venue?.loc,
      level: event.venue?.level,
      address: event.venue?.address,
      editor: (event.venue as any)?.editor,
    } as any;

    await Events.insertAsync(event);
  }

  // These events are most useful if they show up in the calendar for the
  // current week, so we move them from their original day into this
  // week, the first event starts two days before.
  dateOffset = 0;

  for (const template of eventsZuerichlernt) {
    if (dateOffset === 0) {
      const beginning = new Date();
      beginning.setHours(0);
      beginning.setMinutes(0);
      beginning.setSeconds(0);
      beginning.setDate(beginning.getDate() - 2);

      dayOfFirstEvent = new Date(template.start.$date);
      dayOfFirstEvent.setHours(0);
      dayOfFirstEvent.setMinutes(0);
      dayOfFirstEvent.setSeconds(0);
      dateOffset = beginning.getTime() - dayOfFirstEvent.getTime();
    }

    const startLocal = LocalTime.toString(
      new Date(new Date(template.start.$date).getTime() + dateOffset),
    );
    const endLocal = LocalTime.toString(
      new Date(new Date(template.end.$date).getTime() + dateOffset),
    );
    const regionZone = await LocalTime.zoneAsync(template.region);

    const event = {
      _id: template._id,
      region: template.region,
      title: template.title,
      slug: StringTools.slug(template.title),
      description: template.description,
      categories: template.categories,
      startLocal,
      endLocal,
      venue: template.venue._id
        ? await ensure.venue(template.venue.name, template.region, template.venue._id)
        : { name: template.venue.name },
      room: template.room || "",
      createdBy: (await ensure.user(template.createdBy, template.region))._id,
      time_created: new Date(template.time_created.$date),
      time_lastedit: new Date(template.time_lastedit.$date),
      groupId: template.groupId,
      internal: template.internal || false,
      sendReminder: template.sendReminder,
      canceled: template.canceled,
      organizations: template.organizations || [],
      teamOrganizations: [],
      participants: template.participants
        ? await mapSync(template.participants, async (participant) => ({
            ...participant,
            user: (await ensure.user(participant.user, template.region))._id,
          }))
        : [],
      noRsvp: template.noRsvp,
      maxParticipants: template.maxParticipants,
      start: regionZone.fromString(startLocal).toDate(),
      end: regionZone.fromString(endLocal).toDate(),
    } as unknown as Omit<Mongo.OptionalId<EventEntity>, "tenant">;

    // only keep a handful props from the venue
    event.venue = {
      _id: (event.venue as any)?._id,
      name: event.venue?.name,
      loc: event.venue?.loc,
      level: event.venue?.level,
      address: event.venue?.address,
      editor: (event.venue as any)?.editor,
    } as any;

    await Events.insertAsync(event);
  }

  const eventsConference = buildEvents();

  await createSelforganizedConference(eventsConference);
  await createOnlinePlanningEvents(weekstart);

  Log.record("testdata", ["Events"], {
    message: `Inserted ${
      eventsNhw.length +
      eventsZuerichlernt.length +
      eventsConference.length +
      onlinePlanningEventCount
    } event fixtures.`,
  });
}

/**
 * The conference events are scheduled on fixed weekdays of the conference
 * week. Like the NHW events, they are shifted into the current week (or the
 * next one on weekends), keeping the weekday and time so the conference
 * timetable always shows a full program.
 */
async function createSelforganizedConference(eventsConference: FixtureConferenceEvent[]) {
  const weekstart = new Date();
  weekstart.setHours(0);
  weekstart.setMinutes(0);
  weekstart.setSeconds(0);
  const weekday = weekstart.getDay(); // 0 = sunday ... 6 = saturday
  weekstart.setDate(weekstart.getDate() - ((weekday + 6) % 7));
  // On weekends the events go into the next week, so they stay in the future.
  if (weekday === 0 || weekday === 6) {
    weekstart.setDate(weekstart.getDate() + 7);
  }

  // Anchor the offset on the earliest event of the series to keep the weekdays.
  const dayOfFirstEvent = new Date(
    Math.min(...eventsConference.map((e) => new Date(e.start.$date).getTime())),
  );
  dayOfFirstEvent.setHours(0);
  dayOfFirstEvent.setMinutes(0);
  dayOfFirstEvent.setSeconds(0);
  const dateOffset = weekstart.getTime() - dayOfFirstEvent.getTime();

  for (const template of eventsConference) {
    const startLocal = LocalTime.toString(
      new Date(new Date(template.start.$date).getTime() + dateOffset),
    );
    const endLocal = LocalTime.toString(
      new Date(new Date(template.end.$date).getTime() + dateOffset),
    );
    const regionZone = await LocalTime.zoneAsync(template.region);

    const event = {
      _id: template._id,
      region: template.region,
      title: template.title,
      slug: StringTools.slug(template.title),
      description: template.description,
      categories: template.categories,
      startLocal,
      endLocal,
      venue: template.venue._id
        ? await ensure.venue(template.venue.name, template.region, template.venue._id)
        : { name: template.venue.name },
      room: template.room || "",
      createdBy: (await ensure.user(template.createdBy, template.region))._id,
      time_created: new Date(template.time_created.$date),
      time_lastedit: new Date(template.time_lastedit.$date),
      groupId: template.groupId,
      internal: template.internal || false,
      sendReminder: template.sendReminder ?? PublicSettings.sendReminderPreset,
      canceled: template.canceled,
      organizations: template.organizations?.map((o) => ensure.organization(o)) || [],
      teamOrganizations: [],
      participants: template.participants
        ? await mapSync(template.participants, async (participant) => ({
            ...participant,
            user: (await ensure.user(participant.user, template.region))._id,
          }))
        : [],
      noRsvp: template.noRsvp,
      maxParticipants: template.maxParticipants,
      start: regionZone.fromString(startLocal).toDate(),
      end: regionZone.fromString(endLocal).toDate(),
    } as unknown as EventEntity;

    event.venue = {
      _id: (event.venue as any)?._id,
      name: event.venue?.name,
      loc: event.venue?.loc,
      level: event.venue?.level,
      address: event.venue?.address,
      editor: (event.venue as any)?.editor,
    } as any;

    await Events.insertAsync(event);
  }
}

const onlinePlanningEventCount = 7;
const onlinePlanningIntervalDays = 14;

async function createOnlinePlanningEvents(weekstart: Date) {
  const group = await Groups.findOneAsync({
    name: "Planning",
    region: "9JyFCoKWkxnf8LWPh",
  });
  const venue = await Venues.findOneAsync({
    name: "Online",
    region: "9JyFCoKWkxnf8LWPh",
  });

  if (!group || !venue) {
    throw new Error("Unexpected undefined");
  }

  const regionZone = await LocalTime.zoneAsync(group.region);
  const now = new Date();

  await Promise.all(
    Array.from({ length: onlinePlanningEventCount }, async (_, index) => {
      const start = new Date(weekstart);
      start.setDate(start.getDate() + 7 + index * onlinePlanningIntervalDays);
      start.setHours(18, 0, 0, 0);
      const end = new Date(start);
      end.setHours(19, 0, 0, 0);
      const startLocal = LocalTime.toString(start);
      const endLocal = LocalTime.toString(end);
      const title = `Planning`;

      await Events.insertAsync({
        _id: ensure.fixedId([group._id, `${index}`]),
        tenant: group.tenant,
        region: group.region,
        title,
        slug: StringTools.slug(title),
        description: group.description || "",
        categories: group.categories || [],
        startLocal,
        endLocal,
        venue: {
          _id: venue._id,
          name: venue.name,
          address: venue.address,
          short: venue.short,
          editor: venue.editor,
        },
        room: "https://meet.jit.si/openki-planning",
        createdBy: group.createdby,
        time_created: now,
        time_lastedit: now,
        groupId: group._id,
        internal: true,
        sendReminder: PublicSettings.sendReminderPreset,
        organizations: group.organizations,
        teamOrganizations: [],
        start: regionZone.fromString(startLocal).toDate(),
        end: regionZone.fromString(endLocal).toDate(),
      } as unknown as EventEntity);
    }),
  );
}
