export interface FixtureGroup {
  /** Static id. Defaults to a hash of name and description when omitted. */
  _id?: string;
  name: string;
  categories?: string[];
  tags: string[];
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
  region?: string;
  singleEvent?: boolean;
  archived?: boolean;
  comment?: string;
  internal?: boolean;
}

export const groups = [
  {
    name: "Meditation & Yoga/Qi-Gong",
    categories: ["sports", "spiritual"],
    tags: ["Sport", "Gspürschmi", "TuetGuet"],
    organizations: ["WFG-ZH"],
    createdby: "FeeLing",
    description:
      "Es wäre toll, regelmässig an einem Morgen zusammen zu Meditieren und Yoga/Qi-Gong zu machen. Mir selber fehlt die Selbstdisziplin und für Yoga/Qi-Gong auch das Knowhow, darum wäre eine kleine Gruppe toll. Ein extra Raum wäre toll, geht aber eigentlich überall.",
    roles: ["team", "participant", "host"],
    members: [
      { user: "FeeLing", roles: ["team", "participant"] },
      { user: "Crosle", roles: ["participant"], comment: "Da währ ich sofort dabei" },
    ],
  },
  {
    name: "Aikido",
    categories: ["sports", "martialarts"],
    tags: ["Kampfsport", "Gschpürschmi"],
    organizations: ["WFG-ZH"],
    createdby: "Kampfhippie",
    description:
      '<p> Würde sehr gerne regelmässig Aikido trainieren. Wenn eine kleine Gruppe zustande käme, könnte ich sogar vielleicht einen Trainer und ein Dojo auftreiben. Finde Aikido eine der schönsten Kampfsportarten, weil sie versucht auf das Gegenüber einzugehen und den Konflikt zu lösen ohne den anderen Menschen zu zerstören.</p> <p><ul>  <li><a href="https://www.youtube.com/watch?v=qAc-gQIeAaI"> Video on Youtube</a>  <li><a href="http://en.wikipedia.org/wiki/Aikido"> Aikido on Wikipedia</a> </ul></p>',
    roles: ["team", "participant", "mentor", "host"],
    members: [
      {
        user: "Kampfhippie",
        roles: ["participant"],
        comment: "ich hab das vor ca.8 Jahren mal eine Weile gemacht, aber alles vergessen",
      },
      { user: "Seee", roles: ["participant"] },
      { user: "Chnöde", roles: ["participant"] },
    ],
    region: "Learning Region",
  },
  {
    name: "Planning",
    categories: [],
    tags: [],
    organizations: ["Openki"],
    teamOrganizations: ["Openki"],
    internal: true,
    createdby: "Kopf",
    description: "<p>Let’s meet up regularly and think about the future of Openki!</p>",
    roles: ["team", "participant"],
    members: [
      { user: "Kopf", roles: ["participant", "team"] },
      { user: "sbalmer", roles: ["participant", "team"] },
      { user: "Urban", roles: ["participant", "team"] },
      { user: "lu40", roles: ["participant", "team"] },
    ],
    region: "Learning Region",
  },
  {
    name: "Garten",
    categories: ["gardening", "biology"],
    tags: ["Garten", "Pflanzen"],
    organizations: ["WFG-ZH", "CSA"],
    createdby: "Greendampf",
    description:
      "Regelmässig zusammen gärtnern und miteinander Knowhow, Infrastruktur, Beziehungen, Samen, Pflanzen austauschen. Verschiedene schon existierende freie Gärten unterstützen, die Nahrungs- und Heilmittel produzieren. Hätte Zugang zu 2-3 Gärten, die noch Kapazität für motivierte Gärtner hätten.",
    roles: ["team", "participant", "host"],
    members: [
      { user: "Greendampf", roles: ["participant", "team", "host"] },
      { user: "Sandro", roles: ["participant", "team"] },
      { user: "Schufi", roles: ["participant"] },
      { user: "Kampfhippie", roles: ["participant"] },
      { user: "LeOnI", roles: ["participant"] },
      { user: "IvanZ", roles: ["participant"] },
      { user: "WAvegetarian", roles: ["participant"] },
    ],
  },
  {
    name: "Game Design mit Unity",
    categories: ["computer", "programming"],
    tags: ["Design", "Computer"],
    createdby: "Seee",
    organizations: ["CCC-ZH", "ASZ"],
    description:
      "Könnte gerne eine ganzheitliche Einführung in die Konzeption, die Gestaltung und die technische Realisierung eines Games anbieten. Der Kurs würde einen Bogen spannen von der Ideenentwickling hin zum Spielmechanik-Entwerfen bis zur Realisierung eines spielbaren Games und eine einfache Einführung in folgende Disziplinen beinhalten: <ul> <li> Spieltheorie <li> Spielidee <li> Spielmechanik <li> Storytelling <li> Concept Art <li> Charakterentwicklung <li> Zeichnen und Bildbearbeitung mit Photoshop <li> Usability <li> Prototyping und Gamedesign mit Unity Gameengine <li> Leveldesign <li> 3D-Modelling und -Animation mit Blender <li> Programmieren mit JavaScript und C-Sharp <li> Sound-Design mit Audacity <li> Polishing </ul>",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Seee", roles: ["team", "mentor"] }],
  },
  {
    name: "unkommerzielle Commons-based peer production",
    categories: ["handicraft", "gardening"],
    tags: ["Theorie", "Projekt"],
    organizations: ["CSA", "DIY-ZH"],
    createdby: "Greendampf",
    description:
      '"commons sind gemeinschaftlich getragene formelle oder informelle Governance-Systeme rund um kollektiv zu nutzende Ressourcen"<a href="http://commonsblog.wordpress.com/was-sind-commons/"> Was sind Commons?</a> <br> Fände es interessant, das Thema der unkommerziellen <i>Commons-based peer production</i> zu besprechen und es am besten auch gerade mit einem praktischen Projekt (zB. Gemüsegarten) versuchen in einem etwas grösseren Rahmen umzusetzen. (Das wäre aber eine längerfristige, grössere und verpflichtendere Angelegenheit.)',
    roles: ["team", "participant"],
    members: [{ user: "Greendampf", roles: ["participant"] }],
  },
  {
    name: "Web Design mit HTML und Phyton/PHP",
    categories: ["computer", "internet", "operating"],
    tags: ["Design", "Computer"],
    createdby: "Seee",
    organizations: ["CCC-ZH", "ASZ"],
    description:
      "Könnte gerne eine ganzheitliche Einführung in die Konzeption, die Gestaltung und die technische Realisierung einer einfachen Webseite anbieten. <ul> <li> Konzeption / Idee  <li> Usability  <li> Gestaltung mit Photoshop  <li> Clientseitige Programmierung mit HTML, CSS und JavaScript  <li> Serverseitige Programmierung mit PHP / Phyton  <li> Datenbank mit mySQL </ul>",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Seee", roles: ["team", "mentor"] },
      { user: "Greendampf", roles: ["participant"] },
      { user: "Sandro", roles: ["participant"] },
      { user: "IvanZ", roles: ["participant"] },
      { user: "greg", roles: ["host"] },
    ],
    archived: true,
  },
  {
    name: "Elektronik",
    categories: ["handicraft", "electronics"],
    tags: ["Elektronik"],
    createdby: "greg",
    organizations: ["SGMK"],
    description:
      " hoi tsäme! <br>Ich würd mal gerne die Grundlagen von elektronik lernen… <br> so n bisschen strom basteln kann ich (halt lampen und dimmer und so) und mir hats auch schon ein paar mal eins geputzt ;) <br> einen konkreten anlass gibts nicht, bin diesbezüglich detailthematisch offen…  hab zugang zu versch. räumen, wo genau müsst ich abklären wenn das ganze konkreter ist. <br> <br> nehm mir auch gerne zeit mitzuorganisiern, so ab jetzt bis ende sommer irgendwann (dann bin ich dann mal n bisschen weg).  <br>hat wer bock? <br> c u",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "greg", roles: ["host", "team"] },
      { user: "LeOnI", roles: ["participant", "team"] },
      { user: "IvanZ", roles: ["participant", "team"] },
      { user: "Barbie92", roles: ["participant"] },
      { user: "Lalo", roles: ["participant"] },
    ],
  },
  {
    name: "Ubuntu auf Mac (dual-Boot)",
    categories: ["computer", "operating"],
    tags: [],
    organizations: ["CCC-ZH"],
    createdby: "greg",
    description:
      "Ich will ubuntu auf meinem mac ohne auf os zu verzichten. habs probiert abr s hat nicht geklappt und die technik-kacke interessiert mich nicht soooooo derart unglaublich. <br> <b> gibts wer, der mir und andern mit dem selben problem frontalunterrichtsmässig hilft? </b> so im allgemeinen welt-rettungsplan? ich rett die welt dafür n ander mal. von mir aus morgen abend, in meiner küche hats platz für 4 people (wenn sie cool sind, sonst für 5)." /*   --> Wieso gibts keine Komputer-Kategorie????? */,
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "greg", roles: ["participant", "team", "host"] },
      { user: "Mike_85", roles: ["participant"] },
      { user: "IvanZ", roles: ["participant"] },
    ],
  },
  {
    name: "Kleiderflick Nachmittag",
    categories: ["culture", "design", "handicraft", "fabric"],
    tags: ["DIY", "Kleider", "Handwerk"],
    organizations: ["DIY-ZH"],
    createdby: "Sandro",
    description:
      " Habe eine Kiste voll mit Kleider, an denen ich (bei den meisten schon seit längerem) etwas flicken müsste: Reisverschlüsse grosse Risse, Löcher und so. <br> Zusammen macht das irrgendwie mehr Spass und eine fachkundige Hilfe währe natürlich auch nicht schlecht, wenn man bedenkt das die Flicke auch ein bisschen halten sollen.",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Sandro", roles: ["team", "host"] }],
  },
  {
    name: "Walliserdütsch lernen",
    categories: ["humanities", "languages"],
    tags: ["Dialekt", "Wallis"],
    organizations: ["SKG"],
    createdby: "LeOnI",
    description:
      '<p> Unter fachkundiger Leitung die Walliser Sprche verstehen und auch sprechen lernen.      Ich würde voll gerne die eigene Melodie, die spezielle Betonung, die struben Endungen und Wendungen und natürlich die wichtigsten „spezialbegriffe“ vom Walliserdeutsch lernen. à la mbrüf …. di zwee schönschte schwarznaase nou! .. chüm Üeli. </p> <p> Hörspiele oder Filme währen natürlich gute Grundlage <ul> <li> <a href="http://youtu.be/p7WCJ-A2C58"> Schwarznasenschafe Baywatch</a> <li> <a href="http://youtu.be/IEVIi91FWq0"> Synked Ueli Murer </a> <li> <a href="http://youtu.be/CXNv9CpYFCw"> LC1 Werbung </a> </ul></p>',
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "LeOnI", roles: ["team"] },
      { user: "WAvegetarian", roles: ["participant", "team"] },
      { user: "Sandro", roles: ["host"] },
    ],
  },
  {
    name: "Bier brauen",
    tags: ["Bier"],
    categories: ["culture"],
    organizations: ["SKG", "DIY-ZH"],
    createdby: "Gähri",
    description:
      "Gutes Bier brauen isch ganz einfach! Ich zeig euch, wie ihr in der eigenen Badewanne feines Bier braut! Wir brauchen nur ein paar Zutaten, und schon gärt's von allein zu nem Hopfigen!! Ein super Hobby das nicht nur Abwechslung vom Einheitsbräu bietet, sondern auch noch gesund ist!",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Gähri", roles: ["team", "mentor"] },
      { user: "Lavenia Lastrapes", roles: ["participant"] },
      { user: "Greendampf", roles: ["participant"] },
      { user: "WAvegetarian", roles: ["participant"] },
      { user: "Lara", roles: ["participant"] },
      { user: "Du", roles: ["host"] },
    ],
  },
  {
    name: "Crypto Party",
    categories: ["computer", "internet"],
    tags: ["IT", "Computer", "Überwachung", "Privacy"],
    organizations: ["CCC-ZH"],
    createdby: "Mike_85",
    description:
      "<p> Ein paar Leute veranstalten am Freitag 28. Eine Crypto-Party. Da wird gelernt, ausprobiert und Bier getrunken. Onion-/DarkNet, Email verschlüsselung mit PGP, Browsereinstellungen für sichereres Surfen, VPN, Proxi... </p> <p>Es Sollte für alle etwas dabei sein, für den noob bis zum nerd. Die, die können und wollen, werden sich gegenseitig und Allen Themen vorstellen </p>",
    roles: ["team", "participant", "host"],
    members: [
      { user: "31337", roles: ["team"] },
      { user: "INYORBASE", roles: ["team"] },
      { user: "⧌", roles: ["team"] },
      { user: "c⃠", roles: ["team"] },
      { user: "!!!⃤", roles: ["host"] },
    ],
  },
  {
    name: "Open Lab",
    categories: ["handicraft", "electronics", "computer", "programming"],
    tags: ["DIY", "Elektronik", "Computer"],
    organizations: ["SGMK"],
    createdby: "Mike_85",
    description:
      ' Wöchentlich, jeden Dienstag Abend: DIY - Löten, Häcken, Basteln, Programmieren. Im Lab der SGMK Ohne Leitung, respektive unter eigener Leitung. Umkostenbeitrag Freiwilig / Materialgeld…<br><a href="http://www.mechatronicart.ch/mechartlab/openlab"OpenLab</a>',
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "bert", roles: ["participant"] },
      { user: "Felix", roles: ["host", "participant"] },
      { user: "INYORBASE", roles: ["participant"] },
      { user: "Barbie92", roles: ["participant"] },
      { user: "c⃠", roles: ["participant"] },
    ],
  },
  {
    name: "Deutschkurse",
    categories: ["humanities", "languages"],
    tags: ["Sprache"],
    organizations: ["ASZ"],
    createdby: "ASZ - Bildung für alle",
    description: "Doitsh yezd!",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Scotty Solorio", roles: ["participant"] },
      { user: "Edith Escudero", roles: ["participant"] },
      { user: "Willian Wiesner", roles: ["participant"] },
      { user: "Russel Rowsey", roles: ["participant"] },
      { user: "Krysta Kabel", roles: ["participant"] },
      { user: "Zane Zeringue", roles: ["participant"] },
      { user: "Buena Balling", roles: ["participant"] },
      { user: "Pablo Petti", roles: ["participant"] },
      { user: "Ed Epting", roles: ["participant"] },
      { user: "Mathilda Morita", roles: ["participant"] },
      { user: "Nevada Nicola", roles: ["participant"] },
      { user: "Dick Dominguez", roles: ["participant"] },
      { user: "Marylyn Metoyer", roles: ["participant"] },
      { user: "September Stubblefield", roles: ["participant"] },
      { user: "Chastity Capp", roles: ["participant"] },
      { user: "Mellisa Momon", roles: ["participant"] },
      { user: "Jack Jordon", roles: ["participant"] },
      { user: "Yolonda Yoshida", roles: ["participant"] },
      { user: "Raymundo Rowland", roles: ["participant"] },
      { user: "Beatrice Bernett", roles: ["participant"] },
      { user: "Lisa", roles: ["mentor"] },
      { user: "Robi", roles: ["mentor"], comment: "Ich war mal Turnlehrer" },
      { user: "KGut", roles: ["mentor"] },
      { user: "ASZ - Bildung für alle", roles: ["host"] },
    ],
  },
  {
    name: "Deutschkurs",
    categories: ["humanities", "languages"],
    tags: ["Deutsch", "Aussländer_in", "Immigrant_in"],
    organizations: ["ASZ"],
    createdby: "IvanZ",
    description: "Würdich gerne auch Deutsch lernen, findich super.",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "IvanZ", roles: ["team"] },
      { user: "Maryellen Moyers", roles: ["participant"] },
      { user: "Otto Oshields", roles: ["participant"] },
      { user: "Hui Hung", roles: ["participant"] },
      { user: "Wilhelmina Wolf", roles: ["participant"] },
      { user: "Lenora Lucca", roles: ["participant"] },
      { user: "Etha Eis", roles: ["participant"] },
      { user: "lorence Flavors", roles: ["participant"] },
      { user: "Kandace Kahn", roles: ["participant"] },
      { user: "Elaine Elswick", roles: ["participant"] },
      { user: "Dinorah Duwe", roles: ["participant"] },
      { user: "Levi Lind", roles: ["participant"] },
      { user: "Shelba Slinkard", roles: ["participant"] },
      { user: "Marina Maiden", roles: ["participant"] },
      { user: "Nickie Nordin", roles: ["participant"] },
      { user: "Valda Vento", roles: ["participant"] },
      { user: "Rosalinda Runyan", roles: ["participant"] },
      { user: "Latrisha Lamon", roles: ["participant"] },
      { user: "Eartha Ellenburg", roles: ["participant"] },
      { user: "Irena Ivers", roles: ["participant"] },
      { user: "Chassidy Cerna", roles: ["participant"] },
      { user: "Luis Lambrecht", roles: ["participant"] },
      { user: "Eugena Elling", roles: ["participant"] },
      { user: "Lavenia Lastrapes", roles: ["participant"] },
      { user: "Truman Tomson", roles: ["participant"] },
      { user: "Seth Stall", roles: ["participant"] },
      { user: "Regena Robey", roles: ["participant"] },
      { user: "Michel Mancil", roles: ["participant"] },
      { user: "Lorilee Leftwich", roles: ["participant"] },
      { user: "Jonah Jaeger", roles: ["participant"] },
      { user: "Jesica Jeanbart", roles: ["participant"] },
      { user: "KGut", roles: ["mentor"] },
      { user: "Felice Friedt", roles: ["mentor"] },
      { user: "Illa Iser", roles: ["mentor"] },
    ],
  },
  {
    name: "Deutsch",
    categories: ["humanities", "languages"],
    tags: ["Lernen", "Kurs", "Workshop", "Untericht", "Fremdsprache"],
    createdby: "Lucy",
    description: "",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "BenDe", roles: ["participant"] }],
  },
  {
    name: "German",
    categories: ["humanities", "languages"],
    tags: ["Langage", "Switzerland"],
    createdby: "IvanZ",
    description:
      "Who else would be interested in an independent workshop, with no mentor. Just lerning a language and all arround it",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Sandro", roles: ["host"] }],
  },
  {
    name: "Sprachaustausch",
    categories: ["humanities", "languages"],
    tags: ["Sprachen", "Austausch", "Treff"],
    createdby: "IvanZ",
    description:
      "**** Wöchentliches treffen und wild sprachen und verschiedenste Kultur austauschen <br> **** Weekly meeting and wiledly exchange language and different Culture  <br> **** Rencontre hebdomadaire et parlé sauvagement, et de remplacer diverses activités culturelles <br> **** una réunione par semana per excambiare la lingua et cultura <br> **** Haftalık buluşmada yabana söylemekle en değişik kültürlerin takası etmek <br> **** Se reúnem semanalmente e falou descontroladamente, e substituir vários cultural  ",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "IvanZ", roles: ["host", "participant"] },
      { user: "BenDe", roles: ["participant"] },
      { user: "Lucy", roles: ["participant"] },
      { user: "SeulSoul", roles: ["participant"] },
    ],
  },
  {
    name: "Jodeln",
    categories: ["culture", "music"],
    tags: ["Singen", "Jodeln"],
    organizations: ["SKG"],
    createdby: "Sandra",
    description:
      "Wer will auch Jodeln (lernen) ? <br> Nicht so spiessig wie beim Jodelverein. Wenn möglich unter profesioneller Leitung. <br> Vielleicht auch, wenn sich niemand finden lässt, in Gruppe ein paar Lieder einstudieren, vielleicht auch entfremden… villeicht auch aufführen :) ",
    roles: ["team", "participant", "mentor"],
    members: [
      { user: "Sandra", roles: ["participant"] },
      { user: "HertsPflaschter", roles: ["participant"] },
      {
        user: "greg",
        roles: ["participant", "team"],
        comment:
          "Mo ist auch dabei. Wir haben auch schon einen Namen: AJV - Und ein Alphorn habe ich auch. Das gibt uns schon die ersten Auftritte :D ...Jetzt müssen wir nurnoch üben",
      },
    ],
  },
  {
    name: "Erste-Hilfe",
    categories: ["sciences", "medicine"],
    organizations: ["DIY-ZH"],
    tags: ["Medizin", "Nothelfer"],
    createdby: "OliviaTheMan!!!Yeah <!-- Hack -->",
    description:
      "Ist etwas, was man eigentlich mindestens jährlich auffrischen müsste, nicht? <br> bei mir ist es schon ca 5 Jahre her und ich weiss entsprechend nicht mehr viel.",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "OliviaTheMan!!!Yeah <!-- Hack -->", roles: ["participant"] },
      { user: "HertsPflaschter", roles: ["participant"] },
      { user: "DGass", roles: ["host"] },
    ],
  },
  {
    name: "Meteor.js Workshop",
    categories: ["computer", "programming"],
    tags: ["Meteor.js", "Coden"],
    organizations: ["Myzelia"],
    createdby: "HackerOne",
    description: "Wer ist dabei?",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Mao", roles: ["participant"] },
      { user: "Tse", roles: ["participant"] },
      { user: "Tung", roles: ["participant"] },
      { user: "Flumsi", roles: ["host"] },
    ],
  },
  {
    name: "Mobiles Soundsystem bauen",
    categories: ["handicraft", "electronics", "culture", "music"],
    tags: ["1", "2"],
    organizations: ["SKG"],
    createdby: "OhBacchanal",
    description:
      "Mein Traum ist es, ein mobiles Soundsystem zu haben damit ich spontane soca Paraden und illegale outdoorpartys veranstalten kann. Es gibt doch sicher <br>a) Leute die auch ein mobiles Soundsystem haben wollen und <br>b) Leute die wissen wie man eines baut. <br>Wir sollten uns zusammentun uns bei meinem Vater in der Werkstatt unsere indivuellen Soundsysteme bauen." /* Mehr Lärm in der Schweiz!' */,
    roles: ["team", "participant", "host"],
    members: [
      { user: "MachelMontano", roles: ["mentor"] },
      { user: "Shaggy", roles: ["participant"] },
      { user: "Babaroots", roles: ["participant"] },
      { user: "Seee", roles: ["participant"] },
    ],
  },
  {
    name: "Internationaler Kochkurs",
    categories: ["culture", "cooking"],
    tags: ["fein", "gsund"],
    createdby: "Hotelmamma",
    description:
      "Grüezi Mitterand, Ich dune uu gern choche und chan au ganz gute choche, aber leider nume traditionelle schwiizerchuchi und die klassische Italienische Gricht. Wie wärs wemer eus eimal ide Wuche am Samstag morge treffet und immer duet öppert anderst es Gricht wo er/sie bsunders guet cha choche de andere biibringe. Indisch, Chinesisch, Nigerianisch, Vegan, was-au-immer, hauptsach fein! <br> Mir chöntet ide schuelchuchi vom nägelimoos sekundarschuelhuus üebe.",
    roles: ["team", "participant", "host", "mentor"],
    members: [
      { user: "Ylmaz Z.", roles: ["mentor", "participant"] },
      { user: "Shaggy", roles: ["participant", "mentor"], comment: "I can cook Taiwanese" },
      { user: "gähri W.", roles: ["participant"] },
      { user: "Felix", roles: ["participant", "mentor"] },
      { user: "Lucy", roles: ["participant", "mentor"] },
    ],
  },
  {
    name: "Verschlafen",
    categories: ["♥undefined♥", "experimental"],
    tags: ["", ""],
    createdby: "",
    description: "",
    roles: ["team", "participant", "mentor", "host"],
    members: [],
  },
  {
    name: "Schweissen",
    categories: ["handicraft", "metalwood"],
    tags: ["", ""],
    organizations: ["DIY-ZH"],
    createdby: "Julia",
    description:
      'Ich habe vor 2 Jahren mit Holzbearbeitung angefangen. Und mache selbständig Innenausstattung und hab auch schon ein Bühnenbild für ein Theater gemacht. Nun würde ich gerne massive Sachen aus Stahl bauen aber auch kleine Sachen wie Kerzenständer. Anscheinend gibt es viele verschiedene Arten von Schweissen und ich weiss nicht, welche die geeignetste oder und praktischste ist. auf dem Wikipediapartikel "Schweissen" bin ich nicht schlau geworden',
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Lara", roles: ["participant"] }],
    comment:
      'Also es gibt grobgesehen TIG- und MIG- (und Elektroden-Schweissen)... lies mal folgenden link: <a href="http://www.conrad.ch/ce/de/content/ti_schweisstechniken/Verschiedenste-Schweisstechniken-im-Ueberblick-praesentiert-von-Conrad/"> Verschiedenste-Schweisstechniken-im-Ueberblick-praesentiert-von-Conrad </a>',
  },
  {
    name: "Velo Flicken",
    categories: ["handicraft"],
    tags: ["", ""],
    organizations: ["DIY-ZH"],
    createdby: "Sandra",
    description: "Wer kann mir beibringen, Fahrräder zu reparieren?",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Vreni", roles: ["mentor"] }],
  },
  {
    name: "Lerne Russisch in 2 Stunden",
    categories: ["humanities", "languages"],
    tags: ["", ""],
    createdby: "Sandra",
    description: "1.Stunde Kyrillisch, <br> 2. Konversation",
    roles: ["team", "participant", "mentor", "host"],
    members: [],
  },
  {
    name: "Lesegruppe",
    categories: ["humanities", "languages", "culture", "literature"],
    tags: ["", ""],
    createdby: "Sandra",
    description: "Kurzgeschichten lesen, oder auch mal was längeres, ich mag philosophisches",
    roles: ["team", "participant", "host"],
    members: [{ user: "Seee", roles: ["participant"] }],
  },
  {
    name: "Notebooks auf Ubuntu Linux umrüsten",
    categories: ["computer"],
    tags: ["", ""],
    organizations: ["CCC-ZH"],
    teamOrganizations: ["CCC-ZH"],
    createdby: "birdy1976",
    description:
      "<p>In diesem Workshop rüsten wir alte Notebook auf das Betriebssystem Ubuntu Linux als Alternative zu OS X oder Windows um, damit die alten Notebooks wieder schneller laufen und potentiell noch Jahre lang verwendet werden können. <br /></p><p>Bringe dein altes Notebook mit und wir helfen dir bei der Installation und den ersten Schritten. PS: Bitte sichere allfällige Daten möglichst vorher, damit nichts verloren geht... Anmeldung ist erwünscht.<br /></p>",
    roles: ["team", "participant", "host"],
    members: [
      {
        comment: "Ich mache das schon seit ich 12 Jahre alt bin.",
        roles: ["team"],
        user: "Tonya",
      },
    ],
  },
  {
    name: "Catching fish with flies!?",
    categories: ["♥undefined♥", "experimental", "sports"],
    tags: ["", ""],
    organizations: ["Outdoor", "DIY-ZH"],
    createdby: "Päda",
    description:
      "<p>Verbringst du gerne Zeit am Wasser und wolltes immer schon einen Fisch selber fangen und zubereiten. Dann offenbart dir das Fliegenfischen eine neue Welt mit einem umfassenden Einblick in  Aquatische Ökosysteme. Fliegenfischen setzt Grundkenntnisse in Entomologie, Fischdökologie, Studium des Wetters und eine gutes Auge für die Geschehnisse in am Wasser voraus. Insbesondere die technischen Grundlagen dieser anspruchsvollen Angeltechnik bilden Thema dieses Kurses.  Komm vorbei, wenn du Lust hast, die faszinierende Technik des Fliegenfischens einmal selbst auszuprobieren, oder mehr über die Angelfischerei im allgemeinen wissen möchtest.  </p><p>Was lernst du dabei? Werfen mit der Fliegenrute als Einstieg ins Gebiet. <br /></p>",
    roles: ["team", "participant", "host"],
    members: [],
  },
  {
    name: "WC-Brunnen Bau",
    categories: ["handicraft", "metalwood"],
    tags: ["DIY", "Ökologie"],
    organizations: ["SKG", "DIY-ZH"],
    createdby: "sb",
    description:
      '"<p>WC-Brunnen bieten nicht nur viel Komfort beim Händewaschen, sie helfen auch beim Wassersparen! </p><p><br /><a href="http://www.vorsicht-glass.de/assets/images/Good_Hotel_bathroom.jpg">Foto von professionellem Beispiel</a><br />Dieses Prinzip, aber alles DIY und für weniger als 10.-</p><p><br /></p>',
    roles: ["team", "participant", "host", "mentor"],
    members: [
      {
        comment: "hab schon ein paar gebaut",
        roles: ["team", "mentor"],
        user: "sb",
      },
      {
        comment: "Geil, Ich helfe organisieren, wenn sich noch ein paar leute finden.",
        roles: ["team"],
        user: "1u",
      },
      {
        user: "greg",
        roles: ["team", "participant"],
        comment: "",
      },
    ],
  },
  {
    name: "Wöchentliche Sitzung",
    categories: [],
    tags: ["", ""],
    organizations: ["CCC-ZH"],
    internal: true,
    createdby: "birdy1976",
    description:
      "<p>Wir planen die Umsetzung von Ideen und kreieren neue Projekte. Die Sitzung ist für alle die sich interessieren beim CCC mitzuwirken und schon ein ein paar veranstaltungen des CCC besucht haben.</p>",
    roles: ["team", "participant", "host"],
    members: [
      {
        comment: "bin voll moti",
        roles: ["participant"],
        user: "fred",
      },
    ],
  },
  {
    name: "Vokü",
    categories: [],
    tags: ["", ""],
    organizations: ["ASZ"],
    internal: true,
    createdby: "greg",
    description: "<p>Essen für alle für 5.- oder mehr oder weniger. Immer auch Vegan</p>",
    roles: ["team", "host"],
    members: [
      {
        comment: "bin voll moti",
        roles: ["host", "team"],
        user: "greg",
      },
    ],
  },
  {
    name: "Sonntags-Kino",
    tags: ["", ""],
    organizations: ["ASZ"],
    internal: true,
    createdby: "greg",
    description: "<p>immer gute filme.</p>",
    roles: ["team"],
    members: [
      {
        comment: "bin voll moti",
        roles: ["team"],
        user: "greg",
      },
    ],
  },
  {
    name: "Schreibmaschine schreiben",
    tags: ["", ""],
    organizations: ["CCC-ZH"],
    createdby: "greg",
    description:
      "<p>Eine Schreibmaschine ist ein moderne von Handangetriebenes Gerät, das dazu dient, Text mit Drucktypen zu schreiben und hauptsächlich auf Papier darzustellen.</p>",
    roles: ["team", "participant"],
    members: [
      {
        comment: "Ich möchte Neues kennen lernen",
        roles: ["team", "participant"],
        user: "greg",
      },
    ],
    archived: true,
  },

  /** *************** english Testgroups ********************* */
  {
    name: "Meditation & Yoga/Qi-Gong",
    categories: ["sports"],
    tags: ["Sport", "Gspürschmi", "TuetGuet"],
    createdby: "FeeLingen",
    description:
      "Wouldn`t it be awesome to practice some meditation, yoga and Qi-Gong every morning? I have not enough self-discipline and my yoga/Qi-Gong knowledge is not that good, thats why a small group of people would be perfect. <br> We also need a place to practice, in Summertime we could do it outside, by the lake for example.",
    roles: ["team", "participant", "host"],
    members: [
      { user: "FeeLingen", roles: ["team", "participant"] },
      { user: "Crosleen", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Aikido",
    categories: ["sports", "martialarts"],
    tags: ["Kampfsport", "Gschpürschmi"],
    createdby: "Kampfhippieen",
    description:
      '<p> I would love to have some regular Aikido trainings. If we manage to get a small group of people I could organize a real Trainer and a Dojo. For me aikido is one of the most beautiful Fight Sports because it trys to respond your opposite and to solve the conflict without destroying the other human. </p> <ul>  <li><a href="https://www.youtube.com/watch?v=qAc-gQIeAaI"> Video on Youtube</a>  <li><a href="http://en.wikipedia.org/wiki/Aikido"> Aikido on Wikipedia</a> </ul>',
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Kampfhippieen", roles: ["participant"] },
      { user: "Seeeen", roles: ["participant"] },
      { user: "Chnödeen", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Garden",
    categories: ["handicraft", "gardening", "sciences", "biology"],
    tags: ["Garden", "Plants"],
    createdby: "Dr Greenthumben",
    description:
      "Once in a while meet to do some gardening, exchange know-How, infrastructure, relations, seeds and plants. Support different free garden projects to grow vegetables, herbs, for food and medication. I have access to 2-3 gardens, with capacity for some motivated gardeners.",
    roles: ["team", "participant", "host"],
    members: [
      {
        user: "Dr Greenthumben",
        roles: ["participant", "team", "host"],
        comment: "proposed the course",
      },
      { user: "Sandroen", roles: ["participant", "team"] },
      { user: "Schufien", roles: ["participant"] },
      { user: "Kampfhippieen", roles: ["participant"] },
      { user: "LeOnIen", roles: ["participant"] },
      { user: "IvanZen", roles: ["participant"] },
      { user: "WAvegetarianen", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Game Design with Unity",
    categories: ["computer", "programming"],
    tags: ["Design", "Computer"],
    createdby: "Seeeen",
    description:
      "I could give you a profound introduction in the conception, design and the technical Realisation of a Game. The course would start with the development of your idea go on with the planing of the mechanical system and at the end the realization of the final version of your game. You also get a short introduction into those themes: <ul> <li>game theory  <li>game idea <li>game mechanic <li>Storytelling <li>Concept Art <li>game character developing <li>draw and image editing with photoshop <li>Usability <li>Prototyping and Gamedesign with Unity Gameengine <li>Leveldesign <li>3D-Modelling and -Animation with Blender <li>Programming with JavaScript and C-Sharp <li>Sound-Design with Audacity <li>Polishing </ul> ",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Seeeen", roles: ["team", "mentor"] }],
    region: "Tenants Region",
  },
  {
    name: "noncommercial Commons-based peer production",
    categories: ["gardening"],
    tags: ["Theorie", "Projekt"],
    createdby: "Dr Greenthumben",
    description:
      '"Commons are collaborative formal or informal Governance-Systems, to use as a collective, resources." <a href="http://en.wikipedia.org/wiki/Commons"> what are commons? </a> <br> Would be interesting to talk about noncommercial <i> Commons-based peer production </i> and even better try to realize in practice a bigger project (for example a vegetable garden) (That would be on a long-term basis, with a lot of responsibility)',
    roles: ["team", "participant"],
    members: [{ user: "Dr Greenthumben", roles: ["participant"] }],
    region: "Tenants Region",
  },
  {
    name: "Web-Design with HTML und Phyton/PHP",
    categories: ["computer", "programming", "internet"],
    tags: ["Design", "Computer"],
    createdby: "Seee",
    description:
      "I could give you a substantial introduction to conception, shaping and technical realization of a website. <ul><li>*conception/ideas <li>*usability <li>*photoshop <li>*HTML, CSS and JavaScript <li>*PHP/ phyton <li>*Database with mySQL </ul>",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Seeeen", roles: ["team", "mentor"] },
      { user: "Dr Greenthumben", roles: ["participant"] },
      { user: "Sandroen", roles: ["participant"] },
      { user: "IvanZen", roles: ["participant"] },
      { user: "gregen", roles: ["host"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Elektronics",
    categories: ["handicraft", "electronics"],
    tags: ["Elektronik"],
    createdby: "gregen",
    description:
      "Hello Everybody, I would love to learn the basics of electronic....I mean I can already play around with electricity (you know lamps and dimmers and stuff like that) I already got some slight electric shocks ;-) There is no special occasion, so I`m open to learn anything.... <br>I have access to different rooms, well when we have a concrete plan, I will check out where exactly. If you want to I will also help with the organization of the course. I have time from now till end of summer somewhen (after that I will not be around for a while). So who is up for that? CU",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "gregen", roles: ["host", "team"] },
      { user: "LeOnIen", roles: ["participant"] },
      { user: "IvanZen", roles: ["participant"] },
      { user: "Barbie92en", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Ubuntu for Mac (dual-Boot)",
    categories: ["computer"],
    tags: [],
    createdby: "gregen",
    description:
      "I want to have Ubuntu on my Mac without giving up OS. I tried that already but it didn`t work out and Im not <b>reaaaaaally</b> interested in that technical shit. Is there someone, who would like to help me, and others with the same problem, with giving a class about that topic? I help you out as well somehow someday. <br>With food for example, in my kitchen there is space for like 4 people.",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "gregen", roles: ["participant", "team", "host"] },
      { user: "Mike_85en", roles: ["participant"] },
      { user: "IvanZen", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Patching up Clothes-Afternoon",
    categories: ["culture", "design", "handicraft"],
    tags: ["DIY", "Kleider", "Handwerk"],
    organizations: ["DIY-ZH"],
    createdby: "Sandroen",
    description:
      " I have a big box full of old clothes I should patch (some of them since long long time): Zipper, big rifts, holes etc. I think fixing those together with others would be more fun and maybe there is some expert around who helps us out. The patching should be done good so its not gonna bust again so soon.",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Sandroen", roles: ["team", "host"] }],
    region: "Tenants Region",
  },
  {
    name: "Different accents",
    categories: ["humanities", "languages"],
    tags: ["Dialekt", "Wallis"],
    organizations: ["SKG"],
    createdby: "LeOnIen",
    description:
      'Watch this video: <a href="http://youtu.be/dABo_DCIdpM"> Link </a><br> - Is there a Expert who could teach me how to speak and understand the English from the habitants of all this different regions? The sounds, the special intonations, the weird endings and windings and not to forgett the unique phrases is what I want to learn. Audio-dramas or movies are very welcome and a good basis I think.<br> So share some links in the comments!',
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "LeOnIen", roles: ["team"] },
      { user: "WAvegetarianen", roles: ["participant", "team"] },
      { user: "Sandroen", roles: ["host"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "to brew beer",
    tags: ["Bier"],
    organizations: ["CCC-ZH", "DIY-ZH"],
    categories: ["culture"],
    createdby: "Gähri Weberen",
    description:
      "It is really easy to brew beer! I show you how to brew your own tasty beer in your bathtub. We just need some ingredients and it will ferment by itself. Its a very cool hobby, it brings you some diversity in your beer consolation and it is very healthy. ",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Gähri W.en", roles: ["team", "mentor"] },
      { user: "Lavenia Lastrapesen", roles: ["participant"] },
      { user: "Greenthumben", roles: ["participant"] },
      { user: "WAvegetarianen", roles: ["participant"] },
      { user: "Laraen", roles: ["participant"] },
      { user: "Duen", roles: ["host"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Crypto Party",
    categories: ["computer", "internet"],
    tags: ["IT", "Computer", "Überwachung", "Privacy"],
    organizations: ["CCC-ZH"],
    createdby: "Mike_85en",
    description:
      "Some people are organizing a crypto-party on friday the 28th of September. Beer drinking, playing around, trying out stuff, learning. oNION-/dARKnET, Email encryption with PGP, Browsersetting for save surfing, VPN, Proxi, for noobs and nerds.",
    roles: ["team", "host"],
    members: [
      { user: "31337en", roles: ["team"], comment: "yeah,yeah,yeah" },
      { user: "INYORBASEen", roles: ["team"] },
      { user: "⧌en", roles: ["team"], comment: "cool! think thats important" },
      { user: "c⃠en", roles: ["team"] },
      { user: "!!!⃤en", roles: ["host"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Open Lab",
    categories: ["handicraft", "electronics", "computer", "programming"],
    tags: ["DIY", "Elektronik", "Computer"],
    organizations: ["SGMK"],
    createdby: "Mike_85en",
    description:
      'Every tuesday evening: DIY – soldering, hacking, crafting, programming. At the Lab of SGMK without guidance... well self-guidance of course. Money for Material etc. is optional..... <br><a href="http://www.mechatronicart.ch/mechartlab/openlab"OpenLab</a>',
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "berten", roles: ["participant"] },
      { user: "Felixen", roles: ["host", "participant"] },
      { user: "INYORBASEen", roles: ["participant"] },
      { user: "Barbie92en", roles: ["participant"] },
      { user: "c⃠en", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "German Class for everybody",
    categories: ["humanities", "languages"],
    tags: ["Sprache"],
    organizations: ["ASZ"],
    createdby: "ASZ - Bildung für alleen",
    description: "jerman now and for effrybody",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Scotty Solorioen", roles: ["participant"] },
      { user: "Edith Escuderoen", roles: ["participant"] },
      { user: "Willian Wiesneren", roles: ["participant"] },
      { user: "Russel Rowseyen", roles: ["participant"] },
      { user: "Krysta Kabelen", roles: ["participant"] },
      { user: "Zane Zeringueen", roles: ["participant"] },
      { user: "Buena Ballingen", roles: ["participant"] },
      { user: "Pablo Pettien", roles: ["participant"] },
      { user: "Ed Eptingen", roles: ["participant"] },
      { user: "Mathilda Moritaen", roles: ["participant"] },
      { user: "Nevada Nicolaen", roles: ["participant"] },
      { user: "Dick Dominguezen", roles: ["participant"] },
      { user: "Marylyn Metoyeren", roles: ["participant"] },
      { user: "September Stubblefielden", roles: ["participant"] },
      { user: "Chastity Cappen", roles: ["participant"] },
      { user: "Mellisa Momonen", roles: ["participant"] },
      { user: "Jack Jordonen", roles: ["participant"] },
      { user: "Yolonda Yoshidaen", roles: ["participant"] },
      { user: "Raymundo Rowlanden", roles: ["participant"] },
      { user: "Beatrice Bernetten", roles: ["participant"] },
      { user: "Lisaen", roles: ["mentor"] },
      { user: "Robien", roles: ["mentor"] },
      { user: "KGuten", roles: ["mentor"] },
      { user: "ASZ - Bildung für alleen", roles: ["host"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Deutsch Kurs",
    categories: ["humanities", "languages"],
    tags: ["Deutsch", "Aussländer_in", "Immigrant_in"],
    organizations: ["ASZ"],
    createdby: "Ylmaz Z.en",
    description: "I want to learn german, thats great!",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Maryellen Moyersen", roles: ["participant"] },
      { user: "Otto Oshieldsen", roles: ["participant"] },
      { user: "Hui Hungen", roles: ["participant"] },
      { user: "Wilhelmina Wolfen", roles: ["participant"] },
      { user: "Lenora Luccaen", roles: ["participant"] },
      { user: "Etha Eisen", roles: ["participant"] },
      { user: "lorence Flavorsen", roles: ["participant"] },
      { user: "Kandace Kahnen", roles: ["participant"] },
      { user: "Elaine Elswicken", roles: ["participant"] },
      { user: "Dinorah Duween", roles: ["participant"] },
      { user: "Levi Linden", roles: ["participant"] },
      { user: "Shelba Slinkarden", roles: ["participant"] },
      { user: "Marina Maidenen", roles: ["participant"] },
      { user: "Nickie Nordinen", roles: ["participant"] },
      { user: "Valda Ventoen", roles: ["participant"] },
      { user: "Rosalinda Runyanen", roles: ["participant"] },
      { user: "Latrisha Lamonen", roles: ["participant"] },
      { user: "Eartha Ellenburgen", roles: ["participant"] },
      { user: "Irena Iversen", roles: ["participant"] },
      { user: "Chassidy Cernaen", roles: ["participant"] },
      { user: "Luis Lambrechten", roles: ["participant"] },
      { user: "Eugena Ellingen", roles: ["participant"] },
      { user: "Lavenia Lastrapesen", roles: ["participant"] },
      { user: "Truman Tomsonen", roles: ["participant"] },
      { user: "Seth Stallen", roles: ["participant"] },
      { user: "Regena Robeyen", roles: ["participant"] },
      { user: "Michel Mancilen", roles: ["participant"] },
      { user: "Lorilee Leftwichen", roles: ["participant"] },
      { user: "Jonah Jaegeren", roles: ["participant"] },
      { user: "Jesica Jeanbarten", roles: ["participant"] },
      { user: "KGuten", roles: ["mentor"] },
      { user: "Felice Friedten", roles: ["mentor"] },
      { user: "Illa Iseren", roles: ["mentor"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "German workshop",
    categories: ["humanities", "languages"],
    tags: ["Langage", "Switzerland"],
    createdby: "IvanZen",
    description:
      "Who else would be interested in an independent workshop, with no mentor. Just lerning a language and all arround it",
    roles: ["team", "participant", "mentor", "host"],
    members: [{ user: "Sandroen", roles: ["host"] }],
  },
  {
    name: "Language Exchange",
    categories: ["humanities", "languages"],
    tags: ["Sprachen", "Austausch", "Treff"],
    createdby: "Ylmaz Z.en",
    description:
      "Wöchentliches treffen und wild sprachen und verschiedenste Kultur austauschen  <br>****  Weekly meeting and wiledly exchange language and different Culture  <br> ****    Rencontre hebdomadaire et parlé sauvagement, et de remplacer diverses activités culturelles <br> ****  una réunione par semana per excambiare la lingua et cultura <br> ****   Haftalık buluşmada yabana söylemekle en değişik kültürlerin takası etmek <br> ****  Se reúnem semanalmente e falou descontroladamente, e substituir vários cultural",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "ylmaz Zen", roles: ["host", "participant"] },
      { user: "BenDeen", roles: ["participant"] },
      { user: "Lucyen", roles: ["participant"] },
      { user: "SeulSoulen", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Yodeling!",
    categories: ["culture", "music"],
    tags: ["Singen", "Jodeln"],
    createdby: "Sandraen",
    description:
      'Who else wants to learn swiss yodeling? <br> Not like in a suburban yodel association... <br> If possible with a professional yodel teacher, and if we cant find somebody, maybe we can learn some songs in a group of motivated people. <br> Maybe we can grow apart from the tradition and create out own interpretation of yodeling?….maybe we become that good that we can perform our songs in public? :-)  <p> <a href="https://en.wikipedia.org/wiki/Yodeling" Yodeling Article on Wikipedia </a> </p>',
    roles: ["team", "participant", "mentor"],
    members: [
      { user: "Sandraen", roles: ["participant"] },
      { user: "HertsPflaschteren", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "First-Aid Course",
    categories: ["sciences", "medicine"],
    tags: ["Medizin", "Nothelfer"],
    createdby: "OliviaTheMan!!!Yeah <!-- Hack -->en",
    description:
      "First Aid is something so important that we all should renew <b>every year</b>. <br> My last class was five years ago and I forgott almost everything......",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "OliviaTheMan!!!Yeah <!-- Hack -->en", roles: ["participant"] },
      { user: "Seee", roles: ["team"] },
      { user: "HertsPflaschteren", roles: ["participant"] },
      { user: "DGassen", roles: ["host"] },
    ],
  },
  {
    name: "Meteor.js Workshop",
    categories: ["computer", "programming"],
    tags: ["Meteor.js", "Coden"],
    createdby: "HackerOneen",
    description: "Who is in??",
    roles: ["team", "participant", "mentor", "host"],
    members: [
      { user: "Maoen", roles: ["participant"] },
      { user: "Tseen", roles: ["participant"] },
      { user: "Tungen", roles: ["participant"] },
      { user: "Flumsien", roles: ["host"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Build your mobile Soundsystem",
    categories: ["handicraft", "electronics", "culture", "music"],
    tags: ["1", "2"],
    createdby: "OhBacchanalen",
    description:
      "My dream is it to have a mobile Soundsystem so I can make spontaneous Soca Parades and illegal outdoorpartys. <br>a) I think there are more people who really need a mobile Soundsystem <br>b)Im sure there are people out there who know how to construct one. <br>We should all get together and meet by my fathers garage and build our own individual mobile sound system." /* More noise for switzerland!' */,
    roles: ["team", "participant", "host"],
    members: [
      { user: "MachelMontanoen", roles: ["mentor"] },
      { user: "Shaggyen", roles: ["participant"] },
      { user: "Babarootsen", roles: ["participant"] },
      { user: "sexyanarchgirlen", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "International Cookin Course",
    categories: ["culture", "cooking"],
    tags: ["fein", "gsund"],
    createdby: "Hotelmammaen",
    description:
      "Hello together, I love to cook and i can cook pretty good, but only traditional swiss dishes and some of the italian classics. <br>How great would it be if we meet every saturday morning and every time somebody new teaches the others how to cook his/her favorite dish? Indian food, chinese, nigerian, vegan, whatever main point is that it is delicious! <br><br><br>We can use the school kitchen of the secondary school Nägelimoos in kloten",
    roles: ["team", "participant", "host", "mentor"],
    members: [
      { user: "Ylmaz Z.en", roles: ["mentor", "participant"] },
      { user: "Shaggyen", roles: ["participant", "mentor"] },
      { user: "gähri W.en", roles: ["participant"] },
      { user: "sexyanarchgirlen", roles: ["participant", "mentor"] },
      { user: "Figgdien", roles: ["participant", "mentor"] },
    ],
    region: "Tenants Region",
  },
  {
    name: "Weekly meeting",
    categories: [],
    tags: ["", ""],
    organizations: ["CCC-ZH"],
    internal: true,
    createdby: "birdy1976",
    description:
      "<p>Everybody welcome that allready knows our group and what we do. We realize all kinds of projects and events from these meetings</p>",
    roles: ["team", "participant", "host"],
    members: [
      {
        comment: "I'll join",
        roles: ["participant"],
        user: "fred",
      },
    ],
    region: "Tenants Region",
  },
  {
    name: "Vokü",
    categories: [],
    tags: ["", ""],
    organizations: ["ASZ"],
    internal: true,
    createdby: "greg",
    description:
      "<p>Food not bombs Volks Kitchen, coocking togheter. write us if you want to help cooking</p>",
    roles: ["team", "host"],
    members: [
      {
        comment: "I'm hungry",
        roles: ["host", "team"],
        user: "greg",
      },
    ],
    region: "Tenants Region",
  },
  {
    name: "Sunnday-Cinema",
    categories: [],
    tags: ["", ""],
    organizations: ["ASZ"],
    internal: true,
    createdby: "greg",
    description: "<p>One movie better than the other!</p>",
    roles: ["team"],
    members: [
      {
        comment: "bin voll moti",
        roles: ["team"],
        user: "greg",
      },
    ],
    region: "Tenants Region",
  },
  // ------------------------------ Projects ------------------------------------
  {
    name: "Rooftop Hydro Garden Collective",
    categories: ["handicraft", "gardening"],
    tags: ["hydroponics", "urbanfarming", "sustainability", "plants"],
    organizations: ["GreenLabs"],
    createdby: "AquaLeaf",
    description:
      "We want to transform unused rooftops into productive hydroponic gardens using recycled materials, rainwater systems, and shared maintenance schedules. The project combines gardening, construction, experimentation, and community dinners based on harvested vegetables.",
    roles: ["team", "participant", "builder", "researcher"],
    members: [
      {
        user: "AquaLeaf",
        roles: ["team", "researcher"],
        comment: "I can organize nutrient testing.",
      },
      { user: "MintFrame", roles: ["builder"] },
      { user: "SkyTomato", roles: ["participant"] },
      { user: "RootSignal", roles: ["participant"] },
      { user: "LeafPulse", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Neighborhood Documentary Film Crew",
    categories: ["culture", "film"],
    tags: ["documentary", "video", "storytelling", "editing"],
    organizations: ["CinemaCollective"],
    createdby: "FrameWalker",
    description:
      "A collaborative documentary project about hidden workshops, underground scenes, and unusual people living across Projectistan. We want camera operators, editors, interviewers, and organizers to build a long-form film together over several months.",
    roles: ["team", "participant", "editor", "organizer"],
    members: [
      { user: "FrameWalker", roles: ["team", "editor"] },
      { user: "NightLens", roles: ["organizer"], comment: "I can arrange interviews." },
      { user: "TapeCloud", roles: ["participant"] },
      { user: "CityEcho", roles: ["participant"] },
      { user: "StreetVoice", roles: ["participant"] },
      { user: "MonoFrame", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Open Source Fitness Tracker",
    categories: ["computer", "programming"],
    tags: ["fitness", "opensource", "tracking", "health"],
    organizations: ["HealthHackers"],
    createdby: "PulseRunner",
    description:
      "We are building a privacy-friendly open source activity tracker for running, climbing, hiking, and gym workouts without ads or commercial data collection.",
    roles: ["team", "participant", "developer", "tester"],
    members: [
      {
        user: "PulseRunner",
        roles: ["team", "developer"],
        comment: "Backend API is already online.",
      },
      { user: "MoveGrid", roles: ["tester"] },
      { user: "TrackWave", roles: ["participant"] },
      { user: "RunPixel", roles: ["participant"] },
      { user: "OpenStride", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Experimental Noise Orchestra",
    categories: ["culture", "music"],
    tags: ["noise", "experimental", "performance", "audio"],
    organizations: ["AudioLab"],
    createdby: "StaticBloom",
    description:
      "An improvised music collective using self-built instruments, found objects, modular synths, contact microphones, and tape loops to create unpredictable live performances.",
    roles: ["team", "participant", "producer", "moderator"],
    members: [
      { user: "StaticBloom", roles: ["team", "producer"] },
      { user: "TapeMoss", roles: ["participant"] },
      { user: "DroneSignal", roles: ["participant"] },
      { user: "EchoStorm", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Tiny House Build Weekend",
    categories: ["handicraft", "construction"],
    tags: ["tinyhouse", "woodworking", "offgrid", "architecture"],
    organizations: ["FutureHomes"],
    createdby: "WoodNomad",
    description:
      "We are collaboratively designing and constructing a portable tiny house using reclaimed materials, modular furniture, solar panels, and water-saving systems. The project is intended as a long-term experiment in sustainable mobile living and community-driven architecture.\n\nThe team plans to divide the work into several phases. First, we will design the layout and define the functional requirements such as insulation, ventilation, cooking, sleeping, and storage. During the second phase, members will construct the trailer base, wall frames, roof systems, and interior furniture. We also want to experiment with compact transformable furniture concepts inspired by boats and micro apartments.\n\nBesides the technical construction, the project also focuses on social collaboration and transparent documentation. We intend to publish detailed plans, material lists, budget calculations, and mistakes online so others in Projectistan can reproduce or improve the design. Some participants will focus on carpentry, while others organize logistics, budgeting, filming, or workshop events.\n\nLong term, we hope to organize a small mobile village gathering where several community-built tiny houses can meet for workshops, cooking events, and outdoor festivals.",
    roles: ["team", "participant", "builder", "planner", "host"],
    members: [
      {
        user: "WoodNomad",
        roles: ["team", "planner"],
        comment: "Collecting reclaimed wood this weekend.",
      },
      { user: "SteelBirch", roles: ["builder"] },
      { user: "PineRiver", roles: ["participant"] },
      { user: "TinyTrail", roles: ["participant"] },
      { user: "DustCabin", roles: ["participant"] },
      { user: "RoadMaple", roles: ["participant"] },
      { user: "FrameStone", roles: ["participant"] },
      { user: "CedarCloud", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Analog Street Photography Archive",
    categories: ["culture", "photography"],
    tags: ["film", "streetlife", "archive", "darkroom"],
    organizations: ["VisualCollective"],
    createdby: "SilverShade",
    description:
      "We document hidden corners of the city entirely on analog film and create a public archive and exhibition of changing urban culture.",
    roles: ["team", "participant", "curator"],
    members: [
      { user: "SilverShade", roles: ["team", "curator"] },
      { user: "MonoDust", roles: ["participant"] },
      { user: "FrameRiver", roles: ["participant"] },
      { user: "UrbanGlow", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Community Bread Oven Project",
    categories: ["culture", "cooking"],
    tags: ["bread", "baking", "community", "woodfire"],
    organizations: ["FoodMakers"],
    createdby: "FlourStone",
    description:
      "We want to build a public wood-fired bread oven where neighbors can bake together, experiment with sourdough recipes, and organize communal dinners.",
    roles: ["team", "participant", "cook", "builder"],
    members: [
      { user: "FlourStone", roles: ["team", "cook"] },
      { user: "BrickHeat", roles: ["builder"], comment: "Can help with the oven foundation." },
      { user: "WildYeast", roles: ["participant"] },
      { user: "SteamCrust", roles: ["participant"] },
      { user: "RyeSignal", roles: ["participant"] },
      { user: "GoldenLoaf", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "DIY Telescope Construction Lab",
    categories: ["sciences", "physics"],
    tags: ["astronomy", "optics", "diyscience", "space"],
    organizations: ["CosmosClub"],
    createdby: "StarForge",
    description:
      "We want to build large Dobsonian telescopes from scratch, including mirror grinding, polishing, mounting, and public observation nights.",
    roles: ["team", "participant", "builder", "mentor"],
    members: [
      {
        user: "StarForge",
        roles: ["team", "mentor"],
        comment: "Ordered the first mirror blank already.",
      },
      { user: "OrbitGlass", roles: ["builder"] },
      { user: "NightSky", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Collaborative Fantasy Worldbuilding",
    categories: ["culture", "literature"],
    tags: ["fantasy", "writing", "maps", "storytelling"],
    organizations: ["StoryForge"],
    createdby: "InkHarbor",
    description:
      "A collaborative storytelling universe where writers, illustrators, and map designers create interconnected fantasy cultures, histories, conflicts, and legends.",
    roles: ["team", "participant", "editor", "designer"],
    members: [
      { user: "InkHarbor", roles: ["team", "editor"] },
      { user: "MoonAtlas", roles: ["designer"] },
      { user: "LoreKeeper", roles: ["participant"] },
      { user: "DragonPage", roles: ["participant"] },
      { user: "CrystalQuill", roles: ["participant"] },
      { user: "AshTemple", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Urban River Cleanup Missions",
    categories: ["misc", "ecology"],
    tags: ["cleanup", "river", "environment", "nature"],
    organizations: ["EcoAction"],
    createdby: "BlueCurrent",
    description:
      "Recurring cleanup missions along rivers and canals combined with biodiversity documentation and public awareness campaigns.",
    roles: ["team", "participant", "organizer"],
    members: [
      { user: "BlueCurrent", roles: ["team", "organizer"] },
      { user: "ClearWater", roles: ["participant"] },
      { user: "RiverMoss", roles: ["participant"] },
      { user: "CleanBoots", roles: ["participant"] },
      { user: "StoneLake", roles: ["participant"] },
      { user: "ForestRain", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Open Air Cinema Bicycle Tour",
    categories: ["culture", "film"],
    tags: ["cinema", "bikes", "outdoors", "community"],
    organizations: ["StreetCulture"],
    createdby: "CinemaRide",
    description:
      "We transport projectors and speakers by cargo bike and organize open air film nights in parks, courtyards, and rooftops around Projectistan.",
    roles: ["team", "participant", "host"],
    members: [
      { user: "CinemaRide", roles: ["team", "host"] },
      { user: "ScreenCloud", roles: ["participant"] },
      { user: "NightProjector", roles: ["participant"] },
      { user: "BikeFrame", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Interactive Escape Room Builders",
    categories: ["culture", "design"],
    tags: ["escaperoom", "puzzles", "electronics", "interactive"],
    organizations: ["PuzzleWorks"],
    createdby: "MazeSignal",
    description:
      "We are collaboratively designing a fully original escape room experience with hidden mechanisms, puzzle systems, interactive lighting, immersive sound design, and branching storylines. The goal is not only to build a commercial attraction but also to explore how physical environments can create collaborative storytelling experiences.\n\nThe project is divided into several workshop areas. One team experiments with electronics and sensor systems using Arduino and Raspberry Pi boards. Another team develops physical props, secret doors, hidden compartments, and mechanical puzzles. Writers and illustrators focus on fictional lore, visual identity, and environmental storytelling while testers evaluate flow, difficulty, and player experience.\n\nParticipants can join with many different skill levels. Some members may contribute practical craftsmanship, others visual design, coding, logistics, budgeting, audio production, or event planning. We also want to document the entire process and eventually publish modular open-source puzzle ideas that can be reused by schools, youth centers, and creative communities.\n\nLong term, we hope to organize public prototype nights where visitors can explore unfinished rooms and provide live feedback that influences the final narrative and puzzle structure.",
    roles: ["team", "participant", "designer", "tester", "developer"],
    members: [
      {
        user: "MazeSignal",
        roles: ["team", "designer"],
        comment: "Working on hidden magnet switches.",
      },
      { user: "SecretWire", roles: ["developer"] },
      { user: "PuzzleRoot", roles: ["tester"] },
      { user: "ClockShade", roles: ["participant"] },
      { user: "EchoDoor", roles: ["participant"] },
      { user: "MysticKey", roles: ["participant"] },
      { user: "LightTrap", roles: ["participant"] },
      { user: "CodeRoom", roles: ["participant"] },
      { user: "HiddenMap", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Public Choir and Street Concerts",
    categories: ["culture", "music"],
    tags: ["choir", "singing", "performance", "community"],
    organizations: ["OpenVoices"],
    createdby: "HarmonyLane",
    description:
      "A public choir project performing multilingual songs in parks, train stations, and community events.",
    roles: ["team", "participant", "host"],
    members: [
      { user: "HarmonyLane", roles: ["team", "host"] },
      { user: "EchoTone", roles: ["participant"] },
      { user: "BrightChord", roles: ["participant"] },
      { user: "RiverVoice", roles: ["participant"] },
      { user: "CloudSinger", roles: ["participant"] },
      { user: "GoldenMelody", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "DIY Smart Mirror Workshop",
    categories: ["handicraft", "electronics"],
    tags: ["iot", "smartmirror", "raspberrypi", "hardware"],
    organizations: ["MakerCircuit"],
    createdby: "MirrorNode",
    description:
      "Building customizable smart mirrors with weather dashboards, calendars, ambient lighting, and open source software.",
    roles: ["team", "participant", "developer", "builder"],
    members: [
      { user: "MirrorNode", roles: ["team", "developer"] },
      { user: "GlassFrame", roles: ["builder"] },
      { user: "LightPixel", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Collaborative Mushroom Farming",
    categories: ["sciences", "biology"],
    tags: ["mushrooms", "fungi", "cultivation", "food"],
    organizations: ["BioLab"],
    createdby: "SporeTrail",
    description:
      "We experiment with mushroom cultivation systems using recycled materials, indoor climate control, and edible fungi varieties.",
    roles: ["team", "participant", "researcher", "mentor"],
    members: [
      { user: "SporeTrail", roles: ["team", "researcher"] },
      { user: "MyceliumBox", roles: ["participant"] },
      { user: "ForestSpore", roles: ["participant"] },
      { user: "FungiLight", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Mechanical Keyboard Build Nights",
    categories: ["computer", "operating"],
    tags: ["keyboards", "electronics", "hardware", "customization"],
    organizations: ["KeyboardLab"],
    createdby: "SwitchCraft",
    description:
      "We build custom mechanical keyboards, experiment with layouts, firmware, sound profiles, and hand-built cables.",
    roles: ["team", "participant", "builder", "technician"],
    members: [
      { user: "SwitchCraft", roles: ["team", "builder"], comment: "Can bring soldering stations." },
      { user: "ClickTone", roles: ["technician"] },
      { user: "KeyGlow", roles: ["participant"] },
      { user: "CapsStorm", roles: ["participant"] },
      { user: "SilentBoard", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Mountain Trail Restoration Team",
    categories: ["misc", "ecology"],
    tags: ["hiking", "nature", "restoration", "outdoors"],
    organizations: ["TrailKeepers"],
    createdby: "PeakWalker",
    description:
      "A volunteer project restoring damaged hiking trails, rebuilding signs, and improving mountain access routes.",
    roles: ["team", "participant", "guide"],
    members: [
      { user: "PeakWalker", roles: ["team", "guide"] },
      { user: "StoneBoot", roles: ["participant"] },
      { user: "PineRiver", roles: ["participant"] },
      { user: "TrailCloud", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Retro Computer Restoration Garage",
    categories: ["computer", "operating"],
    tags: ["retrocomputing", "hardware", "repair", "vintage"],
    organizations: ["TechRevival"],
    createdby: "ByteMuseum",
    description:
      "We restore vintage computers, archive software, repair CRT monitors, and preserve digital history together.",
    roles: ["team", "participant", "technician", "archivist"],
    members: [
      { user: "ByteMuseum", roles: ["team", "archivist"] },
      { user: "CRTWizard", roles: ["technician"], comment: "I can repair old monitors." },
      { user: "DOSCloud", roles: ["participant"] },
      { user: "PixelDisk", roles: ["participant"] },
      { user: "KernelDust", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Community Martial Arts Exchange",
    categories: ["sports", "martialarts"],
    tags: ["fitness", "training", "movement", "community"],
    organizations: ["MotionLab"],
    createdby: "FlowKick",
    description:
      "A collaborative martial arts practice where people from different disciplines exchange techniques, conditioning ideas, and training philosophies.",
    roles: ["team", "participant", "mentor"],
    members: [
      { user: "FlowKick", roles: ["team", "mentor"] },
      { user: "DragonPalm", roles: ["participant"] },
      { user: "SilentStep", roles: ["participant"] },
      { user: "IronWave", roles: ["participant"] },
      { user: "SwiftLeaf", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Science Festival Installation Builders",
    categories: ["sciences", "physics"],
    tags: ["science", "festival", "interactive", "education"],
    organizations: ["FutureLab"],
    createdby: "QuantumKite",
    description:
      "This project focuses on designing large-scale interactive science installations for a public science festival in Projectistan. Instead of traditional classroom demonstrations, we want to build playful physical experiences that allow visitors to interact directly with scientific principles.\n\nPlanned installations include giant resonance pendulums, laser mazes, magnetic levitation sculptures, fluid dynamics experiments, sound tunnels, and solar-powered kinetic artworks. Every installation should combine scientific accuracy with artistic presentation so that visitors feel invited to explore and experiment.\n\nParticipants can contribute in many different ways. Some members focus on engineering, fabrication, electronics, coding, and structural design while others organize logistics, educational storytelling, documentation, or public outreach. We especially welcome people interested in visual design and creative communication because we want the festival to feel exciting rather than academic.\n\nThe team also plans to publish detailed open-source construction plans and educational guides online so schools and community organizations across Projectistan can reproduce or adapt the installations after the festival ends.",
    roles: ["team", "participant", "researcher", "builder", "organizer"],
    members: [
      { user: "QuantumKite", roles: ["team"] },
      {
        user: "PrismWillow",
        roles: ["team", "builder"],
      },
      { user: "FluxPetal", roles: ["team"] },
      { user: "LaserWave", roles: ["researcher"] },
      { user: "KineticDust", roles: ["builder"], comment: "I can weld the pendulum frames." },
      { user: "PhotonTrail", roles: ["participant"] },
      { user: "GravityLeaf", roles: ["participant"] },
      { user: "NovaSpark", roles: ["participant"] },
      { user: "CircuitStone", roles: ["participant"] },
      { user: "OrbitField", roles: ["participant"] },
      { user: "BlueMagnet", roles: ["participant"] },
      { user: "EchoScience", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Community Pottery Studio",
    categories: ["culture", "fineart"],
    tags: ["pottery", "ceramics", "craft", "creative"],
    organizations: ["ClayCircle"],
    createdby: "EarthHands",
    description:
      "A collaborative pottery studio project with wheel throwing, glazing experiments, and public ceramic exhibitions.",
    roles: ["team", "participant", "mentor"],
    members: [
      { user: "EarthHands", roles: ["team", "mentor"] },
      { user: "ClayRiver", roles: ["participant"] },
      { user: "KilnDream", roles: ["participant"] },
      { user: "MudShape", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Community Skate Ramp Build",
    categories: ["handicraft", "construction"],
    tags: ["skateboarding", "woodworking", "youth", "diy"],
    organizations: ["StreetBuilders"],
    createdby: "OllieKing",
    description:
      "We are constructing modular skate ramps and obstacles for a public community skate area.",
    roles: ["team", "participant", "builder"],
    members: [
      { user: "OllieKing", roles: ["team", "builder"] },
      { user: "RampDust", roles: ["participant"] },
      { user: "ConcreteSky", roles: ["participant"] },
      { user: "FlipRail", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Public Astronomy Rooftop Nights",
    categories: ["sciences", "physics"],
    tags: ["astronomy", "space", "telescopes", "community"],
    organizations: ["CosmosClub"],
    createdby: "OrbitLight",
    description:
      "Weekly rooftop telescope gatherings with astrophotography, sky mapping, and collaborative observation sessions.",
    roles: ["team", "participant", "guide"],
    members: [],
    region: "Projects Region",
  },
  {
    name: "Underground Zine Publishing Collective",
    categories: ["culture", "literature"],
    tags: ["zines", "publishing", "art", "collage"],
    organizations: ["PressFreedom"],
    createdby: "CopyGhost",
    description:
      "We create handmade zines using collages, essays, drawings, photography, and experimental layouts.",
    roles: ["team", "participant", "editor", "designer"],
    members: [
      { user: "CopyGhost", roles: ["team", "editor"] },
      { user: "PaperNoise", roles: ["designer"] },
      { user: "GlueInk", roles: ["participant"] },
      { user: "NightCopy", roles: ["participant"] },
      { user: "StreetPages", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Urban Beekeeping Initiative",
    categories: ["misc", "ecology"],
    tags: ["bees", "honey", "urbanfarming", "biodiversity"],
    organizations: ["GreenSystems"],
    createdby: "HoneyFrame",
    description:
      "A rooftop beekeeping project focused on pollinator education, biodiversity, and sustainable honey production.",
    roles: ["team", "participant", "researcher"],
    members: [
      { user: "HoneyFrame", roles: ["team", "researcher"] },
      { user: "BeeCloud", roles: ["participant"] },
      { user: "HiveSignal", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Community Puzzle Hunt League",
    categories: ["culture", "design"],
    tags: ["puzzles", "games", "events", "logic"],
    organizations: ["PuzzleWorks"],
    createdby: "CipherLeaf",
    description:
      "We design city-wide puzzle hunts with hidden clues, interactive riddles, secret codes, and collaborative team challenges.",
    roles: ["team", "participant", "designer", "tester"],
    members: [
      { user: "CipherLeaf", roles: ["team", "designer"] },
      { user: "LogicMap", roles: ["tester"] },
      { user: "SecretPath", roles: ["participant"] },
      { user: "PuzzleKey", roles: ["participant"] },
      { user: "MazeEcho", roles: ["participant"] },
      { user: "RiddleCloud", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Collaborative Audio Drama Project",
    categories: ["culture", "theatre"],
    tags: ["audiodrama", "voiceacting", "sounddesign", "fiction"],
    organizations: ["AudioLab"],
    createdby: "NovaSpeaker",
    description:
      "We create serialized science fiction and fantasy audio dramas with original sound effects and collaborative scripts.",
    roles: ["team", "participant", "producer", "editor"],
    members: [
      { user: "NovaSpeaker", roles: ["team", "producer"] },
      { user: "EchoPilot", roles: ["editor"], comment: "Can handle mixing and mastering." },
      { user: "StarVoice", roles: ["participant"] },
      { user: "SignalActor", roles: ["participant"] },
      { user: "GalaxyNoise", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Portable Solar Charging Bench",
    categories: ["handicraft", "electronics"],
    tags: ["solar", "publicspace", "energy", "woodwork"],
    organizations: ["GreenTech"],
    createdby: "SolarRoot",
    description:
      "We want to build modular public benches with integrated solar-powered USB charging and ambient lighting.",
    roles: ["team", "participant", "builder", "developer"],
    members: [
      { user: "SolarRoot", roles: ["team", "developer"] },
      { user: "LightWood", roles: ["builder"] },
      { user: "SunTrail", roles: ["participant"] },
      { user: "EcoSpark", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Community Bicycle Touring Group",
    categories: ["sports", "teamsport"],
    tags: ["cycling", "travel", "fitness", "outdoors"],
    organizations: ["AdventureMinds"],
    createdby: "RoadSpoke",
    description:
      "Collaborative bicycle touring adventures with route planning, camping logistics, repair workshops, and group rides.",
    roles: ["team", "participant", "guide"],
    members: [
      { user: "RoadSpoke", roles: ["team", "guide"] },
      { user: "TrailWheel", roles: ["participant"] },
      { user: "DustPedal", roles: ["participant"] },
      { user: "RiverBike", roles: ["participant"] },
      { user: "OpenRoad", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Experimental Tea Fermentation Lab",
    categories: ["culture", "cooking"],
    tags: ["tea", "kombucha", "fermentation", "recipes"],
    organizations: ["FoodMakers"],
    createdby: "SteamLeaf",
    description:
      "A collaborative tea fermentation project exploring kombucha, herbal blends, smoked teas, and unusual flavor combinations.",
    roles: ["team", "participant", "cook", "researcher"],
    members: [
      { user: "SteamLeaf", roles: ["team", "researcher"] },
      { user: "MintSteam", roles: ["participant"] },
      { user: "WildBerry", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    name: "Collaborative Mathematics Puzzle Archive",
    categories: ["sciences", "mathematics"],
    tags: ["math", "logic", "education", "puzzles"],
    organizations: ["MindBuilders"],
    createdby: "PrimeNode",
    description:
      "The goal of this project is to create a large collaborative archive of mathematical puzzles, visual proofs, and logic experiments that encourage curiosity and creative thinking instead of memorization. We want to combine mathematics, design, education, and playful interaction into one shared platform accessible to everyone in Projectistan.\n\nParticipants contribute in different ways. Some invent new puzzles and game mechanics while others write explanations, create illustrations, produce physical puzzle prototypes, or program interactive simulations. We are especially interested in visual mathematics that can be experienced through movement, geometry, patterns, mirrors, ropes, cards, or mechanical systems.\n\nBesides maintaining the archive itself, we also plan to organize public puzzle events, collaborative treasure hunts, and interactive exhibitions where visitors can solve mathematical challenges together. Schools and community centers should eventually be able to reuse the material freely.\n\nLong term, we hope the project evolves into a living public library of collaborative mathematical creativity rather than a traditional educational resource. The atmosphere should remain playful, experimental, and accessible to beginners while still being interesting for experienced problem solvers.",
    roles: ["team", "participant", "researcher", "editor"],
    members: [
      { user: "PrimeNode", roles: ["team", "editor"] },
      { user: "LogicWave", roles: ["researcher"] },
      { user: "SigmaLeaf", roles: ["participant"] },
      { user: "ProofTrail", roles: ["participant"] },
      { user: "InfiniteGrid", roles: ["participant"] },
      { user: "PuzzleOrbit", roles: ["participant"] },
      { user: "VectorStone", roles: ["participant"] },
      { user: "NumberRiver", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    _id: "tKq7mZxWpR2vJhNds",
    name: "Infos about this Learning Region",
    tags: [],
    organizations: ["Openki"],
    createdby: "Kopf",
    description: `
<p>The <b>Learning</b> region demonstrates how Openki can support self-organized learning groups, workshops and events throughout the year. People can propose learning activities, find mentors and venues, and organize themselves in groups.</p>

<h4>Try it out</h4>
<ul>
  <li><b>Propose a workshop:</b> Create a learning activity and select the roles you need. Try the <a href="/frame/propose?region=9JyFCoKWkxnf8LWPh&amp;neededRoles=participant,mentor">embedded propose frame</a> for a simple role selection or <a href="/groups/propose?region=9JyFCoKWkxnf8LWPh">group proposals</a> to see how groups can define their own roles.</li>
  <li><b>Find a group:</b> Explore <a href="/?region=9JyFCoKWkxnf8LWPh#:~:text=Looking%20for%20mentors">groups looking for mentors</a>.</li>
  <li><b>Create a event:</b> See how groups can define their own roles with <a href="/groups/propose?region=9JyFCoKWkxnf8LWPh">group proposals</a>.</li>
  <li><b>Explore the data:</b> Access the <a href="/api/0/json/groups?region=9JyFCoKWkxnf8LWPh">group list as JSON</a> for integration in other systems.</li>
</ul>

<h4>Featured features</h4>
<ul>
  <li><b>Mentor and host matching</b> – People can offer their support as mentors or hosts, while groups can make these needs visible.</li>
  <li><b>Custom group roles</b> – Groups can define their own roles and responsibilities, adapting their structure to their needs.</li>
  <li><b>Repeating events</b> – Create recurring events instead of entering every occurrence separately.</li>
  <li><b>Calendar subscriptions</b> – Subscribe to event calendars from <a href="/profile#my-events">profile</a> and keep track of upcoming activities in any calendar app.</li>
  <li><b>JSON API</b> – Read events, groups, venues and more as structured data through the <a href="https://gitlab.com/Openki/Openki/-/wikis/JSON-API">JSON API</a>.</li>
</ul>

<h4>Roles configuration</h4>
<p>The Learning region defines four roles:</p>
<ul>
  <li><code>participant</code> – Default role for people joining a learning activity.</li>
  <li><code>mentor</code> – People offering knowledge, guidance or teaching.</li>
  <li><code>host</code> – People providing a venue or hosting an activity.</li>
  <li><code>team</code> – Coordination team with additional communication and management capabilities.</li>
</ul>

<p>The coordination team has its own chat, receives notifications about group activity and can manage groups and discussions.</p>

<p>Additionally, <code>allowUserCustomRoleCreation: true</code> allows groups to define their own roles and distribute responsibilities among members.</p>

<p>See the <a href="https://gitlab.com/Openki/Openki/-/wikis/Roles">Roles documentation</a> for details.</p>

<h4>Configuration</h4>
<p>The region configuration combines the roles above with a dashboard that highlights:</p>
<ul>
  <li>Groups and events a user is involved in.</li>
  <li>Recent group activities and upcoming events.</li>
  <li>New learning proposals.</li>
  <li>Groups looking for mentors or venues.</li>
  <li>An interactive event map.</li>
  <li>...</li>
</ul>

<p>The dashboard/landing page is highly customizable. Have a look at the <a href="https://gitlab.com/Openki/Openki/-/wikis/Dashboard-Settings">settings page</a> to see what’s possible.</p>

<h4>Further documentation</h4>
<ul>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Roles">Roles and permissions</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Dashboard-Settings">Dashboard settings</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/JSON-API">JSON API</a></li>
</ul>

<p>The complete example configuration is available in <a href="https://gitlab.com/Openki/Openki/-/blob/dev/imports/api/fixtures/regions/data.jsonc#:~:text=Learning">/fixtures/regions/data.jsonc</a>.</p>
`,
    image: "groups/image/details/6f77c440138bc295e8786851.png",
    roles: ["team", "participant"],
    members: [
      { user: "Kopf", roles: ["team"] },
      { user: "greg", roles: ["participant"] },
    ],
    region: "Learning Region",
  },
  {
    _id: "bF3sLqYwCn8TjVmkA",
    name: "Infos about this Tenants Region",
    tags: [],
    organizations: ["Openki"],
    createdby: "Kopf",
    description: `
<p>The <b>Tenants</b> region demonstrates how Openki can be used within an institution. A tenant provides a private organizational space where regions and their content are only visible to authenticated users with access.</p>

<p>Regions can represent different departments, locations or activities within an institution. This makes Openki suitable as an internal platform for organizing events, coordinating activities and sharing information.</p>

<h4>Try it out</h4>

<p>The demo can be explored by logging in with the user <b>Kopf</b>.</p>

<ul>
  <li><b>Tenant overview:</b> Explore <a href="/tenant/a609f447ba?region=MPKEnGGC8T9XyCCRG">tenant management</a>, its regions and members, and how administrators can invite new users.</li>
</ul>

<h4>Featured features</h4>

<ul>
  <li><b>Tenant management and invitations</b> – Create a private space for an institution, manage administrators and members, and invite people by email or shareable invitation links. New users can create an account when joining.</li>
  <li><b>Private regions</b> – Use regions as organizational units within a tenant. Each region can have its own settings, dashboard, roles and activities while remaining accessible only to tenant members.</li>
</ul>

<h4>Configuration</h4>

<p>The Tenants example demonstrates three levels of organization:</p>

<ul>
  <li><b>Tenant:</b> The private environment for an institution, including membership and invitations.</li>
  <li><b>Region:</b> An organizational unit within the tenant, with its own settings and dashboard.</li>
  <li><b>Groups and events:</b> The activities organized by members within these regions.</li>
</ul>

<h4>Further documentation</h4>

<ul>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/tenants">Tenants – management and invitations</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Region-Settings">Region settings</a></li>
</ul>

<p>The complete example configuration is available in <a href="https://gitlab.com/Openki/Openki/-/blob/dev/imports/api/fixtures/regions/data.jsonc#:~:text=Tenants">/fixtures/regions/data.jsonc</a>.</p>
`,
    image: "groups/image/details/6f77c440138bc295e8786851.png",
    roles: ["team", "participant"],
    members: [
      { user: "Kopf", roles: ["team"] },
      { user: "greg", roles: ["participant"] },
    ],
    region: "Tenants Region",
  },
  {
    _id: "xD9pQrHnGw4ZcBtye",
    name: "Infos about this Festival-Calendar Region",
    tags: [],
    organizations: ["Openki"],
    createdby: "Kopf",
    description: `
<p>The <b>Festival-Calendar</b> region demonstrates how Openki can be used as a flexible public event calendar. It supports different event formats, flexible registration options and multiple ways to present upcoming activities.</p>

<h4>Try it out</h4>

<ul>
  <li><b>Explore the calendar:</b> Browse the <a href="/?region=J6GDhEEvdmdSMzPPF">Festival-Calendar region</a> and its event dashboard.</li>
  <li><b>Create an event:</b> Try <a href="/events/create?region=J6GDhEEvdmdSMzPPF">creating a new event</a>.</li>
  <li><b>Timeline view:</b> Explore the <a href="/kiosk/timetable/?region=J6GDhEEvdmdSMzPPF">timetable kiosk</a>, designed for displaying events in a chronological overview.</li>
  <li><b>Event registration:</b> Open an event from the <a href="/calendar?region=J6GDhEEvdmdSMzPPF">calendar view</a> and try registering as a visitor, without creating an account.</li>
</ul>

<h4>Featured features</h4>

<ul>
  <li><b>Flexible calendar range</b> – Configure the calendar's starting date, for example to always show the current week.</li>
  <li><b>Visitor registration</b> – Allow participants to register for events without creating an Openki account.</li>
  <li><b>Flexible booking options</b> – Enable or disable registration, limit the number of available places, and allow bookings for multiple people.</li>
  <li><b>Dashboard</b> – Combine recent activities, an interactive event map and upcoming events in one overview.</li>
  <li><b>Timeline view</b> – Display events chronologically on shared screens, making it ideal for venues, public spaces and information displays.</li>
</ul>

<h4>Configuration</h4>

<p>The Festival-Calendar region uses <b>calendarStartDate</b> to make the calendar open at the beginning of a specific week, which is useful for example for a festival.</p>

<p>Its dashboard combines four modules:</p>

<ul>
  <li>Recent activities.</li>
  <li>An interactive event map.</li>
  <li>Events the current user has registered for.</li>
  <li>Upcoming public events.</li>
</ul>

<p>The region uses the event and participant without groups and the role system.</p>

<h4>Further documentation</h4>

<ul>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Kiosk">Infoscreens and kiosk views</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Kiosk/Timetable">Timetable view</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Region-Settings">Region settings</a></li>
</ul>

<p>The complete example configuration is available in <a href="https://gitlab.com/Openki/Openki/-/blob/dev/imports/api/fixtures/regions/data.jsonc#:~:text=Festival-Calendar%20(NHW)">/fixtures/regions/data.jsonc</a>.</p>
`,
    image: "groups/image/details/6f77c440138bc295e8786851.png",
    roles: [],
    members: [],
    region: "Festival-Calendar Region (NHW)",
  },
  {
    _id: "hM6kSuJvPf5XaQzli",
    name: "Infos about this Share-a-Skill Week Region",
    tags: [],
    organizations: ["Openki"],
    createdby: "Kopf",
    description: `
<p>The <b>Share-a-Skill Week</b> region demonstrates how Openki can bring a community-powered learning festival to life.</p>

<p>People share their skills by proposing free workshops, while local venues offer spaces and an organizing team brings everything together into a public program. From the first proposals in spring to participant registration in late summer and the festival in autumn, Openki supports the entire journey – from collecting ideas to publishing and sharing the program across websites and information screens.</p>

<h4>Try it out</h4>

<ul>
  <li><b>Propose an event:</b> Create a festival event using the <a href="/frame/propose?region=h4MnI3psRr8hSljk2&amp;setCreatorsRoles=team">embedded propose frame</a> eg. on a specific festival website. No participant or mentor selection is required.</li>
  <li><b>Explore the program:</b> Browse the <a href="/frame/program/?region=h4MnI3psRr8hSljk2&amp;lg=de&amp;count=400&amp;control=1&amp;hideCategories=1&amp;itembg=ffffff00&amp;filterOrganizations=6rSMTsSmXAj9rdPF6,Y6N5ymAtT8iH9NG2B,dmwtkos4TWYJ4pzPs,ZjdbyN3iRCyQTDmTG,oAKa3Es5T8piWAENg,b5N3to7cQpZgbdgMn,nakdPuAv53ezjcthr,5MiKEfwC8fyQLuPkp,42bNNenBx2Jbobm9r,2RYY82cFigyLs6etP,3rLCvz8TFLCwwcreF,dxQTANZsF6koGxqCW,Qxdoq84bqbwG3qvZk,BGKaKo49RKgbeAsNt,QeppkGZxMmihjbhZf,yJBGGe8K4Pb9ZLEoX,rscJDvWpSdoFNecXJ,F9aByF9suBzKEw5Wp,xRu2dnHG97ABFErJo">festival program</a>.</li>
  <li><b>View statistics:</b> Explore festival participation and activity through <a href="/stats?region=h4MnI3psRr8hSljk2">statistics</a>.</li>
  <li><b>Venue information screens:</b> See how events can be displayed on <a href="/kiosk/events/?region=h4MnI3psRr8hSljk2&amp;venue=xQ9aGZdCZ5ssEcAgH">kiosk screens</a> for a specific venue, eg. can be placed in the entrance of a venue on a touch screen.</li>
  <li><b>Mobile schedule:</b> Access the <a href="/api/0/xml/schedule?region=h4MnI3psRr8hSljk2&amp;limit=999">schedule XML</a> eg. with <a href="https://wilmer.gaa.st/main.php/giggity.html">Giggity</a>.</li>
</ul>

<h4>Featured features</h4>

<ul>
  <li><b>Festival-specific language</b> – Customize the interface language and terminology. For example, use a dedicated <code>de-zuerich-lernt</code> language variant to reflect the identity and vocabulary of the festival.</li>
  <li><b>Custom categories and fields</b> – Define festival-specific categories and collect additional information through custom fields on propose.</li>
  <li><b>Custom communication</b> – Adapt instructions, notification messages, role descriptions and even email content to the festival's needs.</li>
  <li><b>Simplified roles</b> – Restrict role selection to the coordination team instead of asking participants to choose between mentors and participants.</li>
  <li><b>Single events</b> – Organize a festival as individual events without requiring long-term group structures.</li>
  <li><b>Program integration</b> – Embed a filtered program view into an external website and choose the relevant time range.</li>
  <li><b>Venue organizations and info screens</b> – Organizations can represent festival venues. Their events can be displayed on information screens directly at the respective locations.</li>
  <li><b>Print-friendly descriptions</b> – Limit proposals description length to keep program texts concise and suitable for printed festival schedules.</li>
</ul>

<h4>Configuration</h4>

<p>The Share-a-Skill Week region demonstrates several festival-specific settings:</p>

<ul>
  <li><code>calendarStartDate</code> – Start the calendar view shortly before the festival begins.</li>
  <li><code>singleEvents: true</code> – Treat proposals as individual events rather than long-term groups.</li>
  <li><code>defaultTeamOrganizations</code> – Automatically assign the festival organization to new proposals.</li>
  <li><code>allowUserCustomRoleCreation: false</code> – Restrict custom role creation.</li>
  <li>A customized dashboard highlighting new proposals, recent activities and upcoming events.</li>
</ul>

<p>The region also uses a predefined coordination team that get edit rights to all proposals through the <code>defaultTeamOrganizations</code> setting.</p>

<h4>Further documentation</h4>

<ul>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Region-Settings">Region settings</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Categories">Category settings</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Dashboard-Settings">Dashboard settings</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Kiosk">Infoscreens and kiosk views</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/schedule-xml">Schedule XML and Giggity integration</a></li>
</ul>

<p>The complete example configuration is available in <a href="https://gitlab.com/Openki/Openki/-/blob/dev/imports/api/fixtures/regions/data.jsonc#:~:text=Share-a-Skill%20Week%20(ZL)">/fixtures/regions/data.jsonc</a>.</p>
`,
    image: "groups/image/details/6f77c440138bc295e8786851.png",
    roles: ["team"],
    members: [
      { user: "Kopf", roles: ["team"] },
      { user: "greg", roles: ["participant"] },
    ],
    region: "Share-a-Skill Week Region (ZL)",
  },
  {
    _id: "wRn2BtCxKd8YqFsom",
    name: "Infos about this Projects Region",
    tags: [],
    organizations: ["Openki"],
    createdby: "Kopf",
    description: `
<p>The <b>Projects</b> region demonstrates how Openki can support collaborative projects. People can contribute different skills, take on specific responsibilities and organize their work together.</p>

<h4>Try it out</h4>

<ul>
  <li><b>Propose a project:</b> <a href="/groups/propose?region=5JyFCoKwkxnf8LWoh">Create a project</a> and explore the available roles.</li>
  <li><b>Interactive screens:</b> Explore the <a href="/kiosk/dashboard/?region=5JyFCoKwkxnf8LWoh&amp;organization=326fa805ff">interactive dashboard</a> and the <a href="/kiosk/rummage/?region=5JyFCoKwkxnf8LWoh&amp;teamOrganization=cc1165e5ed&amp;linkedOrganizations=8ee1026b59,4154e3f1be">Rummage kiosk</a> for organizations.</li>
  <li><b>Explore organizations:</b> <a href="/organization/create">Create an organization</a> and see how organizations can structure, coordinate and present projects. (Must be logged in)</li>
  <li><b>Group chat:</b> Take a look at the <a href="/group/b60d87d88a/science-festival-installation-builders?region=5JyFCoKwkxnf8LWoh&amp;select=discussions">chat</a> to see how projects coordinate. (Must be logged in eg. as user "QuantumKite") Only member of a specific role (here team) can see the chat.</li>
</ul>

<h4>Featured features</h4>

<ul>
  <li><b>Configurable roles</b> – Define roles that reflect the different contributions needed in a project. This example includes facilitators, builders, researchers, editors and organizers.</li>
  <li><b>Group templates</b> – When proposing a project, users choose the type of project (exhibition, research project, garden project, campaign or app development) and it starts with the matching roles.</li>
  <li><b>Organizations</b> – Use organizations to structure projects, coordinate teams, categorize activities and add custom fields to project proposals.</li>
  <li><b>Configurable dashboards</b> – Customize landing pages for regions and organizations by combining modules such as project lists, events and maps.</li>
  <li><b>Interactive screens</b> – Make Openki accessible on shared touchscreens. The dashboard provides an overview, while Rummage offers an interactive way to discover and join projects.</li>
</ul>

<h4>Configuration</h4>

<p>The Projects region demonstrates how roles can be customized, including their names, descriptions, icons and translations. Roles can be offered when proposing a project or used to find people with specific skills.</p>

<p>Organizations provide an additional organizational layer. They can coordinate projects, manage members, define custom fields and have their own individually configured dashboard.</p>

<p>Dashboards are assembled from configurable modules and queries. This allows each region or organization to present exactly the information relevant to its community.</p>

<p>Interactive screens provide two additional ways to access this information:</p>

<ul>
  <li><b>Dashboard:</b> A touch-friendly overview of projects and activities.</li>
  <li><b>Rummage:</b> An interactive discovery interface for browsing and joining projects.</li>
</ul>

<h4>Further documentation</h4>

<ul>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Roles">Roles and permissions</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Organization-Settings">Organization settings</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Dashboard-Settings">Dashboard settings</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Kiosk2">Interactive screens</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/kiosk/rummage">Rummage kiosk</a></li>
</ul>

<p>The complete example configuration is available in <a href="https://gitlab.com/Openki/Openki/-/blob/dev/imports/api/fixtures/regions/data.jsonc#:~:text=Projects">/fixtures/regions/data.jsonc</a>.</p>
`,
    image: "groups/image/details/6f77c440138bc295e8786851.png",
    roles: ["team", "participant"],
    members: [
      { user: "Kopf", roles: ["team"] },
      { user: "greg", roles: ["participant"] },
    ],
    region: "Projects Region",
  },
  {
    _id: "qZ8mTvRc5XnWk2LbJ",
    name: "Infos about this Selforganized Conference Region",
    tags: [],
    organizations: ["Openki"],
    createdby: "Kopf",
    description: `
<p><b>Ideas in Motion – An Openki-powered Unconference</b></p>

<p>The <b>Selforganized Conference</b> demonstrates how Openki can support an unconference where participants collaboratively create the program.</p>

<p>Unlike a traditional BarCamp or Open Space, the process starts well before the conference. Participants can propose ideas, express interest, connect with others and start organizing sessions together. Happenings emerge collaboratively as people join proposals, take on organizational roles and agree on a time and place.</p>

<p>The result is a living conference program shaped by its participants.</p>

<h4>Try it out</h4>

<ul>
  <li><b>Propose a session:</b> Create a new proposal using the <a href="/frame/propose?region=SoC7nfpk9QmWd2xrq">embedded propose frame</a>.</li>
  <li><b>Explore proposals:</b> Browse the <a href="/frame/grouplist?region=SoC7nfpk9QmWd2xrq">embedded group list</a> to discover ideas and find sessions to join.</li>
  <li><b>Explore the calendar:</b> Integrate the <a href="/frame/calendar?region=SoC7nfpk9QmWd2xrq">calendar view</a> into a conference website.</li>
  <li><b>Conference timetable:</b> Display the <a href="/kiosk/timetable?region=SoC7nfpk9QmWd2xrq">interactive timetable</a> to help participants navigate the conference.</li>
  <li><b>Explore the data:</b> Access the <a href="/api/0/json/events?region=SoC7nfpk9QmWd2xrq">event list as JSON</a>.</li>
  <li><b>Mobile schedule:</b> Export the program in <a href="/api/0/xml/schedule?region=SoC7nfpk9QmWd2xrq">Giggity-compatible schedule XML</a>.</li>
</ul>

<h4>Featured features</h4>

<ul>
  <li><b>Collaborative program creation</b> – Participants propose sessions in advance, express interest and join the organization of emerging ideas. Sessions develop through collaboration rather than being defined by a central program committee.</li>
  <li><b>Flexible roles</b> – Participants can take on organizational responsibilities, such as facilitating or hosting a session, without requiring a fixed organizational structure.</li>
  <li><b>Session templates</b> – When proposing a session, users choose the type of session (workshop, discussion circle or talk) and the session starts with the matching roles, such as facilitator, host or documenter.</li>
  <li><b>Custom fields</b> – Collect additional information with conference-specific fields on proposals, adapting the submission process to the event.</li>
  <li><b>Website integration</b> – Embed group lists and calendar views into the conference website using Openki's iframe frames.</li>
  <li><b>Interactive conference timetable</b> – Display the evolving program on information screens throughout the venue, helping participants find sessions and navigate the conference.</li>
  <li><b>Custom venue maps</b> – Use a dedicated conference map to show rooms, locations and session venues.</li>
  <li><b>Multiple data exports</b> – Provide the program as schedule XML for mobile schedule apps such as Giggity, or use the read-only <a href="https://gitlab.com/Openki/Openki/-/wikis/JSON-API">JSON API</a> to transfer conference data into other systems.</li>
</ul>

<h4>How it works</h4>

<p>The conference uses individual events (<code>singleEvents</code>) instead of long-term groups.</p>

<ol>
  <li>Participants propose ideas for sessions.</li>
  <li>Others express interest and join the proposals.</li>
  <li>Participants take on organizational roles and collaborate on the session.</li>
  <li>The group agrees on a time and venue.</li>
  <li>The resulting events become part of the conference program and are published through the website, timetable screens and external integrations.</li>
</ol>

<p>This allows the program to evolve continuously, from the first ideas to the actual conference schedule.</p>

<h4>Further documentation</h4>

<ul>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/JSON-API">JSON API</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Kiosk">Kiosk and information screens</a></li>
  <li><a href="https://gitlab.com/Openki/Openki/-/wikis/Region-Settings">Region settings</a></li>
</ul>

<p>The complete example configuration is available in <a href="https://gitlab.com/Openki/Openki/-/blob/dev/imports/api/fixtures/regions/data.jsonc#:~:text=Selforganized%20Conference">/fixtures/regions/data.jsonc</a>.</p>
`,
    image: "groups/image/details/6f77c440138bc295e8786851.png",
    roles: ["team", "participant"],
    members: [
      { user: "Kopf", roles: ["team"] },
      { user: "greg", roles: ["participant"] },
    ],
    region: "Selforganized Conference Region",
  },
] as const satisfies FixtureGroup[];
