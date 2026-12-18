/**
 * Events for the "Selforganized Conference Region" test region.
 *
 * These are the scheduled sessions of the conference week. As with the
 * other test data, the dates are anchored into the current week by
 * events/create.ts, keeping weekday and time, so the timetable is always
 * populated. The groupId references point at the session groups in
 * groups/selforganized-conference.ts.
 */
export interface FixtureConferenceEvent {
  _id: string;
  title: string;
  description: string;
  venue: { _id?: string; name: string };
  room?: string;
  start: {
    $date: string;
  };
  end: {
    $date: string;
  };
  time_lastedit: {
    $date: string;
  };
  region: string;
  createdBy: string;
  time_created: {
    $date: string;
  };
  organizations?: string[];
  groupId?: string;
  internal?: boolean;
  sendReminder?: boolean;
  canceled?: boolean;
  maxParticipants?: number;
  noRsvp?: boolean;
  categories?: string[];
  participants?: { user: string; companions: number }[];
}

const scheduledEvents: FixtureConferenceEvent[] = [
  {
    _id: "EvSoC2Faci1Event01",
    title: "Facilitation Skills for Horizontal Groups",
    description:
      "<p>Many of us sit in meetings where a few people talk and everyone else listens. In this workshop we practice tools that spread participation: rounds, hand signals, agenda design and how to interrupt dominant speaking without shaming anyone.</p><p>Half of the time is practice: we facilitate short rounds for each other and give feedback. Bring situations from your own groups, we will use them as material.</p>",
    venue: { name: "Caserne Community Center", _id: "VcSoC3Caserne9Rtx" },
    room: "Meeting room 1",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 20,
    region: "SoC7nfpk9QmWd2xrq",
    groupId: "CgSoC2G3Faci1rQxP",
    time_lastedit: {
      $date: "2025-06-29T19:25:02.000+0000",
    },
    time_created: {
      $date: "2025-06-29T19:23:41.000+0000",
    },
    organizations: ["SoC25", "Workshop"],
    start: {
      $date: "2025-07-14T08:00:00.000+0000",
    },
    end: {
      $date: "2025-07-14T11:00:00.000+0000",
    },
    createdBy: "Wren",
    categories: ["humanities"],
    participants: [
      { user: "Moss", companions: 0 },
      { user: "Pip", companions: 0 },
      { user: "Briar", companions: 0 },
      { user: "Juniper", companions: 1 },
      { user: "Alder", companions: 0 },
    ],
  },
  {
    _id: "EvSoC2Digit4lEv3n",
    title: "Digital Security for Activists",
    description:
      "<p>A hands-on introduction to protecting yourself and your group: threat modeling, end-to-end encrypted messaging, safe email, metadata and what a seized phone can reveal. We install and configure tools together, so bring your phone and laptop.</p><p>No prior knowledge needed. Experienced folks are welcome to help others at the tables.</p>",
    venue: { name: "Media Lab", _id: "VcSoC3MediaLabPqw" },
    room: "",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 16,
    region: "SoC7nfpk9QmWd2xrq",
    groupId: "CgSoC2G3Digit4lSq",
    time_lastedit: {
      $date: "2025-06-24T10:13:37.000+0000",
    },
    time_created: {
      $date: "2025-06-24T10:12:05.000+0000",
    },
    organizations: ["SoC25", "Workshop"],
    start: {
      $date: "2025-07-15T12:00:00.000+0000",
    },
    end: {
      $date: "2025-07-15T15:00:00.000+0000",
    },
    createdBy: "Cinder",
    categories: ["computer", "internet"],
    participants: [
      { user: "Fable", companions: 0 },
      { user: "Sable", companions: 0 },
      { user: "Otter", companions: 0 },
      { user: "Pip", companions: 0 },
    ],
  },
  {
    _id: "EvSoC2Kitch3nEv3n",
    title: "Collective Kitchen: Cooking for 100",
    description:
      "<p>Every day the conference feeds around one hundred people from the Community Kitchen. Join a cooking shift and learn how to plan, prep and serve big pots of vegan food without stress or waste. We cover shopping math, hygiene, fire safety and how to organize a shifting rotation.</p><p>Come hungry, leave skilled. No experience needed, kids welcome with an adult.</p>",
    venue: { name: "Community Kitchen", _id: "VcSoC3KitchenZxwm" },
    room: "",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 12,
    region: "SoC7nfpk9QmWd2xrq",
    groupId: "CgSoC2G3Kitch3n1x",
    time_lastedit: {
      $date: "2025-06-27T11:04:18.000+0000",
    },
    time_created: {
      $date: "2025-06-27T11:03:02.000+0000",
    },
    organizations: ["SoC25", "Workshop"],
    start: {
      $date: "2025-07-16T08:00:00.000+0000",
    },
    end: {
      $date: "2025-07-16T13:00:00.000+0000",
    },
    createdBy: "Marigold",
    categories: ["cooking"],
    participants: [
      { user: "Hazel", companions: 2 },
      { user: "Yarrow", companions: 0 },
      { user: "Thistle", companions: 0 },
      { user: "Fern", companions: 0 },
      { user: "Alder", companions: 0 },
    ],
  },
  {
    _id: "EvSoC2R3pairEv3nt",
    title: "Repair Café: Fix Your Electronics",
    description:
      "<p>Bring your broken devices: lamps, radios, toasters, laptops. Together we open them up, measure, solder and hopefully fix them. Tools, soldering irons and spare parts are provided. The point is not to get free repairs but to learn how your things work and how to repair the next one alone.</p>",
    venue: { name: "Workshop Tent", _id: "VcSoC3WorkshopTnz" },
    room: "",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 0,
    region: "SoC7nfpk9QmWd2xrq",
    groupId: "CgSoC2G3R3pairC4f",
    time_lastedit: {
      $date: "2025-06-19T13:39:44.000+0000",
    },
    time_created: {
      $date: "2025-06-19T13:38:20.000+0000",
    },
    organizations: ["SoC25", "Workshop"],
    start: {
      $date: "2025-07-17T12:00:00.000+0000",
    },
    end: {
      $date: "2025-07-17T16:00:00.000+0000",
    },
    createdBy: "Otter",
    categories: ["handicraft", "electronics"],
    participants: [
      { user: "Pip", companions: 0 },
      { user: "Moss", companions: 0 },
      { user: "Tarn", companions: 0 },
    ],
  },
  {
    _id: "EvSoC2Scr3enEv3nt",
    title: "Screenprinting Basics",
    description:
      "<p>From paper cut to finished print in one afternoon: we build screens, mix ink and print banners, patches and posters for the concert night. Bring light-colored fabric if you want to print on it. All other material is there.</p>",
    venue: { name: "Workshop Tent", _id: "VcSoC3WorkshopTnz" },
    room: "",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 15,
    region: "SoC7nfpk9QmWd2xrq",
    groupId: "CgSoC2G3Scr3enPri",
    time_lastedit: {
      $date: "2025-06-22T18:11:29.000+0000",
    },
    time_created: {
      $date: "2025-06-22T18:10:03.000+0000",
    },
    organizations: ["SoC25", "Workshop"],
    start: {
      $date: "2025-07-18T08:00:00.000+0000",
    },
    end: {
      $date: "2025-07-18T11:00:00.000+0000",
    },
    createdBy: "Quill",
    categories: ["handicraft"],
    participants: [
      { user: "Briar", companions: 0 },
      { user: "Sable", companions: 0 },
      { user: "Fable", companions: 0 },
    ],
  },
  {
    _id: "EvSoC2Pr0t3stEv3n",
    title: "Singing Protest Songs",
    description:
      "<p>An evening of songs that carried movements: labor songs, civil rights hymns, punks' chants and newer anthems. We teach each other verses, try simple harmonies and rehearse a short set for the closing assembly. Instruments welcome, voices more so. Lyrics sheets exist in English, German and French.</p>",
    venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
    room: "Open air stage",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 0,
    region: "SoC7nfpk9QmWd2xrq",
    groupId: "CgSoC2G3Pr0t3StSg",
    time_lastedit: {
      $date: "2025-06-30T12:15:46.000+0000",
    },
    time_created: {
      $date: "2025-06-30T12:14:22.000+0000",
    },
    organizations: ["SoC25", "Stage"],
    start: {
      $date: "2025-07-19T18:00:00.000+0000",
    },
    end: {
      $date: "2025-07-19T19:30:00.000+0000",
    },
    createdBy: "Vesper",
    categories: ["music", "culture"],
    participants: [
      { user: "Fable", companions: 1 },
      { user: "Yarrow", companions: 0 },
      { user: "Hazel", companions: 2 },
      { user: "Juniper", companions: 0 },
    ],
  },
  {
    _id: "EvSoC2Cl0singEv3n",
    title: "Closing Assembly",
    description:
      "<p>One last round together: how was the week, what worked, what do we change for the next conference? The singing group plays their rehearsed set, the kitchen serves leftover soup and we clean the site afterwards. Everyone helps for half an hour before the party.</p>",
    venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
    room: "",
    internal: false,
    sendReminder: false,
    noRsvp: false,
    maxParticipants: 0,
    region: "SoC7nfpk9QmWd2xrq",
    time_lastedit: {
      $date: "2025-07-01T16:40:12.000+0000",
    },
    time_created: {
      $date: "2025-07-01T16:39:01.000+0000",
    },
    organizations: ["SoC25"],
    start: {
      $date: "2025-07-20T15:00:00.000+0000",
    },
    end: {
      $date: "2025-07-20T17:00:00.000+0000",
    },
    createdBy: "Rowan",
    categories: ["misc"],
    participants: [
      { user: "Rowan", companions: 0 },
      { user: "Wren", companions: 0 },
      { user: "Marigold", companions: 0 },
      { user: "Otter", companions: 0 },
    ],
  },
];

/*
 * The remaining program is generated from the 84 session groups in
 * groups/selforganized-conference-sessions.ts: one event per scheduled
 * session, laid out on a 7-day, 7-slot grid over the 14 conference venues.
 * The $date values are absolute UTC instants like in the list above;
 * events/create.ts shifts the whole series into the current week.
 */

import crypto from "node:crypto";

import { venues as conferenceVenues } from "../venues/selforganized-conference";
import { buildSessions, conferenceUsers } from "../groups/selforganized-conference-sessions";

const region = "SoC7nfpk9QmWd2xrq";
const soc25 = "SoC25";

const conferenceVenueIds = conferenceVenues
  .filter((v) => v.region === region && v._id)
  .map((v) => ({ _id: v._id as string, name: v.name }));

const caserneRooms = ["Meeting room 1", "Meeting room 2", "Big hall", "Library"];

function isoDate(ms: number) {
  return new Date(ms).toISOString().replace("Z", "+0000");
}

function md5Id(prefix: string, name: string) {
  return crypto.createHash("md5").update(`${prefix}-${name}`).digest("hex").substring(0, 17);
}

const sessionTimeAnchor = Date.UTC(2025, 5, 28, 10, 0, 0, 0);

export function buildEvents(): FixtureConferenceEvent[] {
  const generatedSessionEvents: FixtureConferenceEvent[] = buildSessions().map((session, i) => {
    const venue = conferenceVenueIds[session.venueIdx % conferenceVenueIds.length];
    const start = session.startMs;
    const end = start + session.durationMin * 60 * 1000;

    const participants = [0, 1, 2, 3, 4, 5].slice(0, 3 + (i % 4)).map((j) => ({
      user: conferenceUsers[(i * 5 + j * 13 + 7) % conferenceUsers.length],
      companions: j % 4 === 2 ? i % 3 : 0,
    }));

    return {
      _id: session._id,
      title: session.name,
      description: session.description,
      venue,
      room: venue._id === "VcSoC3Caserne9Rtx" ? caserneRooms[i % caserneRooms.length] : "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: session.maxParticipants,
      region,
      groupId: session.groupId,
      time_lastedit: { $date: isoDate(sessionTimeAnchor + i * 53 * 60 * 1000 + 3600000) },
      time_created: { $date: isoDate(sessionTimeAnchor + i * 53 * 60 * 1000) },
      organizations: [soc25, session.track],
      start: { $date: isoDate(start) },
      end: { $date: isoDate(end) },
      createdBy: session.createdBy,
      categories: session.categories,
      canceled: session.canceled,
      participants,
    } satisfies FixtureConferenceEvent;
  });

  const additionalEvents: FixtureConferenceEvent[] = [
    {
      _id: md5Id("conference-event", "Opening Assembly"),
      title: "Opening Assembly",
      description:
        "<p>We open the conference week together: how this unconference works, the few rules we have, the venues map and how to propose sessions. The tracks introduce themselves in one minute each. Afterwards the kitchen serves soup.</p>",
      venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-06-27T18:20:00.000+0000" },
      time_created: { $date: "2025-06-27T18:15:00.000+0000" },
      organizations: [soc25],
      start: { $date: "2025-07-14T17:00:00.000+0000" },
      end: { $date: "2025-07-14T18:30:00.000+0000" },
      createdBy: "Rowan",
      categories: ["misc"],
      participants: [
        { user: "Rowan", companions: 0 },
        { user: "Wren", companions: 1 },
        { user: "Marigold", companions: 0 },
        { user: "Fern", companions: 0 },
        { user: "Bramble", companions: 2 },
        { user: "Otter", companions: 0 },
      ],
    },
    {
      _id: md5Id("conference-event", "Concert: Watchmakers' Union"),
      title: "Concert: Watchmakers' Union",
      description:
        "<p>A local band plays old watchmaker work songs and new ones about the same old problems. Free entry, donations go to the venue fund, the bar supports the kitchen crew.</p>",
      venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-06-28T11:05:00.000+0000" },
      time_created: { $date: "2025-06-28T11:00:00.000+0000" },
      organizations: [soc25, "Stage"],
      start: { $date: "2025-07-15T20:00:00.000+0000" },
      end: { $date: "2025-07-15T22:00:00.000+0000" },
      createdBy: "Vesper",
      categories: ["music", "culture"],
      participants: [
        { user: "Vesper", companions: 0 },
        { user: "Fable", companions: 1 },
        { user: "Sable", companions: 0 },
      ],
    },
    {
      _id: md5Id("conference-event", "Concert: Queer Country Collective"),
      title: "Concert: Queer Country Collective",
      description:
        "<p>Folk country from four cities about leaving and staying. The kids who built junk instruments in the kids tent open the evening with their one song.</p>",
      venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-06-29T14:45:00.000+0000" },
      time_created: { $date: "2025-06-29T14:40:00.000+0000" },
      organizations: [soc25, "Stage"],
      start: { $date: "2025-07-17T20:00:00.000+0000" },
      end: { $date: "2025-07-17T22:00:00.000+0000" },
      createdBy: "Vesper",
      categories: ["music", "culture"],
      participants: [
        { user: "Vesper", companions: 0 },
        { user: "Hazel", companions: 2 },
        { user: "Yarrow", companions: 0 },
        { user: "Dune", companions: 1 },
      ],
    },
    {
      _id: md5Id("conference-event", "DJ Set: Pasture Sound System"),
      title: "DJ Set: Pasture Sound System",
      description:
        "<p>The sound system crew from the DIY session plays until the neighbours' patience, which is 01:00 sharp. Bring earplugs, the low end is honest.</p>",
      venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-06-29T14:50:00.000+0000" },
      time_created: { $date: "2025-06-29T14:48:00.000+0000" },
      organizations: [soc25, "Stage"],
      start: { $date: "2025-07-18T22:00:00.000+0000" },
      end: { $date: "2025-07-19T01:00:00.000+0000" },
      createdBy: "Cinder",
      categories: ["music"],
      participants: [
        { user: "Cinder", companions: 0 },
        { user: "Wisp", companions: 2 },
      ],
    },
    {
      _id: md5Id("conference-event", "Film Shorts Block: Mountains and Machines"),
      title: "Film Shorts Block: Mountains and Machines",
      description:
        "<p>A silent-era short about the region's factories, a film about the last cable plaiter and three modern shorts. Live piano accompaniment if the pianist's train arrives.</p>",
      venue: { name: "Old Cinema", _id: "VcSoC3OldCinemaQw" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 90,
      region,
      time_lastedit: { $date: "2025-06-30T09:12:00.000+0000" },
      time_created: { $date: "2025-06-30T09:10:00.000+0000" },
      organizations: [soc25, "Cinema"],
      start: { $date: "2025-07-16T20:30:00.000+0000" },
      end: { $date: "2025-07-16T22:30:00.000+0000" },
      createdBy: "Quill",
      categories: ["film", "culture"],
      participants: [
        { user: "Quill", companions: 0 },
        { user: "Iris", companions: 0 },
        { user: "Reed", companions: 1 },
      ],
    },
    {
      _id: md5Id("conference-event", "Silent Parade Through Town"),
      title: "Silent Parade Through Town",
      description:
        "<p>We walk through Val-Fleury with the banners made in the workshop, in silence, carrying the names the region remembers. The parade ends at the station square with readings in four languages.</p>",
      venue: { name: "Station Square", _id: "VcSoC3St4tionSq2r" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-07-01T08:30:00.000+0000" },
      time_created: { $date: "2025-07-01T08:25:00.000+0000" },
      organizations: [soc25],
      start: { $date: "2025-07-19T17:00:00.000+0000" },
      end: { $date: "2025-07-19T18:00:00.000+0000" },
      createdBy: "Bramble",
      categories: ["culture", "humanities"],
      participants: [
        { user: "Bramble", companions: 0 },
        { user: "Thistle", companions: 0 },
        { user: "Briar", companions: 0 },
        { user: "Maple", companions: 0 },
      ],
    },
    {
      _id: md5Id("conference-event", "Poetry Slam Finale"),
      title: "Poetry Slam Finale",
      description:
        "<p>The week's best slam texts from the open mics, plus anyone brave enough to sign up on the night. Judged by volume of applause, rigged by the front row.</p>",
      venue: { name: "Conference Meadow", _id: "VcSoC3Meadow2Klmq" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-07-01T13:42:00.000+0000" },
      time_created: { $date: "2025-07-01T13:40:00.000+0000" },
      organizations: [soc25, "Stage"],
      start: { $date: "2025-07-19T20:00:00.000+0000" },
      end: { $date: "2025-07-19T22:00:00.000+0000" },
      createdBy: "Fable",
      categories: ["literature", "culture"],
      participants: [
        { user: "Fable", companions: 0 },
        { user: "Sorrel", companions: 1 },
        { user: "Luna", companions: 0 },
      ],
    },
    {
      _id: md5Id("conference-event", "Clean-up Crew Shift"),
      title: "Clean-up Crew Shift",
      description:
        "<p>The site must be left cleaner than we found it. Gloves, bags and grumpy but grateful coordination provided. Shift runs until the last tent is down, snack breaks enforced.</p>",
      venue: { name: "Caserne Community Center", _id: "VcSoC3Caserne9Rtx" },
      room: "Big hall",
      internal: true,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-07-02T07:55:00.000+0000" },
      time_created: { $date: "2025-07-02T07:50:00.000+0000" },
      organizations: [soc25],
      start: { $date: "2025-07-20T09:00:00.000+0000" },
      end: { $date: "2025-07-20T14:00:00.000+0000" },
      createdBy: "Marigold",
      categories: ["misc"],
      participants: [
        { user: "Marigold", companions: 0 },
        { user: "Olive", companions: 0 },
        { user: "Cedar", companions: 0 },
      ],
    },
    {
      _id: md5Id("conference-event", "Leftover Food Distribution"),
      title: "Leftover Food Distribution",
      description:
        "<p>Everything the kitchen could not use this week goes to the food sharing shelf and to the village pantry. Bring jars and bags, take what you honestly need.</p>",
      venue: { name: "Community Kitchen", _id: "VcSoC3KitchenZxwm" },
      room: "",
      internal: false,
      sendReminder: false,
      noRsvp: false,
      maxParticipants: 0,
      region,
      time_lastedit: { $date: "2025-07-02T08:01:00.000+0000" },
      time_created: { $date: "2025-07-02T08:00:00.000+0000" },
      organizations: [soc25, "Food"],
      start: { $date: "2025-07-20T14:00:00.000+0000" },
      end: { $date: "2025-07-20T16:00:00.000+0000" },
      createdBy: "Basil",
      categories: ["cooking", "misc"],
      participants: [
        { user: "Basil", companions: 0 },
        { user: "Pip", companions: 1 },
      ],
    },
  ];

  return [...scheduledEvents, ...generatedSessionEvents, ...additionalEvents];
}
