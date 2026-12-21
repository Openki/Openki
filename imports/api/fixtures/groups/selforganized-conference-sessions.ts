import crypto from "node:crypto";

import { createSeededRNG } from "../createSeededRNG";
import { type FixtureConferenceGroup } from "./selforganized-conference";

/**
 * Generated session proposals for the "Selforganized Conference Region" test region.
 *
 * The hand-written groups in selforganized-conference.ts show the shape of
 * the data; this file fills the conference with a full program: 84 session
 * proposals that each have a scheduled event in
 * events/selforganized-conference.ts. The data is built deterministically
 * from the topic list below so the ids, members and schedules are stable
 * between runs.
 *
 * The former `format` custom field of the coordination organization was
 * merged into the region's group templates (Workshop, Talk, Film screening,
 * Performance, Practice group, Discussion circle), so it is no longer sent
 * as a custom field. The format of every topic is kept as a comment below in
 * case a format field is reintroduced later.
 */

const region = "SoC7nfpk9QmWd2xrq";
const soc25 = "SoC25";

export interface SessionTopic {
  name: string;
  track: string;
  categories: string[];
  tags: string[];
  // format: string;
  language: string;
  duration: string;
  durationMin: number;
  needs: string;
  description: string;
}

const topics: SessionTopic[] = [
  {
    name: "Intro to Screenprinting: Print Your Own Patch",
    track: "Workshop",
    categories: ["handicraft", "fabric"],
    tags: ["screenprinting", "textiles", "beginners"],
    // format: "workshop",
    language: "en, de",
    duration: "3 h",
    durationMin: 180,
    needs: "Workshop tent, tables covered in old newspaper, frames and ink",
    description:
      "<p>We print patches and band shirts with paper stencils and frames from the tool library. No experience needed, bring light-colored fabric if you can.</p>",
  },
  {
    name: "Bike Repair Basics: Fix Your Own Ride",
    track: "Workshop",
    categories: ["handicraft", "metalwood"],
    tags: ["bikes", "repair", "self-help"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Bike workshop, work stands, patch kits, pump",
    description:
      "<p>Punctures, brakes and gears: we walk through the most common failures and everyone fixes their own bike on the stands. Tools and spare parts are provided, the workshop stays open all week.</p>",
  },
  {
    name: "Wild Herb Walk and Kitchen Workshop",
    track: "Workshop",
    categories: ["gardening", "cooking"],
    tags: ["herbs", "foraging", "cooking"],
    // format: "practice",
    language: "fr, en",
    duration: "3 h",
    durationMin: 180,
    needs: "Meeting point at the meadow, baskets, kitchen afterwards",
    description:
      "<p>We collect edible plants around the caserne and the meadow, learn to tell lookalikes apart and cook a shared pesto and salad with the harvest. What we cannot eat goes into the compost workshop.</p>",
  },
  {
    name: "Build a Solar Phone Charger",
    track: "Workshop",
    categories: ["electronics", "sciences"],
    tags: ["solar", "electronics", "diy"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab or workshop tent, soldering stations, solar cells, charge controllers",
    description:
      "<p>A small panel, a charge controller, a USB port: in three hours everyone builds a working solar charger for their phone. Materials for fifteen chargers are ordered, extra kits cost what you can pay.</p>",
  },
  {
    name: "Consensus Decision Making in Practice",
    track: "Workshop",
    categories: ["humanities"],
    tags: ["consensus", "facilitation", "activism"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Room with movable chairs, flipchart",
    description:
      "<p>Blocks, stand-asides, temperature checks: we practice the actual vocabulary and moves of consensus on made-up proposals. The goal is that everyone leaves able to use it in their own group.</p>",
  },
  {
    name: "Sourdough for One Hundred People",
    track: "Workshop",
    categories: ["cooking"],
    tags: ["baking", "sourdough", "collective kitchen"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Community kitchen, big mixing bowls, oven slots in the morning",
    description:
      "<p>The kitchen bakes forty loaves a day and you can learn how. We mix, fold and shape the next day's dough and talk about scaling recipes from home size to camp size.</p>",
  },
  {
    name: "Natural Dyes from Kitchen Waste",
    track: "Workshop",
    categories: ["handicraft", "fabric"],
    tags: ["dyeing", "natural colors", "upcycling"],
    // format: "workshop",
    language: "en, fr",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent, gas burners, pots, jars, onion skins and avocado pits",
    description:
      "<p>Onion skins make gold, avocado pits make pink: we simmer kitchen waste into dyes and dip fabric samples. Bring a white or light item of clothing to dip in the shared pots.</p>",
  },
  {
    name: "DIY Sound System: Cables, Amps, Boxes",
    track: "Workshop",
    categories: ["electronics", "music"],
    tags: ["sound", "diy", "stage"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent, speakers and amps from the meadow PA, cables to repair",
    description:
      "<p>How does the PA on the meadow actually work? We trace the signal from microphone to box, solder broken cables and learn what the stage crew screams about. After this session you can help run the evening stage.</p>",
  },
  {
    name: "Screen-Free Games for Big Groups",
    track: "Workshop",
    categories: ["misc", "sports"],
    tags: ["games", "evening", "everyone"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Conference meadow or village hall, nothing else",
    description:
      "<p>Parlour games for thirty people, name games for shy crowds, running games for the end of the day. Everyone leaves with three games they can run at their next camp with no materials at all.</p>",
  },
  {
    name: "Urban Gardening in Crates",
    track: "Workshop",
    categories: ["gardening", "sciences"],
    tags: ["gardening", "balcony", "beginners"],
    // format: "workshop",
    language: "en, de",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent, crates, soil, seedlings from the garden group",
    description:
      "<p>No garden needed: we fill crates and cans with soil and seedlings and talk about soil, light and watering rhythms. Everyone builds one crate garden to take home on the train.</p>",
  },
  {
    name: "Sewing Machines 101",
    track: "Workshop",
    categories: ["handicraft", "fabric"],
    tags: ["sewing", "textiles", "beginners"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Workshop tent, the three sewing machines from the tool library, fabric scraps",
    description:
      "<p>Threading, tension, straight seams: we start with the machines and end with a tote bag. Broken clothes from the free shop become practice material, so bring your mending pile too.</p>",
  },
  {
    name: "Basic Carpentry: Build a Bench",
    track: "Workshop",
    categories: ["metalwood", "handicraft"],
    tags: ["carpentry", "wood", "building"],
    // format: "practice",
    language: "en",
    duration: "half day",
    durationMin: 240,
    needs: "Workshop tent, sawhorses, hand tools, salvaged timber",
    description:
      "<p>Measuring, sawing, joining: we build sturdy benches from salvaged pallet wood that then serve the camp for the rest of the week. Half day, gloves provided, splinters guaranteed.</p>",
  },
  {
    name: "Reading and Writing Zines",
    track: "Workshop",
    categories: ["literature", "culture"],
    tags: ["zines", "writing", "print"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Library lounge, paper, the camp's folding and stapling setup",
    description:
      "<p>We read zines from the library archive, then everyone writes and folds their own half-size zine. The best ones get printed at the infopoint and leave in the zine exchange box.</p>",
  },
  {
    name: "Composting Without Smell",
    track: "Workshop",
    categories: ["biology", "gardening"],
    tags: ["compost", "soil", "camp infra"],
    // format: "talk",
    language: "en, fr",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting point at the compost behind the kitchen",
    description:
      "<p>The camp's compost works and here is why: layering, moisture, greens and browns. We visit the bins behind the kitchen and fix whatever the week did to them.</p>",
  },
  {
    name: "Massage Exchange for Tired Volunteers",
    track: "Workshop",
    categories: ["medicine", "misc"],
    tags: ["massage", "self-care", "volunteers"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Quiet room, mats or blankets, quiet hours respected",
    description:
      "<p>An hour of simple hand, shoulder and foot massage in pairs, on the floor, with oil. Meant for everyone who has been carrying boxes since Monday. Space for twelve people.</p>",
  },
  {
    name: "Circus Skills for Everyone",
    track: "Workshop",
    categories: ["sports", "misc"],
    tags: ["circus", "juggling", "play"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Conference meadow, the circus box from the kids tent",
    description:
      "<p>Juggling, diabolo, poi and human pyramids with proper spotting. Open to all ages and all levels, the only requirement is that you drop things cheerfully.</p>",
  },
  {
    name: "Repair Café: Bring Your Broken Things",
    track: "Workshop",
    categories: ["electronics", "handicraft"],
    tags: ["repair", "right to repair", "fixing"],
    // format: "practice",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Bike workshop courtyard, extension cords, tool wall, soldering irons",
    description:
      "<p>Lamps, radios, trousers, toasters: bring what broke and we open it up together. Fixers of all levels welcome, the point is learning to fix, not getting free repairs.</p>",
  },
  {
    name: "Fermentation: Kimchi and Friends",
    track: "Workshop",
    categories: ["cooking", "biology"],
    tags: ["fermentation", "kimchi", "preserving"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Community kitchen, cabbage and salt, jars, cool shelf space",
    description:
      "<p>Chop, salt, pack, wait: we make a big batch of kimchi for the kitchen and two jars per person to take home. We also taste what last week's participants left fermenting.</p>",
  },
  {
    name: "Banner Making for Demonstrations",
    track: "Workshop",
    categories: ["fabric", "handicraft"],
    tags: ["banners", "paint", "activism"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Workshop tent, old bedsheets, textile paint, brushes",
    description:
      "<p>From lettering to seams to carrying poles: we paint banners for the silent parade and for your group back home. The paint is paid for by donations, the slogans are yours.</p>",
  },
  {
    name: "Clay and Cob: Build a Pizza Oven",
    track: "Workshop",
    categories: ["construction", "handicraft"],
    tags: ["cob", "clay", "building"],
    // format: "practice",
    language: "en, fr",
    duration: "half day",
    durationMin: 240,
    needs: "Meadow edge, clay, sand, straw, tarps, bare feet",
    description:
      "<p>We mix clay, sand and straw with our feet and raise the dome of a cob oven that will stay on the site. Half day of muddy, meditative work, no skills needed, rain boots optional.</p>",
  },
  {
    name: "Housing Struggles in Small Towns",
    track: "Talks",
    categories: ["humanities"],
    tags: ["housing", "tenants", "rural"],
    // format: "discussion",
    language: "fr, en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 1, chairs in a circle",
    description:
      "<p>Everyone talks about Berlin and Zurich, but rents explode in villages too. Residents and organizers from three small towns compare notes on tenant groups, vacant houses and what actually slowed displacement.</p>",
  },
  {
    name: "Degrowth and the Alps",
    track: "Talks",
    categories: ["humanities", "sciences"],
    tags: ["degrowth", "alps", "tourism"],
    // format: "talk",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting room 2, projector",
    description:
      "<p>A short input talk on degrowth economics, then discussion with people who live from alpine tourism. Can a valley shrink its economy without shrinking its population?</p>",
  },
  {
    name: "How Towns Run Things Differently",
    track: "Talks",
    categories: ["humanities"],
    tags: ["municipalism", "participation", "local politics"],
    // format: "talk",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 1, chairs in a circle",
    description:
      "<p>Some towns give their budget to the residents, some let neighbourhood assemblies decide about building projects. An introduction to participatory municipal politics with examples from four small towns, and an honest look at where it gets stuck.</p>",
  },
  {
    name: "How Cooperatives Work",
    track: "Talks",
    categories: ["humanities"],
    tags: ["cooperatives", "economy", "legal"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 2, flipchart",
    description:
      "<p>Members of a housing co-op, a workers' collective and a food co-op explain how their decision making, money and legal form actually work. Come with your project idea, leave with the first three steps.</p>",
  },
  {
    name: "Antiracist Organizing in Rural Areas",
    track: "Talks",
    categories: ["humanities"],
    tags: ["antiracism", "rural", "organizing"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Chai tent, cushions, closed door for safer space",
    description:
      "<p>People of color and allies from small-town antiracist groups talk about doing this work where everyone knows everyone. Strategies, mistakes and how to stay when leaving is easier.</p>",
  },
  {
    name: "History of the Watchmakers' Cooperatives",
    track: "Talks",
    categories: ["humanities"],
    tags: ["history", "watchmaking", "cooperatives"],
    // format: "talk",
    language: "fr, en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting room 2, projector for photos",
    description:
      "<p>A hundred years ago the watchmakers of this valley ran cooperatives, mutual aid funds and their own evening schools. A talk through their history, ending with the buildings you can still visit from the camp.</p>",
  },
  {
    name: "Free Software as Political Practice",
    track: "Talks",
    categories: ["computer", "humanities"],
    tags: ["free software", "ethics", "tools"],
    // format: "talk",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting room 2, projector",
    description:
      "<p>Beyond licenses: how a small collective switched all its tools to free software and what broke, what improved and who resisted. With a pragmatic migration checklist.</p>",
  },
  {
    name: "Climate Justice: From Protest to Court",
    track: "Talks",
    categories: ["humanities", "sciences"],
    tags: ["climate", "courts", "activism"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 1, chairs in a circle",
    description:
      "<p>Climate cases are winning courts across Europe. Two people involved in Swiss climate litigation explain the strategies, the years they take and where street protest still matters.</p>",
  },
  {
    name: "Care Work and Its Invisible Costs",
    track: "Talks",
    categories: ["humanities"],
    tags: ["care work", "feminism", "economy"],
    // format: "discussion",
    language: "en, de",
    duration: "90 min",
    durationMin: 90,
    needs: "Chai tent, cushions",
    description:
      "<p>Who cleaned the kitchen at last year's camp? A discussion on care work in movements and families: how it stays invisible, who does it and how we price it, share it or at least notice it.</p>",
  },
  {
    name: "Self-Organization in Schools",
    track: "Talks",
    categories: ["humanities"],
    tags: ["education", "schools", "democratic"],
    // format: "talk",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting room 2",
    description:
      "<p>A teacher from a democratic school shows what happens when students co-decide curricula and budgets. The talk covers the failures honestly, including the year without math.</p>",
  },
  {
    name: "Digital Rights After the Chat Control Debate",
    track: "Talks",
    categories: ["internet", "humanities"],
    tags: ["digital rights", "encryption", "policy"],
    // format: "talk",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting room 2, projector",
    description:
      "<p>Where do chat control, age verification and the scanner stand after years of EU debates, and what did civil society actually achieve? An update talk with room for dark questions.</p>",
  },
  {
    name: "Grassroots Economics: Time Banks and Mutual Aid",
    track: "Talks",
    categories: ["humanities"],
    tags: ["mutual aid", "time bank", "economy"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 1, flipchart",
    description:
      "<p>Time banks, tool libraries, food sharing: three mutual aid projects from the region present their books and their burnout stories. Discussion about what scales and what should not.</p>",
  },
  {
    name: "Queer Life Outside the Big Cities",
    track: "Talks",
    categories: ["humanities", "culture"],
    tags: ["queer", "rural", "community"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Chai tent, cushions, closed door for safer space",
    description:
      "<p>A round for queer people living in villages and small towns: finding each other, safety, and why some of us stay. The session ends with a list of regional groups and parties.</p>",
  },
  {
    name: "From Empty Building to Community Space",
    track: "Talks",
    categories: ["humanities"],
    tags: ["housing", "interim use", "history"],
    // format: "talk",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 1, note about legal details in description",
    description:
      "<p>People from three buildings that stood empty for years tell how they negotiated interim uses, renovations and leases with owners and the town administration. Names kept vague, lessons kept concrete.</p>",
  },
  {
    name: "Encrypt Everything: PGP and Signal",
    track: "Tech",
    categories: ["internet", "computer"],
    tags: ["encryption", "pgp", "signal"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Media lab, 12 machines plus own laptops, projector",
    description:
      "<p>We set up Signal properly, generate PGP keys and actually exchange encrypted mail within the session. Threat models first, tools second, dogma never.</p>",
  },
  {
    name: "Host Your Own Website for Free",
    track: "Tech",
    categories: ["internet", "computer"],
    tags: ["hosting", "web", "self-hosting"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab, own laptop recommended, one spare domain",
    description:
      "<p>From a static page to a small self-hosted site: DNS, certificates and a cheap or free server. Everyone leaves with a working website under their own name.</p>",
  },
  {
    name: "Linux for Beginners",
    track: "Tech",
    categories: ["computer", "operating"],
    tags: ["linux", "beginners", "terminal"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab, live USB sticks for everyone",
    description:
      "<p>We boot Linux from USB sticks without touching your installed system, then learn the terminal until it stops being scary. Bring a laptop and your fear of the command line.</p>",
  },
  {
    name: "Intro to Programming with Python",
    track: "Tech",
    categories: ["programming", "computer"],
    tags: ["python", "beginners", "coding"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab, machines with Python installed",
    description:
      "<p>Variables, loops and one small script that automates something annoying. Absolute beginners only, people who can already code are asked to help at the tables instead.</p>",
  },
  {
    name: "Mesh Networks in Practice",
    track: "Tech",
    categories: ["internet", "electronics"],
    tags: ["mesh", "networks", "community wifi"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab, 8 mesh routers, roof access if possible",
    description:
      "<p>We configure a real mesh network across three rooms of the caserne and discuss how community wifi projects work in cities and valleys. Hardware provided, curiosity required.</p>",
  },
  {
    name: "De-Google Your Life",
    track: "Tech",
    categories: ["internet"],
    tags: ["privacy", "migration", "self-hosting"],
    // format: "talk",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting room 2, projector",
    description:
      "<p>A guided tour off the big platforms: mail, calendar, photos, maps and documents with alternatives that do not cost your data. The talk ends with a realistic migration order instead of a guilt trip.</p>",
  },
  {
    name: "Fix Your Own Laptop",
    track: "Tech",
    categories: ["electronics", "computer"],
    tags: ["repair", "hardware", "laptops"],
    // format: "practice",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab, screwdriver sets, spare parts box, dust everywhere",
    description:
      "<p>We open laptops, clean fans, replace thermal paste, upgrade RAM and argue about glue. Bring your machine and the courage to remove ten screws at your own risk.</p>",
  },
  {
    name: "Open Data Mapping with OpenStreetMap",
    track: "Tech",
    categories: ["computer", "internet"],
    tags: ["osm", "maps", "open data"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Media lab, own smartphone helps, outdoor walk nearby",
    description:
      "<p>We map the conference site and the town into OpenStreetMap, learn the tagging basics and how kiosk maps and timetables read from it. The conference map is maintained this way.</p>",
  },
  {
    name: "Anonymity Online: Tor and VPNs",
    track: "Tech",
    categories: ["internet"],
    tags: ["tor", "anonymity", "vpn"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Media lab, projector",
    description:
      "<p>What Tor does, what a VPN does and what both do not do. We browse together through Tor, discuss exit nodes and leave with a clear picture of who can see what.</p>",
  },
  {
    name: "Digital Tools for Horizontal Groups",
    track: "Tech",
    categories: ["computer", "internet"],
    tags: ["tools", "collaboration", "platforms"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 2, flipchart",
    description:
      "<p>Polls, pads, decision tools, calendars: groups compare the tools they use and the ones that broke them. The goal is a shared shortlist for groups that want to replace chat chaos.</p>",
  },
  {
    name: "Vegan Cooking on a Budget",
    track: "Food",
    categories: ["cooking"],
    tags: ["vegan", "budget", "cooking"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Community kitchen, food shares from the food saving group",
    description:
      "<p>Dinner for sixty from rescued vegetables: we cook the evening meal together and write down what it cost per plate. Recipes end up in the kitchen zine.</p>",
  },
  {
    name: "Baking Bread in the Mobile Oven",
    track: "Food",
    categories: ["cooking"],
    tags: ["baking", "oven", "bread"],
    // format: "practice",
    language: "de, en",
    duration: "3 h",
    durationMin: 180,
    needs: "Mobile oven at the meadow, firewood, dough from the morning shift",
    description:
      "<p>The trailer oven heats up at noon and we bake the camp's bread and some pretzels. Learn firing, temperature reading without a thermometer and why the first loaf always burns.</p>",
  },
  {
    name: "Food Sharing and Rescue Cooking",
    track: "Food",
    categories: ["cooking", "misc"],
    tags: ["food sharing", "rescue", "waste"],
    // format: "discussion",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Chai tent, the food sharing shelf as an exhibit",
    description:
      "<p>The camp rescued two tons of food this month. Food savers explain pickup routines, hygiene debates and how to cook from surprise crates, and how to start a group in your town.</p>",
  },
  {
    name: "Coffee Roasting in a Popcorn Pot",
    track: "Food",
    categories: ["cooking"],
    tags: ["coffee", "roasting", "diy"],
    // format: "workshop",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Community kitchen, gas burner, popcorn pot, green beans",
    description:
      "<p>Green beans, an old pot, fifteen minutes: watch beans crack and roast your own coffee for the infopoint. We also talk about who grows it and what the pickers earn.</p>",
  },
  {
    name: "Garden Planning for Next Spring",
    track: "Food",
    categories: ["gardening"],
    tags: ["garden", "planning", "seeds"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent, seed exchange box, paper and pencils",
    description:
      "<p>Beds, rotation, companion planting: we draw garden plans for real projects brought by participants and fill envelopes from the seed exchange. Everyone leaves with a plan and seeds.</p>",
  },
  {
    name: "Cheese Making with Raw Milk",
    track: "Food",
    categories: ["cooking", "sciences"],
    tags: ["cheese", "milk", "fermentation"],
    // format: "workshop",
    language: "fr, en",
    duration: "3 h",
    durationMin: 180,
    needs: "Community kitchen, 20 liters raw milk from the village farm, cultures",
    description:
      "<p>A farmer from the valley brings milk, we bring rennet and patience. While the curd sets we talk about raw milk regulation, and at the end there is fresh cheese on bread.</p>",
  },
  {
    name: "Herbal Teas and Tinctures",
    track: "Food",
    categories: ["medicine", "gardening"],
    tags: ["herbs", "tea", "tinctures"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Chai tent, dried herbs from the garden, jars, alcohol base",
    description:
      "<p>We blend teas from the garden's drying rack and start two tinctures that will be ready after the conference. Basic knowledge of what helps, what does nothing and what is dangerous.</p>",
  },
  {
    name: "Zero Waste Kitchen Challenge",
    track: "Food",
    categories: ["cooking", "misc"],
    tags: ["zero waste", "kitchen", "challenge"],
    // format: "practice",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Community kitchen, the week's leftovers bin, scales",
    description:
      "<p>One shift, one rule: nothing edible lands in the compost. We weigh the bin before and after and invent dinner from the week's remains. The result is served, the numbers published.</p>",
  },
  {
    name: "Woodcarving: Spoon Carving",
    track: "Crafts",
    categories: ["metalwood", "handicraft"],
    tags: ["woodcarving", "spoons", "knives"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Workshop tent, carving knives, green wood, cut gloves",
    description:
      "<p>From a split log to a usable spoon with axe and knife strokes. Knives are sharp and beginners are many, so we start slowly and band-aids are near. Wood from the storm damage pile.</p>",
  },
  {
    name: "Upcycling Clothes",
    track: "Crafts",
    categories: ["fabric", "handicraft"],
    tags: ["upcycling", "sewing", "clothes"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Workshop tent, sewing machines, the free shop rail",
    description:
      "<p>Turn the free shop's rejects into your favourite piece: patching, darning, resizing and one honest talk about when mending beats buying. Machines and materials provided.</p>",
  },
  {
    name: "Bookbinding by Hand",
    track: "Crafts",
    categories: ["handicraft", "literature"],
    tags: ["bookbinding", "paper", "craft"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Library lounge, paper, thread, the binding cradle",
    description:
      "<p>We fold, sew and glue a small notebook with Japanese binding. Paper from misprint stock, covers from the zine archive's rejects. Two hours, one book, no machine.</p>",
  },
  {
    name: "Pottery Wheel Introduction",
    track: "Crafts",
    categories: ["handicraft"],
    tags: ["pottery", "clay", "wheel"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent corner, one pottery wheel, clay, aprons, water",
    description:
      "<p>Centering is the whole secret and it takes most people an hour. Six places at the wheel, the rest hand-build with slabs. Pieces dry in the sun and stay at the infopoint for pickup.</p>",
  },
  {
    name: "Build a Bee Hotel",
    track: "Crafts",
    categories: ["biology", "handicraft"],
    tags: ["bees", "insects", "building"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent, drills, hollow reeds, wood scraps",
    description:
      "<p>Wild bees need tunnels, not honey. We drill and bundle reed hotels for balconies and gardens and mount two of them on the conference site. Kids welcome with an adult.</p>",
  },
  {
    name: "Leatherwork Basics",
    track: "Crafts",
    categories: ["handicraft"],
    tags: ["leather", "stitching", "craft"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Workshop tent, leather scraps, awls, waxed thread",
    description:
      "<p>Saddle stitch, edge bevel, finished key fob: a compact introduction to hand-stitching leather. Scraps are from a saddler in town, so the material cost stays near zero.</p>",
  },
  {
    name: "Photography Walk: Portraits of the Camp",
    track: "Crafts",
    categories: ["photography", "culture"],
    tags: ["photography", "portraits", "camp"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting point at the infopoint, any camera or phone, consent culture",
    description:
      "<p>A walk through the camp photographing people and places, with consent as the first rule and light as the second. Best pictures join the conference photo wall with names removed on request.</p>",
  },
  {
    name: "Large Format Posters with Paper Stencils",
    track: "Crafts",
    categories: ["design", "handicraft"],
    tags: ["posters", "stencils", "design"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Workshop tent, big paper rolls, paint, the screenprinting frames",
    description:
      "<p>Design a poster, cut a multi-part paper stencil, pull prints the size of a door. The posters advertise the closing assembly and stay as decoration in the village hall.</p>",
  },
  {
    name: "Morning Yoga for All Levels",
    track: "Body",
    categories: ["sports"],
    tags: ["yoga", "morning", "gentle"],
    // format: "practice",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Conference meadow or caserne hall on rain, mats limited to ten",
    description:
      "<p>Gentle morning practice before the first slots, no prior experience and no spiritual sales pitch. Mats are limited, grass works too. Bring coffee afterwards to the chai tent.</p>",
  },
  {
    name: "Self-Defense Basics",
    track: "Body",
    categories: ["martialarts", "sports"],
    tags: ["self-defense", "empowerment", "beginners"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Village hall side room, mats, trainer pair",
    description:
      "<p>Posture, voice, distance and a handful of releases from common grips. An empowerment course for people without training background, no fitness requirement, tough situations discussed honestly.</p>",
  },
  {
    name: "Acrobatics and Partner Balancing",
    track: "Body",
    categories: ["sports"],
    tags: ["acrobatics", "partner", "trust"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Conference meadow, mats from the circus box, spotters",
    description:
      "<p>Flying, basing and spotting in pairs and threes, from shoulder sits to simple stands. We progress at the pace of the most nervous person in the group, which is the fun part.</p>",
  },
  {
    name: "Meditation for Impatient People",
    track: "Body",
    categories: ["spiritual"],
    tags: ["meditation", "secular", "short"],
    // format: "practice",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Quiet room, cushions, do-not-disturb sign",
    description:
      "<p>Three short sits with more instruction than silence, for people who tried meditating and quit. No chanting, no incense, and it ends on time so you can make your next session.</p>",
  },
  {
    name: "Running Group: 5k Around Town",
    track: "Body",
    categories: ["sports"],
    tags: ["running", "morning", "all paces"],
    // format: "practice",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meeting point at the infopoint, running shoes",
    description:
      "<p>An easy five kilometres through town and along the Vaune, slowest runner sets the pace, nobody gets dropped. A different route every morning, ending at the coffee pot.</p>",
  },
  {
    name: "First Aid for Demonstrations",
    track: "Body",
    categories: ["medicine"],
    tags: ["first aid", "demos", "street medic"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Village hall side room, training dummies, glove boxes",
    description:
      "<p>What to do about heat exhaustion, panic, wounds and fainting until professional help arrives. Taught by street medics with real experience, includes a section on calling for help and on what to do while waiting.</p>",
  },
  {
    name: "Breathwork and Cold Exposure",
    track: "Body",
    categories: ["spiritual", "medicine"],
    tags: ["breathwork", "cold", "experiment"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Quiet room, buckets and cold water from the kitchen, towels",
    description:
      "<p>Guided breathing rounds and a voluntary ice bucket experiment, with a sober explanation of what the body actually does and who should not participate. Note: the river stays off limits.</p>",
  },
  {
    name: "Slackline Workshop",
    track: "Body",
    categories: ["sports"],
    tags: ["slackline", "balance", "outdoor"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Conference meadow, two trees, slackline set from the circus box",
    description:
      "<p>Between the two beech trees on the meadow: slackline from first wobbly steps to short walks. Shoes off, spotters everywhere, falls onto grass counted as training.</p>",
  },
  {
    name: "Kids Circus Workshop",
    track: "Kids",
    categories: ["sports", "misc"],
    tags: ["circus", "kids", "play"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Kids tent, circus box, mats, parents welcome",
    description:
      "<p>Diabolo, scarves, plate spinning and a short show for the parents at the end. For ages five to eleven, younger kids with a parent, older ones become helpers.</p>",
  },
  {
    name: "Building Fairy Houses in the Forest",
    track: "Kids",
    categories: ["biology", "handicraft"],
    tags: ["forest", "kids", "crafts"],
    // format: "practice",
    language: "en, de",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting point at the campfire clearing, no tools, imagination",
    description:
      "<p>We walk to the forest edge and build tiny houses from sticks, bark and moss for the fairies and beetles. Nothing is taken from living trees, photos taken, houses left for the inhabitants.</p>",
  },
  {
    name: "Kids Baking Afternoon",
    track: "Kids",
    categories: ["cooking"],
    tags: ["baking", "kids", "kitchen"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Community kitchen side counter, aprons, oven slot at 14:00",
    description:
      "<p>Small hands knead bread rolls and cinnamon snails while the kitchen cooks lunch next door. The results go to the kids tent for the afternoon break, bakers eat first.</p>",
  },
  {
    name: "Shadow Puppet Theatre",
    track: "Kids",
    categories: ["culture", "handicraft"],
    tags: ["puppets", "theatre", "kids"],
    // format: "workshop",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Kids tent, the shadow screen, lamps, cardboard, sticks",
    description:
      "<p>We cut shadow puppets, invent a short play about a campfire dragon and perform it for whoever shows up at dinner. Ages six and up, adults must take a role too.</p>",
  },
  {
    name: "Water Games for Hot Days",
    track: "Kids",
    categories: ["sports"],
    tags: ["water", "games", "summer"],
    // format: "practice",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Conference meadow, water cans, sponges, spare clothes warning",
    description:
      "<p>Sponge battles, bucket relays and one guaranteed soaked facilitator. Only runs when the sun does, announced on the infopoint board by eleven in the morning.</p>",
  },
  {
    name: "Kids Concert: Instruments from Junk",
    track: "Kids",
    categories: ["music", "handicraft"],
    tags: ["music", "upcycling", "kids"],
    // format: "performance",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Kids tent then meadow stage, junk instruments from the music container",
    description:
      "<p>We build shakers and drums from cans and bottles, learn one song and play it on the meadow stage before the evening concert. Earplugs for the front rows are provided.</p>",
  },
  {
    name: "Documentary: Water Wars",
    track: "Cinema",
    categories: ["film", "sciences"],
    tags: ["documentary", "water", "environment"],
    // format: "screening",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Old cinema, projector, discussion round after",
    description:
      "<p>A documentary on water privatization conflicts on three continents, followed by a discussion with someone who fought a well company in her valley. Subtitles in French and English.</p>",
  },
  {
    name: "Film Night: Shorts from the Region",
    track: "Cinema",
    categories: ["film", "culture"],
    tags: ["shorts", "local", "cinema"],
    // format: "screening",
    language: "fr, de, en",
    duration: "90 min",
    durationMin: 90,
    needs: "Old cinema, projector",
    description:
      "<p>Six short films from filmmakers of the region, from stop-motion to documentary. Two directors are present and take questions, the bar next door stays open for after.</p>",
  },
  {
    name: "Surveillance Cinema and Discussion",
    track: "Cinema",
    categories: ["film", "internet"],
    tags: ["surveillance", "dystopia", "film"],
    // format: "screening",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Old cinema, projector, darkened room",
    description:
      "<p>A surveillance dystopia on screen, then a reality check with people who document surveillance technology in their cities. The gap between the film and today is smaller than you hope.</p>",
  },
  {
    name: "Animation Workshop and Screening",
    track: "Cinema",
    categories: ["film", "design"],
    tags: ["animation", "stop motion", "hands-on"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Media lab, stop-motion software, paper and clay, projector",
    description:
      "<p>We animate a twenty-second film with clay and paper, one frame at a time, and screen all results in the cinema in the evening. No drawing skills needed, patience recommended.</p>",
  },
  {
    name: "Classics: Films from the Silent Era",
    track: "Cinema",
    categories: ["film", "humanities"],
    tags: ["history", "silent film", "classics"],
    // format: "screening",
    language: "fr, en",
    duration: "3 h",
    durationMin: 180,
    needs: "Old cinema, projector, discussion round after",
    description:
      "<p>A beautifully restored silent film about factory life and factory fights, introduced with ten minutes of context on the region's industrial past. Live piano if the pianist's train arrives, discussion in the bar afterwards.</p>",
  },
  {
    name: "Open Mic Night",
    track: "Stage",
    categories: ["music", "culture"],
    tags: ["open mic", "evening", "stage"],
    // format: "performance",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Meadow stage, PA, sign-up sheet at the infopoint",
    description:
      "<p>Three songs or five minutes each: songs, poems, readings, one legendary juggling act. Sign up at the infopoint until noon, first come first served, the crowd is friendly.</p>",
  },
  {
    name: "Street Theatre Workshop and Show",
    track: "Stage",
    categories: ["culture"],
    tags: ["theatre", "street", "performance"],
    // format: "workshop",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Station square, costumes from the costume box, no stage",
    description:
      "<p>Afternoon workshop on image theatre and invisible tricks, evening intervention on the station square with everything we built. Passers-by become the audience whether they planned it or not.</p>",
  },
  {
    name: "Folk Music Session: Bring Instruments",
    track: "Stage",
    categories: ["music"],
    tags: ["folk", "session", "jam"],
    // format: "practice",
    language: "en",
    duration: "3 h",
    durationMin: 180,
    needs: "Music container or chai tent on rain, instruments, ear defenders for neighbours",
    description:
      "<p>An open folk session around the fire: tunes circulate by ear, slow versions on request. All instruments, all levels, listeners as welcome as players.</p>",
  },
  {
    name: "Puppet Show for All Ages",
    track: "Stage",
    categories: ["culture", "misc"],
    tags: ["puppets", "family", "show"],
    // format: "performance",
    language: "en",
    duration: "45 min",
    durationMin: 45,
    needs: "Meadow stage or kids tent, the travelling puppet booth",
    description:
      "<p>A travelling puppeteer plays a forty-five minute piece about a village that refuses a highway, sharp enough for adults, funny enough for kids. Daytime show so the smallest can come.</p>",
  },
  {
    name: "Choir for the Timid",
    track: "Stage",
    categories: ["music"],
    tags: ["choir", "singing", "beginners"],
    // format: "practice",
    language: "en",
    duration: "90 min",
    durationMin: 90,
    needs: "Meeting room 1, nobody records, door closed",
    description:
      "<p>We learn two songs in simple harmony and sing them at the closing assembly. Reading music neither required nor useful, people who claim they cannot sing are the target audience.</p>",
  },
];

const users = [
  "Rowan",
  "Wren",
  "Marigold",
  "Bramble",
  "Otter",
  "Fern",
  "Hazel",
  "Moss",
  "Pip",
  "Juniper",
  "Cinder",
  "Fable",
  "Quill",
  "Sable",
  "Tarn",
  "Vesper",
  "Yarrow",
  "Briar",
  "Thistle",
  "Alder",
  "Luna",
  "Reed",
  "Iris",
  "Sorrel",
  "Basil",
  "Maple",
  "Cedar",
  "Olive",
  "Dune",
  "Wisp",
];

/** User names used across the generated groups and events. */
export const conferenceUsers = users;

/** Local slot times of the conference week (Europe/Zurich, expressed as UTC). */
export const sessionSlots: string[] = [
  "09:00",
  "10:45",
  "13:00",
  "14:45",
  "16:30",
  "19:00",
  "20:45",
];

function confId(prefix: string, name: string) {
  return crypto.createHash("md5").update(`${prefix}-${name}`).digest("hex").substring(0, 17);
}

function isoDate(ms: number) {
  return new Date(ms).toISOString().replace("Z", "+0000");
}

export interface GeneratedSession {
  _id: string;
  groupId: string;
  name: string;
  track: string;
  categories: string[];
  description: string;
  durationMin: number;
  createdBy: string;
  startMs: number;
  day: number;
  slot: number;
  venueIdx: number;
  canceled: boolean;
  maxParticipants: number;
}

const sessionsAnchor = Date.UTC(2025, 6, 14, 9, 0, 0, 0);

function buildGroups(): FixtureConferenceGroup[] {
  const prng = createSeededRNG("conferenceSessions");

  return topics.map((topic, i) => {
    const createdBy = users[(i * 7 + 3) % users.length];
    const memberCount = 3 + (Math.floor(prng() * 4) % 4);
    const members: FixtureConferenceGroup["members"] = [
      { user: createdBy, roles: ["team", "facilitator"] },
    ];

    for (let j = 1; j < memberCount; j += 1) {
      const user = users[(i * 7 + j * 11 + 3) % users.length];
      if (members.some((m) => m.user === user)) continue;

      let roles = ["participant"];
      if (j === 1) roles = ["team", "documenter"];
      else if (j === 2 && (topic.track === "Tech" || i % 6 === 0)) roles = ["team", "tech"];

      members.push({
        user,
        roles,
        ...(j % 3 === 0 ? { comment: "Joined through the propose frame, happy to help." } : {}),
      });
    }

    const roles = ["participant", "facilitator", "host", "documenter", "tech"];

    const baseTime = Date.UTC(2025, 5, 8, 9, 0, 0, 0) + i * 26 * 60 * 60 * 1000;

    const history: FixtureConferenceGroup["history"] = [
      { dateTime: { $date: isoDate(baseTime) }, type: "updated", data: { updatedBy: createdBy } },
    ];
    for (const [k, member] of members.slice(1).entries()) {
      history.push({
        dateTime: { $date: isoDate(baseTime + (3 + k) * 24 * 60 * 60 * 1000) },
        type: "userSubscribed",
        data: { user: member.user, role: member.roles[0] },
      });
    }

    const customFields: FixtureConferenceGroup["customFields"] = [
      // { name: "format", displayText: { en: "Format" }, value: topic.format, visibleFor: "all" },
      {
        name: "language",
        displayText: { en: "Language" },
        value: topic.language,
        visibleFor: "all",
      },
      {
        name: "duration",
        displayText: { en: "Approximate duration" },
        value: topic.duration,
        visibleFor: "all",
      },
      {
        name: "needs",
        displayText: { en: "What is needed?" },
        value: topic.needs,
        visibleFor: "all",
      },
    ];

    return {
      _id: confId("conference-group", topic.name),
      name: topic.name,
      categories: topic.categories,
      tags: topic.tags,
      organizations: [soc25, topic.track],
      createdby: createdBy,
      description: topic.description,
      roles,
      members,
      region,
      singleEvent: true,
      customFields,
      history,
    } satisfies FixtureConferenceGroup;
  });
}

function buildSessions(): GeneratedSession[] {
  return topics.map((topic, i) => {
    const day = i % 7;
    const slot = Math.floor(i / 7) % 7;
    const venueIdx = (slot * 2 + Math.floor(i / 49)) % 14;
    const [hours, minutes] = sessionSlots[slot].split(":").map(Number);
    const startMs =
      sessionsAnchor + day * 24 * 60 * 60 * 1000 + hours * 60 * 60 * 1000 + minutes * 60 * 1000;

    return {
      _id: confId("conference-event", topic.name),
      groupId: confId("conference-group", topic.name),
      name: topic.name,
      track: topic.track,
      categories: topic.categories,
      description: topic.description,
      durationMin: topic.durationMin,
      createdBy: users[(i * 7 + 3) % users.length],
      startMs,
      day,
      slot,
      venueIdx,
      canceled: i === 9 || i === 57,
      maxParticipants: i % 3 === 0 ? 0 : [12, 16, 20, 24, 30][i % 5],
    } satisfies GeneratedSession;
  });
}

/* Lazily built by the server-side fixture create() functions: this module is
 * also part of the client bundle (through the admin test data page), where
 * node:crypto is only a stub and the RNG must not run at module load. */
export { buildGroups, buildSessions };
