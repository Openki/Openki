import { VenueTemplate } from "./create";

const mycelia: Omit<VenueTemplate, "region"> = {
  name: "Mycelia (Openki office)",
  short: "Openki",
  address: "Sihlquai 131, 8005 Zürich",
  route:
    "The brick building is located directly on the Sihlquai. The entrance is on the left side, towards building 125 and the main station.\n\nBy public transport, on foot or by bike from Limmatplatz station: In front of the post office turn left into Ausstellungsstrasse, then just after the curve at the orange IAC wall enter the inner courtyard. It is the brick building straight ahead labelled Auer&Co. The entrance is around the corner to the right, past the wooden terrace.",
  description:
    '<p><b>Learning space and space for exchange</b></p><p>Our <a href="http://about.openki.net/?page_id=965" rel="nofollow">headquarters in Zurich downtown</a> is open to be used for all kinds of knowledge and experience exchange.<br /><br />A cat lives here. Please do not bring dogs.</p>',
  website: "http://about.openki.net/?page_id=965",
  maxPeople: 40,
  maxWorkplaces: 20,
  loc: {
    type: "Point",
    coordinates: [8.53386, 47.38484],
  },
  facilities: {
    projector: true,
    screen: true,
    audio: true,
    blackboard: true,
    whiteboard: true,
    flipchart: true,
    wifi: true,
    kitchen: true,
    wheelchairs: true,
  },
  otherFacilities:
    "Wheelchair accessible. The lift is at the back entrance (next to Auer&Co at the wooden ramp). Wheelchair accessible toilet in the attic.",
  bookingIcal:
    "https://sync.infomaniak.com/calendars/US00874/d39e03a6-c3f4-43dd-997c-666c25c56895?export",
  allowParallelEvents: false,
  createdby: "Kopf",
  editor: "Kopf",
  editOrganization: "Openki",
};

const myceliaRegions = [
  "9JyFCoKWkxnf8LWPh" /* Learning Region */,
  "MPKEnGGC8T9XyCCRG" /* Tenants Region */,
  "J6GDhEEvdmdSMzPPF" /* Festival-Calendar Region (NHW) */,
  "h4MnI3psRr8hSljk2" /* Share-a-Skill Week Region (ZL) */,
  "5JyFCoKwkxnf8LWoh" /* Projects Region */,
  "SoC7nfpk9QmWd2xrq" /* Selforganized Conference Region */,
];

export const venues: VenueTemplate[] = [
  {
    name: "Kasama",
    maxPeople: 40,
    maxWorkplaces: 15,
    address: "Militärstrasse 87a, 8004 Zürich, Switzerland",
    route:
      "Bus 31 oder 32 bis Militär/Langstrasse, dann zu Fuss Militärstrasse Richtung HB folgen, rechte Strassenseite bis 87a, im Hinterhof",
    description: "Lokaler Infoladen seit 1990",
    website: "http://kasama.ch",
    facilities: {
      projector: true,
      wifi: true,
      kitchen: true,
    },
    createdby: "FeeLing",
    editor: "FeeLing",
  },
  {
    name: "SGMK MechArtLab",
    maxPeople: 20,
    maxWorkplaces: 20,
    address: "Hohlstrasse 52, 8004 Zürich",
    route: "3 min von HelvetiaPlatz, (gleiches Gebäude wie Pusterla-Elektronik)",
    description:
      "Das MechArtLab beinhaltet Werkstatt, Schulungsraum, Techn. Bibliothek und Lager und bietet Platz für selbstorganisierte Gruppentreffen, Workshops, Jugendelektronikwerkstatt, uvm.",
    website: "http://www.sgmk-ssam.ch/mechartlab/",
    facilities: {
      projector: false,
      audio: false,
      blackboard: false,
      whiteboard: true,
      flipchart: false,
      wifi: true,
      kitchen: false,
    },
    createdby: "Sandra",
    editor: "Barbie92",
    restrictedUse: true,
  },
  {
    name: "ABS",
    address: "Hohlstrasse 481, 8048 Zürich",
  },
  {
    name: "ASZ-Badenerstrasse",
    address: "Badenerstrasse 565, 8048 Zürich, Schweiz",
  },
  {
    name: "ASZ-Rauti",
    address: "FLÜELASTR. 54 // 8047 ZÜRICH",
  },
  {
    name: "Siebbdrucki1",
    address: "Manessestrasse 23",
  },
  {
    name: "Siebdrucki2",
    address: "Im Birchbüehl 2132 Hintertannen",
  },
  {
    name: "Offene Nähstube Pompon",
    address: "Idaplatz 10, 8003 Zürich, Schweiz",
  },
  {
    name: "Gemeinschaftsgarten SeedCity",
    address: "ETH-Hönggerberg, CH-8093 Zürich",
  },
  {
    name: "ortoloco-Gemüsefeld",
    address: "Spreitenbacherstrasse 35, 8953 Dietikon",
  },
  {
    name: "Stadiongarten",
    address: "",
  },
  {
    name: "Dynamo SoundLab",
    address: "Wasserwerkstrasse 21",
  },
  {
    name: "Dynamo Tanzdach",
    address: "Wasserwerkstrasse 21, Zürich",
  },
  {
    name: "Designwerkstatt",
    address: "Toniareal Zürich",
  },
  {
    name: "A4 - Copyshop",
    address: "Dienerstrasse 19  8004 Zürich",
  },
  {
    name: "Fermento",
    address: "Rosengartenstrasse",
  },
  {
    name: "K-Set",
    address: "Innenhof der Tellstrasse 20 Zürich",
  },
  {
    name: "Lugisland CCCZH Hackerspace",
    address: "Röschibachstrasse 26",
  },
  {
    name: "Dock18",
    address: "Rote Fabrik Seestrasse 395, CH-8038 Zürich",
  },
  {
    name: "Colab",
    address: "Zentralstrasse 37 in Zürich-Wiedikon",
  },
  {
    name: "Shedhalle",
    address: "Seestrasse 395, CH-8038 Zürich",
  },
  {
    name: "Kunstraum Walcheturm",
    address: "kanonengasse 20 * 8004 Zürich",
  },
  {
    name: "Corner College",
    address: "Kochstrasse 1, CH-8004 Zürich ",
  },
  {
    name: "Mein gorsses Wohnzimmer",
    address: "Rüdisüliweg 4a",
  },
  {
    name: "Kaffee Zähringer",
    address: "Zähringerplatz 11, 8001 Zürich, Schweiz",
  },
  {
    name: "Online",
    short: "Online",
    address: "Somewhere in the cyber space",
    route: "",
    description:
      '<p>Use this venue for virtual meetings. <br /><br />We recommend using <a href="https://meet.jit.si/" rel="nofollow">Jitsi</a> or <a href="https://bigbluebutton.org/" rel="nofollow">BigBlueButton</a>.</p>',
    maxPeople: 0,
    maxWorkplaces: 0,
    facilities: {},
    restrictedUse: false,
    allowParallelEvents: true,
    createdby: "Kopf",
    editor: "Kopf",
    editOrganization: "Openki",
  },
  ...myceliaRegions.map((region) => ({
    region,
    ...mycelia,
  })),
];
