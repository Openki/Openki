import { Template } from "./Template";

/**
 * Organizations for the "Selforganized Conference Region" test region.
 *
 * Like on the conference instance this data is modeled after, the conference
 * is organized along thematic tracks (organizations) that collect matching
 * session proposals. Sessions of a track are tagged with the track
 * organization, the main organization acts as the coordination team.
 */
export const organizations: Template[] = [
  {
    _id: "Qw7SoC25xRt9YpLm2",
    name: "Selforganized Conference 2025",
    short: "SoC25",
    claim: "Ideas in Motion – an unconference built by its participants",
    description:
      "<p>The Selforganized Conference is an Openki-powered unconference. There is no program committee: participants propose sessions, express interest, take on the organizational roles and agree on a time and place together. The program grows continuously from the first ideas to the conference week.</p><p>Everything about the process is documented on the conference info page. Proposals can be submitted at any time through the propose form.</p>",
    members: ["Rowan", "Wren"],
    createdby: "Rowan",
    customGroupFields: [
      {
        type: "option",
        name: "format",
        displayText: { en: "Format" },
        editText: { en: "Format" },
        options: {
          "": { en: "(not specified)" },
          discussion: { en: "Discussion" },
          workshop: { en: "Workshop" },
          talk: { en: "Talk" },
          screening: { en: "Screening" },
          performance: { en: "Performance" },
          practice: { en: "Practice group" },
        },
        visibleFor: "all",
      },
      {
        type: "option",
        name: "language",
        displayText: { en: "Language" },
        editText: { en: "Language" },
        options: {
          "": { en: "(not specified)" },
          en: { en: "English" },
          de: { en: "German" },
          fr: { en: "French" },
          es: { en: "Spanish" },
          "en, de": { en: "English, German" },
          "en, fr": { en: "English, French" },
          "es, en": { en: "Spanish, English" },
        },
        visibleFor: "all",
      },
      {
        type: "option",
        name: "duration",
        displayText: { en: "Approximate duration" },
        editText: { en: "Approximate duration" },
        options: {
          "": { en: "(not specified)" },
          "45 min": { en: "45 minutes" },
          "90 min": { en: "90 minutes" },
          "3 h": { en: "3 hours" },
          "half day": { en: "Half day" },
        },
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        editText: { en: "What is needed?" },
        editPlaceholder: {
          en: "eg. room with chairs in a circle, projector, 10 laptops",
        },
        visibleFor: "all",
        type: "multiLine",
      },
      {
        name: "orga",
        displayText: { en: "Orga Notes (not public)" },
        editText: {
          en: "Notes for the coordination team (visible for editors only, optional)",
        },
        editPlaceholder: {
          en: "I can only offer this session on the weekend",
        },
        visibleFor: "editors",
        type: "multiLine",
      },
    ],
  },
  {
    name: "Workshops",
    short: "Workshop",
    claim: "Hands-on sessions and skill shares",
    description:
      "<p>All workshops and hands-on skill shares of the conference. If your proposal is about learning or making something together, tag it with this track.</p>",
    members: ["Marigold"],
    createdby: "Marigold",
  },
  {
    name: "Discussions",
    short: "Talks",
    claim: "Talks, debates and discussions",
    description:
      "<p>Talks, debates and discussion rounds. This track collects sessions where the main part is talking and thinking together.</p>",
    members: ["Wren"],
    createdby: "Wren",
  },
  {
    name: "Film Screenings",
    short: "Cinema",
    claim: "Cinema program",
    description:
      "<p>Film screenings and documentaries shown during the conference week, followed by discussions with the audience.</p>",
    members: ["Quill"],
    createdby: "Quill",
  },
  {
    name: "Stage",
    short: "Stage",
    claim: "Concerts, theatre and performances",
    description:
      "<p>Concerts, street theatre, performances and everything that happens on the open air stage in the evening.</p>",
    members: ["Vesper"],
    createdby: "Vesper",
  },
  {
    name: "For Kids",
    short: "Kids",
    claim: "A collection of sessions for kids and families",
    description:
      "<p>Sessions that are suitable for children or planned together with them. Families can find everything for their kids here.</p>",
    members: ["Hazel"],
    createdby: "Hazel",
  },
  {
    name: "Pending review",
    short: "Pending",
    claim: "Proposals that are checked by the team",
    description:
      "<p>New proposals land here until a member of the coordination team has looked at them and moved them to a matching track.</p>",
    members: ["Rowan"],
    createdby: "Rowan",
  },
  {
    name: "Online Sessions",
    short: "Online",
    claim: "Remote participation and hybrid sessions",
    description:
      "<p>Sessions that happen partly or fully online, so people who cannot travel to Val-Fleury can still take part. This track also helps speakers find a room with a stable connection.</p>",
    members: ["Cinder"],
    createdby: "Cinder",
  },
  {
    name: "Rejections",
    short: "Rejected",
    claim: "Proposals that did not make it into the program",
    description:
      "<p>Proposals that were declined, for example duplicates or sessions without an organizer. They stay visible here so nothing disappears silently and ideas can be picked up next year.</p>",
    members: ["Rowan"],
    createdby: "Rowan",
  },
  {
    name: "Food & Gardens",
    short: "Food",
    claim: "Feeding the camp and growing things",
    description:
      "<p>Everything around the collective kitchen, food sharing, gardens and agriculture. This track also coordinates shifts so that cooking does not fall on the same few people every day.</p>",
    members: ["Marigold", "Basil"],
    createdby: "Marigold",
  },
  {
    name: "Crafts & Repair",
    short: "Crafts",
    claim: "Making, mending and fixing things together",
    description:
      "<p>Textile work, woodwork, repair cafés and all other crafts. The track collects wishes for tools and materials and organizes the shared toolbox at the infopoint.</p>",
    members: ["Bramble"],
    createdby: "Bramble",
  },
  {
    name: "Health & Body",
    short: "Body",
    claim: "Health, movement and care",
    description:
      "<p>Sessions about physical and mental health, movement, bodywork and care. The quiet room next to the library is reserved for this track in the mornings.</p>",
    members: ["Fern"],
    createdby: "Fern",
  },
  {
    name: "Tech & Digital",
    short: "Tech",
    claim: "Digital skills, infrastructure and security",
    description:
      "<p>Workshops and discussions about computers, networks and digital security. The media lab and its 12 machines belong to this track; bring your own devices if you can.</p>",
    members: ["Cinder", "Moss"],
    createdby: "Cinder",
  },
];
