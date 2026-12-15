import { Template } from "./Template";

/**
 * Organizations represent institutions, virtual or real institutes, departments or bodies
 */
export const organizations: Template[] = [
  {
    name: "Dynamo",
    short: "Dyn",
    claim: "Jugendkulturhaus",
    description: "Städtisches Jugendkulturhaus, Wasserwekstrasse 21",
  },
  {
    name: "denk:mal Autonome Schule Bern",
    short: "Denki",
    claim: "",
    description:
      'Denk:mal Bern, Lorraine <br> <a href="http://www.denk-mal.info/">denk-mal.info</a>',
    members: ["sb", "Linda"],
  },
  {
    name: "CornerCollege",
    short: "CC",
    claim: "",
    description:
      "Das Corner College ist ein offener Raum für unregelmässig stattfindende, quasi-akademische Aktivitäten wie Workshops, Vorträge, Lesungen, Filmvorführungen und kulinarische Versuche.",
    members: ["Stefan", "Roger"],
  },
  {
    name: "Dock18",
    short: "Dock",
    claim: "Raum für Medienkulturen der Welt",
    description:
      "Das Dock18 ist abwechselnd und von Zeit zu Zeit simultan unabhängiger Kunstraum, TV Studio, Medienlabor, Meeting Point, Bar, Club, Tanzboden und interaktiver Nährboden für verschiedene Medienkulturen der Welt.",
  },
  {
    name: "Autonome Schule Zürich",
    short: "ASZ",
    claim: "Bildung für alle",
    description:
      "Die Autonome Schule Zürich ist ein selbstverwaltetes Bildungsprojekt in Zürich. Es werden zahlreiche Kurse kostenlos angeboten, wobei stets die Möglichkeit besteht sich an Kursen bzw. am Schulprojekt zu beteiligen. Essentiell sind dabei die Deutschkurse, welche besonders für MigrantInnen und Sans-Papiers einen hürdenfreien und emanzipatorischen Zugang zur Sprache ermöglichen.",
    members: ["greg"],
  },
  {
    name: "Schweizerische Gesellschaft für Mechatronische Kunst",
    short: "SGMK",
    claim: "",
    description:
      "Die SGMK fördert das Schaffen im Bereich der Elektrotechnik, Mechanik und Informatik, sowie artverwandter Gebiete. Dieses wird als künstlerischer Ausdruck des menschlichen Geistes, der nicht primär durch seine Zweckmässigkeit, sondern der Gesamtheit des Besonderen geprägt ist verstanden. Dabei stehen Arbeit und Forschung, Veranstaltung und Weiterbildung, Austausch und Vernetzung sowie Hebung und Wahrung der Qualität in der Mechatronischen Kunst im Zentrum.",
    members: ["greg", "ABCD"],
  },
  {
    name: "Chaos Computer Club Zürich",
    short: "CCC-ZH",
    claim: "",
    description:
      "Der Chaos Computer Club Zürich (CCCZH) ist ein Verein, bei dem der Spass am Gerät grossgeschrieben wird, ohne aber den gesellschaftlichen Blick zu verlieren. <br> Es geht uns darum Intransparenz und limitierende Faktoren von Computergeräten aufzuheben; auch möchten wir die Kontrolle über diese Geräte haben, weil sie in einer computerisierten Gesellschaft Fehlentwicklungen hervorrufen mögen und weil wir selbst bestimmen möchten, welche unserer Daten verfügbar sind und auch auf welche wir frei zugreifen möchten.<p>Wir arbeiten technisch und politisch, um unsere Forderungen durchzusetzen.</p><p>Hacker, Technikbegeisterte, Menschen mit gesellschaftlichem Blick - alle heissen wir willkommen. Wir verstehen uns nicht als eine elitäre Gruppierung und arbeiten deshalb offen mit allen Interessierten zusammmen. </p>",
    dashboard: [
      { entity: "group", title: "dashboard.recentActivities.title", query: "" },
      {
        entity: "event",
        title: "dashboard.upcomingEvents.title",
        query: "after=now&sort=start&canceled=0",
      },
      {
        entity: "group",
        title: "dashboard.lookingForMentors.title",
        query: "needsRole=mentor&state=proposal,resting",
      },
      { entity: "propose" },
    ],
    customGroupFields: [
      {
        name: "speaker",
        displayText: { en: "Speaker", de: "Sprecher:in" },
        editText: { en: "Speaker", de: "Sprecher:in" },
        editPlaceholder: { en: "Sophia Sand", de: "Maria Muster" },
        visibleFor: "all",
      },
      {
        type: "boolean",
        name: "recording",
        displayText: { en: "Recording", de: "Aufzeichung" },
        editText: { en: "Recording", de: "Aufzeichung" },
        editDescription: {
          en: "Allow to get recorded",
          de: "Darf aufgezeichnet werden",
        },
        visibleFor: "all",
      },
      {
        type: "option",
        name: "lang",
        displayText: { en: "Language", de: "Sprache" },
        editText: { en: "Language", de: "Sprache" },
        options: {
          "": { en: "(not specified)", de: "(keine Angabe)" },
          en: { en: "English", de: "Englisch" },
          de: { en: "German", de: "Deutsch" },
          "en, de": { en: "English, German", de: "Englisch, Deutsch" },
          "de, en": { en: "German, English", de: "Deutsch, Englisch" },
        },
        visibleFor: "all",
      },
    ],
  },
  {
    name: "MAXIM Theater",
    short: "Maxim",
    claim: "",
    description:
      "Das MAXIM Theater im Langstrassenquartier in Zürich ist das interkulturell engagierte Theater der Stadt.<br> Im MAXIM Theater spielen Laien und ausgebildete KünstlerInnen aus allen Teilen der Welt. In einem gemeinsamen künstlerischen Prozess geben sie den unterschiedlichsten Erfahrungen von MigrantInnen eine Stimme.",
  },
  {
    name: "Nachhaltigkeitswoche",
    short: "NHW",
    claim: "",
    description:
      "Über 60 Studierende von fünf Zürcher Hochschulen stecken ehrenamtlich ihr Herzblut in die Organisation dieses Grossprojekts. Wir sind stolz einen Beitrag zu einer zukunftsfähigen Gesellschaft zu leisten.",
    members: ["Vera", "Nicolle"],
  },
  {
    name: "Do It Yourself Züri",
    short: "DIY-ZH",
    claim: "",
    description: "We facilitate Do-It-Yourself-initiatives in the area of Zurich",
    members: ["Melinda"],
  },
  {
    name: "Wohlfühlgruppe-ZH",
    short: "WFG-ZH",
    claim: "Alles was gut tut.",
    description:
      "Wir unterstützen Initiativen von einzelpersonen zur Verbesserung des geistigen und körperlichen Wohlergehens.",
    members: ["Regula", "Tiffany", "Vlada"],
  },
  {
    name: "Geographisch-Ethnographische Gesellschaft Zürich",
    short: "GeoUZH",
    claim: "",
    description:
      ' <p>Anliegen und Zielsetzungen: <ul> <li> Förderung von geographischem und ethnographischem Wissen <li> Erhaltung der Umwelt und der Qualität unserer Lebensräume Nachhaltige Nutzung unserer Ressourcen <li> Verständnis für fremde Kulturen und globale Zusammenhänge </ul> </p> <p> Die Geographisch-Ethnographische Gesellschaft Zürich (GEGZ) kann auf eine rund hundertjährige Geschichte zurückblicken. Sie entstand 1899 durch den Zusammenschluss der Ethnographischen Gesellschaft (gegründet 1888) und der Geographischen Gesellschaft (gegründet 1897). Durch die Förderung der Völkerkundlichen Sammlung (die später an die Universität übergeben wurde und im heutigen Völkerkundemuseum weiterlebt), die Organisation von vielbeachteten Vorträgen, die Publikation von Aufsätzen und die Durchführung von Exkursionen hat sie sich einen Namen gemacht, der weit über Zürich hinaus reicht.<br /><br /> Die GEGZ setzt sich für die Förderung und Verbreitung von geographischem und ethnographischem Wissen ein. Die Geographie beschäftigt sich heute mit verschiedenen gesellschaftlich relevanten Themen, wie Umweltschutz, nachhaltiger Umgang mit natürlichen und gesellschaftlichen Ressourcen, Klimawandel, Raumplanung, Probleme der Entwicklungsländer bis zu Aspekten der Globalisierung von Wirtschaft und Kultur. Geographisches Wissen und darauf aufbauendes Handeln ist für die Lösung globaler Herausforderungen und somit für die Zukunft unserer Gesellschaft von wachsender Bedeutung. <br /><br />Die GEGZ sieht sich als Bindeglied zwischen Hochschule und Öffentlichkeit. Ihr Hauptanliegen ist es, durch Fachvorträge und Exkursionen wissenschaftliche Forschungsergebnisse in verständlicher Form an einen breiten Personenkreis weiterzugeben. Eine weitere Aufgabe ist die Förderung der geographischen und ethnographischen Wissenschaften an unseren Hochschulen.<br /><br />Die Gesellschaft zählt zur Zeit über 450 Einzel- und Kollektivmitglieder. Ein grosser Teil der Mitglieder sind Geographen und Geographinnen, viele Mitglieder sind im Lehramt aller Stufen tätig, andere arbeiten in der öffentlichen Verwaltung, der Privatwirtschaft oder studieren.<br /><br />Die GEGZ ist Mitherausgeberin der Geographica Helvetica (GH). Diese schweizerische Fachzeitschrift für Geographie bietet den Lesern und Leserinnen einen fundierten Einblick in das breite Spektrum der geographischen Forschung. Diese Zeitschrift, die vierteljährlich erscheint, erhalten unsere Mitglieder kostenlos.<br /><br />Das <a href="http://www.geo.uzh.ch/microsite/gegz/neu/vortraege/programm.html">Vortragsprogramm</a>, das jeweils auf einen thematischen Schwerpunkt gerichtet ist, beginnt jeweils im Oktober und schliesst mit einem Referat anlässlich der Hauptversammlung im Februar. Die Vorträge finden jeweils am Mittwochabend um 18.15 Uhr im Hauptgebäude der ETH statt. Zusätzlich werden die Mitglieder der GEGZ zum «Zürcher Geographischen Kolloquium», einer wissenschaftlichen Vortragsserie der Geographischen Institute der Universität und der ETH Zürich, eingeladen.<br /><br /> Die Gesellschaft organisiert für ihre Mitglieder Führungen und Besichtigungen sowie – vorwiegend im Sommerhalbjahr – ein- und mehrtägige Exkursionen im In- und Ausland.</p>',
    members: ["Norman Backhaus"],
  },
  {
    name: "Off-Spaces Schweiz",
    short: "OFFs",
    claim: "",
    description: "Zusammenschluss von LesComplices, CornerCollege, etc.",
    members: ["Simona", "Marlene"],
  },
  {
    name: "CSA - regionale Vertragslandwirtschaft",
    short: "CSA",
    claim: "think global act local",
    description: "test test",
    members: ["greg"],
  },
  {
    name: "Outdoor/Survival Group",
    short: "Outdoor",
    claim: "",
    description: "",
    members: ["lu"],
  },
  {
    name: "Myzelia Openki",
    short: "Myzelia",
    claim: "selbstorganisation in der Bildung",
    description: "",
    members: ["sbalmer", "Urban", "lu40"],
  },
  {
    name: "Openki",
    short: "Openki",
    claim: "the platform for self-organized learning",
    description:
      '<p>Openki is an open education platform where groups can be proposed, discussed, developed, organized, and published. The focus is on promoting self-organization, bringing people and initiatives together, and ensuring a barrier-free exchange of experience and knowledge. The groups are accessible to all, regardless of their financial situation. The organization behind Openki is non-profit and <a href="https://gitlab.com/Openki/Openki">the software is open source on GitLab</a>.</p><p>Find out more about <a href="https://about.openki.net/" target="_blank">Openki and its philosophy</a>.</p>',
    members: ["Kopf"],
    logoUrl: "organizations/logos/c92ac7c14b4148c788cbc7bf.png",
  },
  {
    name: "Studiengang Kommunikationsguerilla",
    short: "SKG",
    claim: "nein, ja, nein, nein, ja.",
    description:
      "Das Ziel der KommunikationsGuerilla ist das Ziel. Die Kommunikationsguerilla ist das Mittel. Der Zweck ist die Befreiung. Das Mittel zur Befreiung ist der Mensch. Der Mensch, der in der fremdverschuldeten Unmündigkeit liegt.",
    members: ["1u", "Normalo"],
  },
  {
    name: "Lern Dich Frei",
    short: "LDF",
    claim: "In 365 Tagen zu einem nachhaltigeren Leben",
    description:
      '<p>Das Projekt “Lern Dich Frei!” ist als Initiative von Student/innen der Universität Zürich entstanden und bietet während gut eines Jahres Raum für ein breites Spektrum an Themen und öffentlichen Veranstaltungen rund um eine zukunftsfähige Welt.</p><p>Das Ziel des Projektes ist es, nicht nur Wissen zu vermitteln, sondern auch eine Plattform für Expert/innen zu bieten, Netzwerke zu bilden und anregende und umsetzbare Ideen für den Alltag zu liefern.</p><p>Während eines Jahreszyklus’ finden wöchentlich öffentliche Events zu unterschiedlichen Themen statt. Die Teilnahme ist in der Regel kostenlos. Die Agenda ist <a href="http://lerndichfrei.ch/Calender.html">hier</a> zu finden - nutze diese Gelegenheit und nimm an einer unserer Veranstaltungen teil!</p><p>Wichtig: es gibt noch viel Raum für weitere Events, und Deine Ideen sind äusserst willkommen. Mehr zu Möglichkeiten, dich einzubringen, erfährst du <a href="http://lerndichfrei.ch/MakeEvent.html">hier</a>.</p>',
    members: ["greg"],
  },
  {
    name: "Kurzfristig Sport",
    short: "K-S",
    claim: "Wie komm ich heute noch zu Bewegung",
    description:
      'Die Gruppe "Kurzfristig Sport" ist gedacht für Menschen mit wenig Verbindlichkeitsbedürfnis. Wer also nicht fix die eine Sportart zum selben Wochentag um die gleichen Zeit am selben Ort treiben will oder kann und sich aber gerne trotzdem mal austoben will oder muss, soll hier angesprochen sein, mitzumachen. <br> Heute abend gibts Volleyball, Pinpong und Stockkampf, dann mach ich vielleicht lieber Morgen mit beim offenen Fussball.',
    members: ["greg"],
  },
  {
    members: ["Spammer 澳大利亚门"],
    short: "澳大利亚门",
    name: "澳大利亚门金沙国*加QQ1279827483申请36--128元彩金你来找我发 请访问我们的",
    claim: "\n\t\t\t",
    description: "\n\t\t\t",
    logoUrl: "",
  },
  {
    name: "",
    short: "",
    claim: "",
    description: "",
    members: [""],
  },
];
