// Strukturierte Inhalte fuer die FC-Haddeby-Site.
// Platzhalter-Daten gemaess design-reference/. Vor dem Live-Gang durch echte
// Vereinsdaten ersetzen (Spieler, Sponsoren, Projektsummen, Jahreszahlen).

export const club = {
  name: 'FC Haddeby 04',
  founded: 1906,
  fusion: 2004,
  location: 'Fahrdorf',
  region: 'Schleswig / Haithabu',
  email: 'kontakt@fc-haddeby.de',
  phone: '+49 4621 000000',
  address: {
    street: 'Am Sportplatz 1',
    zip: '24857',
    city: 'Fahrdorf',
  },
  trainingTimes: [
    { team: 'Erste & Zweite', day: 'Dienstag', time: '18:30' },
    { team: 'Erste & Zweite', day: 'Donnerstag', time: '19:00' },
    { team: 'A-/B-Jugend', day: 'Montag', time: '17:30' },
    { team: 'A-/B-Jugend', day: 'Mittwoch', time: '17:30' },
    { team: 'Frauen', day: 'Mittwoch', time: '19:00' },
  ],
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
  ],
  slogan: 'Verwurzelt in Haithabu seit 1906',
}

export const nextMatch = {
  date: 'Samstag, 24. Mai 2026',
  shortDate: '24. Mai',
  kickoff: '19:00 Uhr',
  iso: '2026-05-24T19:00:00',
  opponent: 'TSV Musterstadt',
  location: 'Sportplatz Fahrdorf',
  street: 'Am Sportplatz 1',
  city: '24857 Fahrdorf',
  league: 'Kreisklasse Nord',
  type: 'Heimspiel',
  weather: { temp: '13°', condition: 'Bewölkt · Flutlicht' },
}

export const lastResults = [
  { date: '17. Mai 2026', home: 'FC Haddeby 04', away: 'SG Schleidörfer', score: '3 : 1', result: 'sieg' },
  { date: '10. Mai 2026', home: 'TSV Schleswig', away: 'FC Haddeby 04', score: '2 : 2', result: 'remis' },
  { date: '03. Mai 2026', home: 'FC Haddeby 04', away: 'Husumer SV', score: '1 : 0', result: 'sieg' },
  { date: '26. April 2026', home: 'SV Selk', away: 'FC Haddeby 04', score: '0 : 4', result: 'sieg' },
  { date: '19. April 2026', home: 'FC Haddeby 04', away: 'TuS Jübek', score: '1 : 2', result: 'niederlage' },
]

export const upcomingFixtures = [
  { date: '24. Mai 2026', home: 'FC Haddeby 04', away: 'TSV Musterstadt', kickoff: '19:00', venue: 'Fahrdorf' },
  { date: '31. Mai 2026', home: 'SV Treia', away: 'FC Haddeby 04', kickoff: '15:00', venue: 'Treia' },
  { date: '07. Juni 2026', home: 'FC Haddeby 04', away: 'TSV Schleswig II', kickoff: '15:00', venue: 'Fahrdorf' },
  { date: '14. Juni 2026', home: 'Kropper SV', away: 'FC Haddeby 04', kickoff: '15:00', venue: 'Kropp' },
  { date: '21. Juni 2026', home: 'FC Haddeby 04', away: 'Eckernförder SV', kickoff: '17:00', venue: 'Fahrdorf' },
]

export const leagueTable = [
  { rank: 1, team: 'TSV Schleswig', games: 22, points: 51, diff: '+34' },
  { rank: 2, team: 'Husumer SV', games: 22, points: 47, diff: '+22' },
  { rank: 3, team: 'FC Haddeby 04', games: 22, points: 42, diff: '+18', highlight: true },
  { rank: 4, team: 'TSV Musterstadt', games: 22, points: 38, diff: '+9' },
  { rank: 5, team: 'SV Treia', games: 22, points: 35, diff: '+5' },
  { rank: 6, team: 'Kropper SV', games: 22, points: 30, diff: '−2' },
  { rank: 7, team: 'TuS Jübek', games: 22, points: 27, diff: '−7' },
  { rank: 8, team: 'SG Schleidörfer', games: 22, points: 24, diff: '−12' },
  { rank: 9, team: 'SV Selk', games: 22, points: 19, diff: '−24' },
  { rank: 10, team: 'Eckernförder SV', games: 22, points: 14, diff: '−43' },
]

export const teams = [
  { id: 'herren-1', label: '1. Herren', league: 'Kreisklasse Nord' },
  { id: 'herren-2', label: '2. Herren', league: 'Kreisklasse C' },
  { id: 'a-jugend',  label: 'A-Jugend',  league: 'Kreisliga U19' },
  { id: 'b-jugend',  label: 'B-Jugend',  league: 'Kreisliga U17' },
  { id: 'frauen',    label: 'Frauen',    league: 'Kreisliga Nord' },
]

// Spieler je Team. Einheitliche Card-Struktur: alle gleich gross.
export const playersByTeam = {
  'herren-1': [
    { name: 'Lukas Petersen', role: 'Torwart', number: 1, initials: 'LP' },
    { name: 'Jonas Nielsen', role: 'Innenverteidiger', number: 4, initials: 'JN' },
    { name: 'Hauke Sönnichsen', role: 'Innenverteidiger', number: 5, initials: 'HS' },
    { name: 'Finn-Jip Jacobsen', role: 'Außenverteidiger', number: 22, initials: 'FJ' },
    { name: 'Mads Larsen', role: 'Mittelfeld', number: 8, initials: 'ML' },
    { name: 'Tjark Behrens', role: 'Mittelfeld', number: 6, initials: 'TB' },
    { name: 'Henrik Nissen', role: 'Außenbahn', number: 11, initials: 'HN' },
    { name: 'Timo Brauer', role: 'Mittelstürmer', number: 9, initials: 'TB' },
  ],
  'herren-2': [
    { name: 'Sönke Dethlefsen', role: 'Torwart', number: 1, initials: 'SD' },
    { name: 'Bjarne Carstens', role: 'Verteidigung', number: 3, initials: 'BC' },
    { name: 'Malte Hansen', role: 'Mittelfeld', number: 7, initials: 'MH' },
    { name: 'Ole Jürgens', role: 'Sturm', number: 9, initials: 'OJ' },
  ],
  'a-jugend': [
    { name: 'Jannik Brodersen', role: 'Torwart', number: 1, initials: 'JB' },
    { name: 'Niklas Petersen', role: 'Verteidigung', number: 4, initials: 'NP' },
    { name: 'Levi Andresen', role: 'Mittelfeld', number: 8, initials: 'LA' },
  ],
  'b-jugend': [
    { name: 'Mika Sörensen', role: 'Mittelfeld', number: 6, initials: 'MS' },
    { name: 'Felix Carstens', role: 'Sturm', number: 9, initials: 'FC' },
  ],
  'frauen': [
    { name: 'Lena Hagemann', role: 'Mittelfeld', number: 10, initials: 'LH' },
    { name: 'Marit Christiansen', role: 'Verteidigung', number: 4, initials: 'MC' },
    { name: 'Anna Petersen', role: 'Sturm', number: 9, initials: 'AP' },
  ],
}

// Trainerteam je Mannschaft.
export const trainersByTeam = {
  'herren-1': [
    { name: 'Sven Lorenzen', role: 'Cheftrainer', initials: 'SL' },
    { name: 'Knut Eriksen', role: 'Co-Trainer', initials: 'KE' },
  ],
  'herren-2': [
    { name: 'Knut Eriksen', role: 'Trainer', initials: 'KE' },
  ],
  'a-jugend': [
    { name: 'Mareike Sönnichsen', role: 'Trainerin', initials: 'MS' },
  ],
  'b-jugend': [
    { name: 'Tjark Behrens', role: 'Trainer', initials: 'TB' },
  ],
  'frauen': [
    { name: 'Lena Hagemann', role: 'Spielertrainerin', initials: 'LH' },
  ],
}

export const teamHighlights = [
  { value: '32', label: 'Spieler im Kader' },
  { value: '5', label: 'Mannschaften' },
  { value: '11', label: 'Trainerinnen & Trainer' },
]

export const sponsors = {
  main: {
    name: 'Nordwerk',
    eyebrow: 'Hauptpartner',
    impact:
      'Nordwerk steht für nachhaltige Energie und ist seit 2019 Hauptpartner. Mit jeder Saison ermöglicht uns die Partnerschaft moderne Trikots, Trainingsausstattung und Flutlicht-Stunden.',
    monogram: 'NW',
  },
  premium: [
    {
      name: 'AMSA',
      monogram: 'AM',
      tag: 'Logistik',
      impact: 'AMSA bringt uns zu Auswärtsspielen — Bus, Diesel, Kabinenboxen.',
    },
    {
      name: 'Bauzentrum Haddeby',
      monogram: 'BH',
      tag: 'Infrastruktur',
      impact: 'Stand bei jedem Vereinsheim-Umbau zur Seite. Material zum Selbstkostenpreis.',
    },
    {
      name: 'Autohaus Fjord',
      monogram: 'AF',
      tag: 'Mobilität',
      impact: 'Stellt zwei Mannschaftsbusse und unterstützt die Jugend-Auswärtsfahrten.',
    },
  ],
  engagement: [
    {
      name: 'Förderkreis Nord',
      monogram: 'FN',
      tag: 'Vereinsleben',
      impact: 'Trägt die Kosten für unsere Spieltagskasse, Bratwurst und Vereinsabende.',
    },
    {
      name: 'Küstengold',
      monogram: 'KG',
      tag: 'Versorgung',
      impact: 'Liefert Getränke und Kabinen-Verpflegung — auch bei Nachtspielen.',
    },
    {
      name: 'Bäckerei Lornsen',
      monogram: 'BL',
      tag: 'Spieltag',
      impact: 'Versorgt Mannschaft und Helferteam vor jedem Heimspiel.',
    },
  ],
  promises: [
    'Sichtbar im Stadion und auf jedem Trikot.',
    'Konkrete Wirkung — kein Logo-Friedhof.',
    'Persönliche Begleitung über die ganze Saison.',
  ],
}

// Ansprechpartner Foerderakquise
export const partnerContact = {
  name: 'Henning Carstens',
  role: '1. Vorsitzender · Förderakquise',
  initials: 'HC',
  email: 'foerderer@fc-haddeby.de',
  phone: '+49 4621 000001',
}

export const projects = [
  {
    id: 'jugendtore',
    name: 'Neue Jugendtore',
    category: 'Trainingsbetrieb',
    status: 'aktiv',
    raised: 4380,
    goal: 9500,
    nextMilestone: 'Aluminium-Rahmen für die F-Jugend',
    impact: 'Vier neue Tore für sichere Jugend-Trainings auf Platz 2.',
  },
  {
    id: 'spieltagskamera',
    name: 'Spieltagskamera',
    category: 'Spieltag & Medien',
    status: 'aktiv',
    raised: 2640,
    goal: 6200,
    nextMilestone: 'Stativ und Mikrofon-Set',
    impact: 'Jedes Heimspiel wird für Fans und Familien live aufgezeichnet.',
  },
  {
    id: 'vereinsheim',
    name: 'Vereinsheim modernisieren',
    category: 'Infrastruktur',
    status: 'aktiv',
    raised: 6800,
    goal: 18000,
    nextMilestone: 'Neue Küchenzeile und Theke',
    impact: 'Mehr Platz für Versammlungen, Jugendarbeit und Spieltagsabende.',
  },
  {
    id: 'trainingsmaterial',
    name: 'Trainingsmaterial',
    category: 'Trainingsbetrieb',
    status: 'aktiv',
    raised: 2100,
    goal: 3400,
    nextMilestone: 'Hütchen, Bälle, Markierungen für jede Mannschaft',
    impact: 'Das Fundament jeder Trainingseinheit — geht zuerst kaputt, kostet trotzdem.',
  },
]

export const completedProjects = [
  {
    name: 'Neue Trikots Erste',
    category: 'Spielbetrieb',
    finalAmount: 4200,
    completed: 'Saison 2024/25',
    summary: 'Komplett-Set für Heim und Auswärts, finanziert in vier Wochen.',
  },
  {
    name: 'Bewässerung Platz 1',
    category: 'Infrastruktur',
    finalAmount: 7800,
    completed: 'Sommer 2024',
    summary: 'Automatische Bewässerung — Platz übersteht jetzt jeden Sommer.',
  },
  {
    name: 'Tribünen-Sanierung',
    category: 'Infrastruktur',
    finalAmount: 5600,
    completed: 'Frühjahr 2024',
    summary: 'Neue Holzbänke und Geländer auf der Stehtribüne.',
  },
  {
    name: 'Jugend-Turniertag',
    category: 'Vereinsleben',
    finalAmount: 1100,
    completed: 'Herbst 2023',
    summary: 'Sechs Mannschaften, ein ganzer Tag — bezahlt durch Förderer.',
  },
  {
    name: 'Erste-Hilfe-Ausstattung',
    category: 'Spielbetrieb',
    finalAmount: 950,
    completed: 'Sommer 2023',
    summary: 'AED-Gerät und Verbandsmaterial für jede Heimmannschaft.',
  },
  {
    name: 'Online-Stream Pilotjahr',
    category: 'Spieltag & Medien',
    finalAmount: 2200,
    completed: 'Saison 2022/23',
    summary: 'Erstes Jahr Live-Übertragung — heute fester Bestandteil.',
  },
]

export const projectStats = [
  { value: '4', label: 'Projekte aktiv' },
  { value: '6', label: 'Abgeschlossen' },
  { value: '187', label: 'Unterstützer' },
  { value: '15.920 €', label: 'Bereits gesammelt' },
]

export const timeline = [
  {
    year: '1906',
    title: 'Gründung.',
    text: 'Erster Sportverein im Bereich Haddeby. Männer aus dem Dorf trainieren auf einer Wiese am Selker Noor.',
  },
  {
    year: '1923',
    title: 'Erstes Mannschaftsfoto.',
    text: 'Erste Jugendabteilung. Das Vereinsleben wird Teil des Dorfalltags.',
  },
  {
    year: '1949',
    title: 'Wiederaufbau.',
    text: 'Nach dem Krieg gründet sich der Verein neu. Die Wikingerlinde wird gepflanzt — sie steht heute noch.',
  },
  {
    year: '2004',
    title: 'Die Fusion.',
    text: 'Aus zwei Vereinen am Haithabu-Ufer wird der FC Haddeby 04. Neue Farben, gemeinsame Wurzeln.',
    featured: true,
  },
  {
    year: '2010',
    title: 'Neuer Sportplatz Fahrdorf.',
    text: 'Umzug auf das neue Gelände. Über 600 Zuschauer beim Eröffnungsspiel — bis heute Rekord.',
  },
  {
    year: '2017',
    title: 'Aufbau Jugendarbeit.',
    text: 'Erstes vollständig ehrenamtlich geführtes Vereinsjahr. Vorstand, Trainer, Platzwarte — alle aus dem Dorf.',
  },
  {
    year: 'Heute',
    title: 'Fünf Mannschaften.',
    text: 'Goldgelb, Navy und der Anker von Haithabu. Eine Identität, ein Ort, ein Verein.',
  },
]

export const clubStats = [
  { value: '119', label: 'Jahre Geschichte' },
  { value: '5', label: 'Mannschaften' },
  { value: '32', label: 'Aktive Spieler' },
  { value: '187', label: 'Förderer' },
]

// Drei Werte — kurze Form fuer die Startseite
export const values = [
  {
    title: 'Verwurzelt.',
    text: 'Wir spielen für die Menschen, die uns hier kennen. Unser Platz ist mehr als ein Rasen — er gehört zum Dorf.',
  },
  {
    title: 'Ehrlich.',
    text: 'Wir reden nicht über uns. Wir trainieren, helfen, bauen und gewinnen oder verlieren mit Haltung.',
  },
  {
    title: 'Zusammen.',
    text: 'Vom Bambini bis zur Ersten: Eine Kabine, eine Geschichte. Niemand spielt alleine.',
  },
]

// Drei Werte — laengere Form fuer /verein
export const valuesLong = [
  {
    title: 'Verwurzelt.',
    text: 'Wir spielen für die Menschen, die uns hier kennen. Unser Platz ist mehr als ein Rasen — er gehört zum Dorf.',
    examples: [
      'Trikotabend bei der Bäckerei nebenan, jeden Saisonstart.',
      'Kabinensanierung in Eigenleistung — Vorstand, Trainer, Helfer.',
      'Wikingerlinde am Spielfeldrand. Steht seit 1949.',
    ],
  },
  {
    title: 'Ehrlich.',
    text: 'Wir reden nicht über uns. Wir trainieren, helfen, bauen und gewinnen oder verlieren mit Haltung.',
    examples: [
      'Kein Gerede über Aufstiege, die wir nicht halten können.',
      'Kein Förderpaket aus der Schublade — jedes Gespräch persönlich.',
      'Niederlagen werden in der Kabine besprochen, nicht im Internet.',
    ],
  },
  {
    title: 'Zusammen.',
    text: 'Vom Bambini bis zur Ersten: Eine Kabine, eine Geschichte. Niemand spielt alleine.',
    examples: [
      'Erste Mannschaft pfeift D-Jugendspiele, wenn Schiri ausfällt.',
      'Frauenmannschaft trainiert mit den Herren — gemeinsame Saisonvorbereitung.',
      'Jugend bei den Heimspielen am Einlauf, an der Theke, an der Spieltagskasse.',
    ],
  },
]

// Mitmachen-Pfade auf der Startseite
export const pathways = [
  {
    title: 'Spieler werden',
    text: 'Probetraining unverbindlich, jederzeit. Egal ob alte Garde oder neue Schuhe.',
    cta: 'Probetraining vereinbaren',
    href: '/kontakt#probetraining',
    accent: false,
  },
  {
    title: 'Förderer werden',
    text: 'Sichtbar im Stadion. Konkrete Wirkung. Keine Logo-Wand.',
    cta: 'Förderer werden',
    href: '/foerderer',
    accent: true,
  },
  {
    title: 'Spieltag besuchen',
    text: 'Heimspiel an der Schlei. Flutlicht, Bratwurst, ehrlicher Fußball.',
    cta: 'Spielplan ansehen',
    href: '/spieltag',
    accent: false,
  },
]

// Foerderer-werden Conversion
export const partnerBenefits = [
  {
    eyebrow: '01',
    title: 'Sichtbar im Stadion',
    text: 'Bandenwerbung, Flutlicht, Trikot-Print, Spieltags-Lautsprecher.',
  },
  {
    eyebrow: '02',
    title: 'Konkrete Wirkung',
    text: 'Jedes Förderpaket landet in einem konkreten Projekt — keine Streumittel.',
  },
  {
    eyebrow: '03',
    title: 'Persönliche Begleitung',
    text: 'Saisonübergreifender Ansprechpartner, gemeinsamer Saison-Auftakt.',
  },
]

export const board = [
  { name: 'Henning Carstens', role: '1. Vorsitzender', initials: 'HC' },
  { name: 'Mareike Sönnichsen', role: '2. Vorsitzende', initials: 'MS' },
  { name: 'Tjark Behrens', role: 'Kassenwart', initials: 'TB' },
  { name: 'Lena Hagemann', role: 'Jugendleitung', initials: 'LH' },
]

export const footerLinks = [
  { label: 'Spieltag', href: '/spieltag' },
  { label: 'Mannschaften', href: '/mannschaften' },
  { label: 'Förderer', href: '/foerderer' },
  { label: 'Projekte', href: '/projekte' },
  { label: 'Verein', href: '/verein' },
  { label: 'Kontakt', href: '/kontakt' },
]

// Anfahrtshinweise (Kontakt + Spieltag)
export const directions = [
  { mode: 'Auto', text: 'B76 Abfahrt Fahrdorf, Parkplatz hinterm Vereinsheim.' },
  { mode: 'Bus', text: 'Linie 4520 Schleswig–Fahrdorf, Haltestelle „Sportplatz".' },
  { mode: 'Rad', text: 'Schlei-Radweg bis Haithabu, dann 800 m durchs Dorf.' },
]
