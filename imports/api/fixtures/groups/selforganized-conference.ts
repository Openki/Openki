import { GroupCustomField } from "../../groups/groups";

/**
 * Groups (session proposals) for the "Selforganized Conference Region" test region.
 *
 * The conference uses single-event groups: every session proposal is its own
 * group, matching the live conference instance this data is modeled after.
 * Groups with an event in events/selforganized-conference.ts are scheduled
 * sessions, the rest are open proposals that still collect people and roles.
 * Organization references use the track organizations by short name.
 */
export interface FixtureConferenceGroup {
  _id?: string;
  name: string;
  categories?: string[];
  tags?: string[];
  organizations?: string[];
  teamOrganizations?: string[];
  createdby: string;
  description: string;
  image?: string;
  roles: string[];
  members: {
    user: string;
    roles: string[];
    comment?: string;
  }[];
  region: string;
  singleEvent?: boolean;
  archived?: boolean;
  internal?: boolean;
  customFields?: GroupCustomField[];
  history?: {
    dateTime: {
      $date: string;
    };
    type: string;
    data: any;
  }[];
}

const region = "SoC7nfpk9QmWd2xrq";
const soc25 = "SoC25";

export const groups: FixtureConferenceGroup[] = [
  {
    _id: "CgSoC2G3Faci1rQxP",
    name: "Facilitation Skills for Horizontal Groups",
    categories: ["humanities"],
    tags: ["facilitation", "consensus", "workshop"],
    organizations: [soc25, "Workshop"],
    createdby: "Wren",
    description:
      "<p>Many of us sit in meetings where a few people talk and everyone else listens. In this workshop we practice tools that spread participation: rounds, hand signals, agenda design and how to interrupt dominant speaking without shaming anyone.</p><p>Half of the time is practice: we facilitate short rounds for each other and give feedback. Bring situations from your own groups, we will use them as material.</p>",
    roles: ["team", "participant", "facilitator", "documenter"],
    members: [
      {
        user: "Wren",
        roles: ["team", "facilitator"],
        comment: "I facilitated meeting culture trainings for five years.",
      },
      {
        user: "Fern",
        roles: ["team", "documenter"],
        comment: "I take protocol and share notes after.",
      },
      {
        user: "Moss",
        roles: ["participant"],
        comment: "Our housing collective desperately needs this.",
      },
      { user: "Pip", roles: ["participant"] },
      {
        user: "Briar",
        roles: ["participant"],
        comment: "Interested, but I can only come on Wednesday.",
      },
      { user: "Alder", roles: ["participant"] },
      { user: "Juniper", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "workshop", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, de", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Room with movable chairs, flipchart, markers",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "Prefer the morning, the afternoon I help at the infopoint.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-05-28T09:14:02.000+0000" },
        type: "updated",
        data: { updatedBy: "Wren" },
      },
      {
        dateTime: { $date: "2025-06-09T17:03:44.000+0000" },
        type: "userSubscribed",
        data: { user: "Moss", role: "participant" },
      },
      {
        dateTime: { $date: "2025-06-21T08:41:10.000+0000" },
        type: "userSubscribed",
        data: { user: "Fern", role: "documenter" },
      },
      {
        dateTime: { $date: "2025-06-29T19:22:51.000+0000" },
        type: "userSubscribed",
        data: { user: "Juniper", role: "participant" },
      },
    ],
  },
  {
    _id: "CgSoC2G3Digit4lSq",
    name: "Digital Security for Activists",
    categories: ["computer", "internet"],
    tags: ["security", "privacy", "tech"],
    organizations: [soc25, "Workshop"],
    createdby: "Cinder",
    description:
      "<p>A hands-on introduction to protecting yourself and your group: threat modeling, end-to-end encrypted messaging, safe email, metadata and what a seized phone can reveal. We install and configure tools together, so bring your phone and laptop.</p><p>No prior knowledge needed. Experienced folks are welcome to help others at the tables.</p>",
    roles: ["team", "participant", "facilitator", "tech", "host"],
    members: [
      {
        user: "Cinder",
        roles: ["team", "facilitator"],
        comment: "I do this for a living, happy to share.",
      },
      {
        user: "Tarn",
        roles: ["team", "tech"],
        comment: "I bring power strips and a switch for the lab.",
      },
      {
        user: "Fable",
        roles: ["participant"],
        comment: "Can we also cover secure group chats for unions?",
      },
      { user: "Sable", roles: ["participant"] },
      { user: "Otter", roles: ["participant"], comment: "I can help beginners one on one." },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "workshop", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Media Lab with beamer, power strips, ideally wifi that survives 20 devices",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "The Media Lab projector needs an HDMI adapter, I bring one.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-06-02T12:30:00.000+0000" },
        type: "updated",
        data: { updatedBy: "Cinder" },
      },
      {
        dateTime: { $date: "2025-06-15T14:05:18.000+0000" },
        type: "userSubscribed",
        data: { user: "Tarn", role: "tech" },
      },
      {
        dateTime: { $date: "2025-06-24T10:11:03.000+0000" },
        type: "userSubscribed",
        data: { user: "Fable", role: "participant" },
      },
    ],
  },
  {
    _id: "CgSoC2G3Kitch3n1x",
    name: "Collective Kitchen: Cooking for 100",
    categories: ["cooking"],
    tags: ["cooking", "vegan", "kitchen"],
    organizations: [soc25, "Workshop"],
    createdby: "Marigold",
    description:
      "<p>Every day the conference feeds around one hundred people from the Community Kitchen. Join a cooking shift and learn how to plan, prep and serve big pots of vegan food without stress or waste. We cover shopping math, hygiene, fire safety and how to organize a shifting rotation.</p><p>Come hungry, leave skilled. No experience needed, kids welcome with an adult.</p>",
    roles: ["team", "participant", "facilitator", "host"],
    members: [
      {
        user: "Marigold",
        roles: ["team", "facilitator", "host"],
        comment: "I run the kitchen all week, ask me anything.",
      },
      { user: "Bramble", roles: ["team"], comment: "I organize the shopping runs." },
      {
        user: "Hazel",
        roles: ["participant"],
        comment: "Coming with my two kids, we love chopping vegetables.",
      },
      { user: "Yarrow", roles: ["participant"] },
      { user: "Thistle", roles: ["participant"] },
      { user: "Fern", roles: ["participant"] },
      { user: "Alder", roles: ["participant"], comment: "I can take a shift on Friday." },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "practice", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, fr", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "half day",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Community Kitchen, aprons, someone to pick up vegetables in the morning",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "Vegetables arrive Tuesday and Friday at 8, need two carriers.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-05-19T07:55:33.000+0000" },
        type: "updated",
        data: { updatedBy: "Marigold" },
      },
      {
        dateTime: { $date: "2025-06-08T16:44:29.000+0000" },
        type: "userSubscribed",
        data: { user: "Hazel", role: "participant" },
      },
      {
        dateTime: { $date: "2025-06-27T11:02:47.000+0000" },
        type: "userSubscribed",
        data: { user: "Alder", role: "participant" },
      },
    ],
  },
  {
    _id: "CgSoC2G3R3pairC4f",
    name: "Repair Café: Fix Your Electronics",
    categories: ["handicraft", "electronics"],
    tags: ["repair", "diy", "sustainability"],
    organizations: [soc25, "Workshop"],
    createdby: "Otter",
    description:
      "<p>Bring your broken devices: lamps, radios, toasters, laptops. Together we open them up, measure, solder and hopefully fix them. Tools, soldering irons and spare parts are provided. The point is not to get free repairs but to learn how your things work and how to repair the next one alone.</p>",
    roles: ["team", "participant", "facilitator", "tech"],
    members: [
      {
        user: "Otter",
        roles: ["team", "facilitator"],
        comment: "I have repaired everything with a plug at least once.",
      },
      {
        user: "Tarn",
        roles: ["team", "tech"],
        comment: "I bring the soldering station and multimeters.",
      },
      {
        user: "Pip",
        roles: ["participant"],
        comment: "My blender and my headphones are both broken.",
      },
      { user: "Moss", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "workshop", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Workshop Tent, tables, power access for soldering irons",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-06-11T09:18:55.000+0000" },
        type: "updated",
        data: { updatedBy: "Otter" },
      },
      {
        dateTime: { $date: "2025-06-19T13:37:12.000+0000" },
        type: "userSubscribed",
        data: { user: "Tarn", role: "tech" },
      },
    ],
  },
  {
    _id: "CgSoC2G3Scr3enPri",
    name: "Screenprinting Basics",
    categories: ["handicraft"],
    tags: ["screenprinting", "diy", "art"],
    organizations: [soc25, "Workshop"],
    createdby: "Quill",
    description:
      "<p>From paper cut to finished print in one afternoon: we build screens, mix ink and print banners, patches and posters for the concert night. Bring light-colored fabric if you want to print on it. All other material is there.</p>",
    roles: ["team", "participant", "facilitator", "documenter"],
    members: [
      {
        user: "Quill",
        roles: ["team", "facilitator"],
        comment: "Printed merch for bands for ten years.",
      },
      { user: "Vesper", roles: ["team"], comment: "I coordinate the stage, we need banners!" },
      { user: "Briar", roles: ["participant"] },
      {
        user: "Sable",
        roles: ["participant"],
        comment: "Can we print the festival schedule as a poster?",
      },
      { user: "Fable", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "workshop", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, es", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Workshop Tent, water access for cleaning screens, old bedsheets for test prints",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "Ink and screens are stored in the Caserne basement, key at the infopoint.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-06-05T15:21:40.000+0000" },
        type: "updated",
        data: { updatedBy: "Quill" },
      },
      {
        dateTime: { $date: "2025-06-22T18:09:26.000+0000" },
        type: "userSubscribed",
        data: { user: "Sable", role: "participant" },
      },
    ],
  },
  {
    _id: "CgSoC2G3Pr0t3StSg",
    name: "Singing Protest Songs",
    categories: ["music", "culture"],
    tags: ["singing", "music", "protest"],
    organizations: [soc25, "Stage"],
    createdby: "Vesper",
    description:
      "<p>An evening of songs that carried movements: labor songs, civil rights hymns, punks' chants and newer anthems. We teach each other verses, try simple harmonies and rehearse a short set for the closing assembly. Instruments welcome, voices more so. Lyrics sheets exist in English, German and French.</p>",
    roles: ["team", "participant", "facilitator", "documenter"],
    members: [
      { user: "Vesper", roles: ["team", "facilitator"] },
      {
        user: "Fable",
        roles: ["participant"],
        comment: "I play guitar and know the IWW songbook by heart.",
      },
      { user: "Yarrow", roles: ["participant"] },
      {
        user: "Hazel",
        roles: ["participant"],
        comment: "My kids want to sing too, is that ok? They are loud.",
      },
      { user: "Juniper", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "performance", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, de, fr", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Open air stage or the big hall in the evening, maybe two microphones",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "Should not collide with the film screening, some people want both.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-06-14T20:00:15.000+0000" },
        type: "updated",
        data: { updatedBy: "Vesper" },
      },
      {
        dateTime: { $date: "2025-06-25T09:47:58.000+0000" },
        type: "userSubscribed",
        data: { user: "Fable", role: "participant" },
      },
      {
        dateTime: { $date: "2025-06-30T12:13:34.000+0000" },
        type: "userSubscribed",
        data: { user: "Hazel", role: "participant" },
      },
    ],
  },

  /* Open proposals, still collecting people and roles */
  {
    name: "Open Source Tools for Grassroots Organizing",
    categories: ["computer", "internet"],
    tags: ["opensource", "organizing", "tools"],
    organizations: [soc25, "Talks"],
    createdby: "Sable",
    description:
      "<p>From signal groups to shared calendars: we compare free and open source tools for organizing campaigns, collectives and unions without handing everything to big platforms. Bring your group's biggest communication frustration, we try to find an answer together.</p><p>I can present, but I am looking for a facilitator who keeps the discussion moving and someone who documents the outcome as a resource list.</p>",
    roles: ["team", "participant", "facilitator", "documenter"],
    members: [
      { user: "Sable", roles: ["team"], comment: "(proposed the session)" },
      {
        user: "Otter",
        roles: ["participant"],
        comment: "Happy to share what our housing co-op uses.",
      },
      { user: "Pip", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "discussion", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Beamer for a short demo, tables to sit in a circle",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-06-27T10:26:41.000+0000" },
        type: "updated",
        data: { updatedBy: "Sable" },
      },
      {
        dateTime: { $date: "2025-07-01T15:58:07.000+0000" },
        type: "userSubscribed",
        data: { user: "Otter", role: "participant" },
      },
    ],
  },
  {
    name: "Nonviolent Communication Practice Group",
    categories: ["humanities"],
    tags: ["nvc", "communication", "practice"],
    organizations: [soc25, "Talks"],
    createdby: "Briar",
    description:
      "<p>A gentle morning round of nonviolent communication: empathy exercises, practice with real conflicts from the camp and tools for de-escalation in our own projects. All levels welcome, including complete beginners who just want to listen.</p><p>Looking for a quiet room, ideally one with chairs and some warmth when it rains.</p>",
    roles: ["team", "participant", "facilitator", "host"],
    members: [
      { user: "Briar", roles: ["team"], comment: "(proposed the session)" },
      {
        user: "Juniper",
        roles: ["participant"],
        comment: "I practiced NVC for three years, can co-facilitate.",
      },
      { user: "Moss", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "practice", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, fr", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Quiet room, chairs, no public passers-by",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "Morning preferred, before the workshops get loud.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-06-30T08:44:19.000+0000" },
        type: "updated",
        data: { updatedBy: "Briar" },
      },
      {
        dateTime: { $date: "2025-07-02T17:36:52.000+0000" },
        type: "userSubscribed",
        data: { user: "Juniper", role: "participant" },
      },
    ],
  },
  {
    name: "Street Theatre and Clowning",
    categories: ["culture"],
    tags: ["theatre", "clowning", "performance"],
    organizations: [soc25, "Stage"],
    createdby: "Fable",
    description:
      "<p>Clowns can say what others dare not. This session is a playground: warm-ups, red nose improv and short scenes about bosses, borders and bureaucracy. We end by planning a small roaming intervention through the conference site on Saturday afternoon.</p><p>Needs a group brave enough to be ridiculous. Costumes partly provided.</p>",
    roles: ["team", "participant", "facilitator", "host"],
    members: [
      { user: "Fable", roles: ["team"], comment: "(proposed the session)" },
      {
        user: "Thistle",
        roles: ["participant"],
        comment: "I did street theatre during the climate camps.",
      },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "workshop", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, es", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Open space where we can be loud, the Conference Meadow would be perfect",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-07-01T14:12:23.000+0000" },
        type: "updated",
        data: { updatedBy: "Fable" },
      },
      {
        dateTime: { $date: "2025-07-03T09:29:44.000+0000" },
        type: "userSubscribed",
        data: { user: "Thistle", role: "participant" },
      },
    ],
  },
  {
    name: "Local History of Resistance Walk",
    categories: ["humanities"],
    tags: ["history", "walk", "local"],
    organizations: [soc25, "Talks"],
    createdby: "Alder",
    description:
      "<p>A two hour walk through the valley: the watch factory strikes of the past, the old printing presses of the cooperatives, the caves where people hid during the war, and how the empty factory became today's cultural center. I can lead it, but I would love a second person who gathers stories from long-time residents before the conference.</p>",
    roles: ["team", "participant", "facilitator", "documenter"],
    members: [
      { user: "Alder", roles: ["team"], comment: "(proposed the session)" },
      {
        user: "Yarrow",
        roles: ["participant"],
        comment: "My grandmother worked in the factory, I will ask her.",
      },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "talk", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, fr", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Nothing but shoes, maybe a small megaphone for the bigger stops",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "Route is stroller-compatible except the last stop.",
        visibleFor: "editors",
      },
    ],
    history: [
      {
        dateTime: { $date: "2025-07-02T19:05:37.000+0000" },
        type: "updated",
        data: { updatedBy: "Alder" },
      },
      {
        dateTime: { $date: "2025-07-04T11:50:09.000+0000" },
        type: "userSubscribed",
        data: { user: "Yarrow", role: "participant" },
      },
    ],
  },
  {
    name: "Restorative Justice Circle",
    categories: ["humanities"],
    tags: ["justice", "community", "care"],
    organizations: [soc25, "Talks"],
    createdby: "Moss",
    description:
      "<p>How do our groups handle harm and conflict without losing people? We sit in a circle and practice the basic steps of restorative processes: naming harm, listening rounds, accountability and reparation. The session works with role-play, not with real cases.</p>",
    roles: ["team", "participant", "facilitator"],
    members: [
      { user: "Moss", roles: ["team"], comment: "(proposed the session)" },
      { user: "Juniper", roles: ["participant"] },
      { user: "Pip", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "practice", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Quiet room where we can sit in a circle for three hours",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "",
        visibleFor: "editors",
      },
    ],
  },
  {
    name: "Wild Herb Walk",
    categories: ["sciences", "gardening"],
    tags: ["herbs", "plants", "walk"],
    organizations: [soc25, "Workshop"],
    createdby: "Hazel",
    description:
      "<p>The edges of the conference meadow are full of food and medicine: plantain, yarrow, elderflower and a dozen more. We walk slowly, learn to identify and taste what grows there and talk about how to harvest without harming the meadow. This proposal is archived because the meadow was mowed before the conference, we are looking for a new spot.</p>",
    roles: ["team", "participant", "facilitator"],
    members: [
      { user: "Hazel", roles: ["team"], comment: "(proposed the session)" },
      {
        user: "Yarrow",
        roles: ["participant"],
        comment: "I know the forest edge behind the village better anyway.",
      },
      { user: "Fern", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    archived: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "talk", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, de", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "A meadow or forest edge that was not mowed",
        visibleFor: "all",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        value: "",
        visibleFor: "editors",
      },
    ],
  },

  /* Internal groups of the conference team */
  {
    name: "Infopoint Shifts",
    categories: [],
    tags: ["infopoint", "team"],
    organizations: [soc25],
    createdby: "Rowan",
    description:
      "<p>Internal planning of the infopoint shifts: who sits at the desk, who prints the daily program, who updates the timetable screens. If you want to take a shift, write a message here.</p>",
    roles: ["team"],
    members: [
      {
        user: "Rowan",
        roles: ["team"],
        comment: "I build the shift plan on the door of the info desk.",
      },
      { user: "Wren", roles: ["team"] },
      { user: "Quill", roles: ["team"] },
    ],
    region,
    internal: true,
  },

  /* Open proposals that have not found a slot yet */
  {
    name: "Camp Radio: How to Start One",
    categories: ["internet", "culture"],
    tags: ["radio", "media", "proposal"],
    organizations: [soc25, "Pending"],
    createdby: "Cinder",
    description:
      "<p>Proposal: a camp radio for the conference week, reporting the program, playing session recordings and interviewing people at the infopoint. We are looking for people with broadcast or podcast experience and someone with a transmitter license. If enough of us join, we ask the Tech track for gear and a slot.</p>",
    roles: ["participant", "facilitator", "documenter"],
    members: [
      { user: "Cinder", roles: ["team", "facilitator"], comment: "(proposed the session)" },
      { user: "Wisp", roles: ["participant"], comment: "I run a free radio show back home." },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "discussion", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Mixer, microphones, someone with a license",
        visibleFor: "all",
      },
    ],
  },
  {
    name: "Tool Library: Inventory and Wishes",
    categories: ["handicraft"],
    tags: ["tools", "sharing", "proposal"],
    organizations: [soc25, "Pending"],
    createdby: "Bramble",
    description:
      "<p>Proposal: the conference has a surprising amount of tools in the Workshop Tent. Let us catalog them, discuss lending rules and talk about starting a tool library back home. The Crafts track supports this if we find two more people for the inventory shift.</p>",
    roles: ["participant", "facilitator"],
    members: [
      { user: "Bramble", roles: ["team", "facilitator"], comment: "(proposed the session)" },
      { user: "Olive", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "practice", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en, fr", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "3 h",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Workshop tent, the toolbox, labels, pens",
        visibleFor: "all",
      },
    ],
  },
  {
    name: "Neighbourhood Dinner Planning",
    categories: ["cooking", "misc"],
    tags: ["neighbourhood", "dinner", "proposal"],
    organizations: [soc25, "Pending"],
    createdby: "Marigold",
    description:
      "<p>Proposal: one conference evening where the whole camp cooks with and for the village. We would plan menus together with people from Val-Fleury, find the ingredients through food sharing and serve in the village hall. Looking for translators and someone who knows the neighbours.</p>",
    roles: ["participant", "facilitator", "host"],
    members: [
      { user: "Marigold", roles: ["team", "facilitator"], comment: "(proposed the session)" },
      {
        user: "Sorrel",
        roles: ["participant"],
        comment: "I live in the village, I can ask around.",
      },
      { user: "Dune", roles: ["participant"] },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "discussion", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "fr, en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "90 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "Chai tent for planning, kitchen and hall for the event",
        visibleFor: "all",
      },
    ],
  },
  {
    name: "Open Stage Coordination Round",
    categories: ["music", "culture"],
    tags: ["stage", "program", "proposal"],
    organizations: [soc25, "Pending"],
    createdby: "Vesper",
    description:
      "<p>Proposal: a daily fifteen-minute round where everyone with an idea for the meadow stage synchronizes. Sound check times, backline, who runs the PA and when the neighbours need quiet. Meant to repeat every morning after the opening assembly.</p>",
    roles: ["participant", "facilitator"],
    members: [
      { user: "Vesper", roles: ["team", "facilitator"], comment: "(proposed the session)" },
      { user: "Fable", roles: ["participant"] },
      { user: "Cedar", roles: ["participant"], comment: "I can take the morning PA shifts." },
    ],
    region,
    singleEvent: true,
    customFields: [
      { name: "format", displayText: { en: "Format" }, value: "discussion", visibleFor: "all" },
      { name: "language", displayText: { en: "Language" }, value: "en", visibleFor: "all" },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: "45 min",
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: "A table at the infopoint, the stage schedule",
        visibleFor: "all",
      },
    ],
  },
];
