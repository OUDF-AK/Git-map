/* ==========================================================================
   ATLAS OVERLAY DATA — Zeestromen, gyres, vulkanen, aardbevingen,
   gebergten, riviernamen, hoofdsteden en schaalniveaus voor landennamen.
   Open geografische referentiedata (coördinaten in [lon, lat]).
   ========================================================================== */
window.GEO_ATLAS_OVERLAYS = {
  currents: [
    // --- WARME ZEESTROMEN ---
    {
      id: 'gulf-stream',
      name: 'Golfstroom',
      type: 'warm',
      note: 'Voert warm tropisch water vanuit de Golf van Mexico naar de Noord-Atlantische Oceaan.',
      pts: [[-80, 26], [-74, 34], [-62, 39], [-48, 43], [-32, 47]]
    },
    {
      id: 'north-atlantic-drift',
      name: 'Noord-Atlantische Drift',
      type: 'warm',
      note: 'Verlengde van de Golfstroom; zorgt voor een zacht zeeklimaat in West-Europa en Noorwegen.',
      pts: [[-30, 48], [-15, 53], [-3, 59], [7, 65], [16, 70]]
    },
    {
      id: 'north-eq-atl',
      name: 'Noord-Equatoriale Stroom (Atl.)',
      type: 'warm',
      note: 'Gedreven door de noordoostpassaat richting het Caribisch gebied.',
      pts: [[-20, 14], [-35, 13], [-52, 14], [-66, 17]]
    },
    {
      id: 'south-eq-atl',
      name: 'Zuid-Equatoriale Stroom (Atl.)',
      type: 'warm',
      note: 'Stroming langs de evenaar richting de oostkust van Brazilië.',
      pts: [[8, -4], [-10, -4], [-25, -6], [-34, -8]]
    },
    {
      id: 'brazil-current',
      name: 'Braziliëstroom',
      type: 'warm',
      note: 'Warme zeestroom langs de zuidoostkust van Zuid-Amerika.',
      pts: [[-35, -10], [-38, -18], [-44, -27], [-50, -35]]
    },
    {
      id: 'kuroshio',
      name: 'Kuroshio (Japanstroom)',
      type: 'warm',
      note: 'Sterke warme zeestroom langs Taiwan en de oostkust van Japan.',
      pts: [[124, 18], [126, 25], [134, 31], [144, 36], [156, 39]]
    },
    {
      id: 'north-pacific',
      name: 'Noord-Pacifische Stroom',
      type: 'warm',
      note: 'Warme oostwaartse stroming over de noordelijke Grote Oceaan (westelijke helft).',
      pts: [[158, 39], [168, 41], [177, 42]]
    },
    {
      id: 'north-pacific-e',
      name: 'Noord-Pacifische Stroom',
      type: 'warm',
      note: 'Warme oostwaartse stroming richting Noord-Amerika (oostelijke helft).',
      pts: [[-177, 42], [-160, 43], [-142, 44], [-130, 43]]
    },
    {
      id: 'alaska-current',
      name: 'Alaskastroom',
      type: 'warm',
      note: 'Relatief warme tak langs de zuidkust van Alaska.',
      pts: [[-130, 46], [-136, 54], [-146, 59], [-156, 57]]
    },
    {
      id: 'east-australia',
      name: 'Oost-Australische Stroom',
      type: 'warm',
      note: 'Warme stroming langs het Groot Barrièrerif en de oostkust van Australië.',
      pts: [[155, -14], [155, -23], [153, -32], [152, -39]]
    },
    {
      id: 'agulhas',
      name: 'Agulhasstroom',
      type: 'warm',
      note: 'Krachtige warme zeestroom langs de zuidoostkust van Afrika.',
      pts: [[41, -18], [36, -26], [30, -33], [22, -36]]
    },
    {
      id: 'south-eq-ind',
      name: 'Zuid-Equatoriale Stroom (Ind.)',
      type: 'warm',
      note: 'Voert warm water westwaarts over de Indische Oceaan richting Afrika.',
      pts: [[105, -12], [86, -12], [68, -12], [52, -14]]
    },
    {
      id: 'north-eq-pac-w',
      name: 'Noord-Equatoriale Stroom (Pac.)',
      type: 'warm',
      note: 'Passaatgedreven warme stroming richting Zuidoost-Azië (westzijde).',
      pts: [[177, 13], [156, 13], [136, 13], [126, 15]]
    },
    {
      id: 'north-eq-pac-e',
      name: 'Noord-Equatoriale Stroom (Pac.)',
      type: 'warm',
      note: 'Passaatgedreven warme stroming weg van Midden-Amerika (oostzijde).',
      pts: [[-112, 13], [-136, 13], [-158, 13], [-177, 13]]
    },
    {
      id: 'south-eq-pac-w',
      name: 'Zuid-Equatoriale Stroom (Pac.)',
      type: 'warm',
      note: 'Warme westwaartse stroming langs de evenaar richting Australië (westzijde).',
      pts: [[177, -6], [164, -8], [154, -11]]
    },
    {
      id: 'south-eq-pac-e',
      name: 'Zuid-Equatoriale Stroom (Pac.)',
      type: 'warm',
      note: 'Warme westwaartse stroming langs de evenaar (oostzijde).',
      pts: [[-88, -5], [-115, -5], [-145, -5], [-177, -6]]
    },

    // --- KOUDE ZEESTROMEN ---
    {
      id: 'humboldt',
      name: 'Humboldtstroom (Perustroom)',
      type: 'cold',
      note: 'Koude zeestroom langs Chili en Peru; veroorzaakt droogte in de Atacamawoestijn.',
      pts: [[-76, -42], [-75, -30], [-74, -18], [-82, -7]]
    },
    {
      id: 'california',
      name: 'Californische Stroom',
      type: 'cold',
      note: 'Koude stroming langs de westkust van Noord-Amerika; geeft koel kustweer en mist.',
      pts: [[-129, 44], [-126, 36], [-121, 28], [-114, 21]]
    },
    {
      id: 'canary',
      name: 'Canarische Stroom',
      type: 'cold',
      note: 'Koude stroming langs Portugal en Noordwest-Afrika (Saharakust).',
      pts: [[-12, 42], [-14, 33], [-18, 24], [-21, 16]]
    },
    {
      id: 'benguela',
      name: 'Benguelastroom',
      type: 'cold',
      note: 'Koude stroming langs Namibië; draagt bij aan het ontstaan van de Namibwoestijn.',
      pts: [[15, -35], [12, -26], [10, -17], [8, -8]]
    },
    {
      id: 'labrador',
      name: 'Labradorstroom',
      type: 'cold',
      note: 'IJskoude poolstroom langs Labrador en Newfoundland; neemt ijsbergen mee.',
      pts: [[-62, 62], [-56, 54], [-51, 46], [-56, 41]]
    },
    {
      id: 'east-greenland',
      name: 'Oost-Groenlandstroom',
      type: 'cold',
      note: 'Koude poolstroom met drijfijs langs de oostkust van Groenland.',
      pts: [[-10, 76], [-18, 69], [-32, 64], [-42, 60]]
    },
    {
      id: 'oyashio',
      name: 'Oyashio',
      type: 'cold',
      note: 'Koude, voedselrijke stroming uit de Beringzee langs Noord-Japan.',
      pts: [[164, 56], [156, 49], [148, 43], [143, 38]]
    },
    {
      id: 'west-australia',
      name: 'West-Australische Stroom',
      type: 'cold',
      note: 'Koude stroming langs de westkust van Australië.',
      pts: [[109, -38], [111, -29], [110, -21], [107, -14]]
    },
    {
      id: 'acc-west',
      name: 'Westenwinddrift (Antarctische Circumpolaire Stroom)',
      type: 'cold',
      note: 'Grootste koude zeestroom op aarde rond Antarctica (westelijke helft).',
      pts: [[-175, -52], [-135, -54], [-95, -55], [-55, -57], [-15, -52]]
    },
    {
      id: 'acc-east',
      name: 'Westenwinddrift (Antarctische Circumpolaire Stroom)',
      type: 'cold',
      note: 'Grootste koude zeestroom op aarde rond Antarctica (oostelijke helft).',
      pts: [[-12, -52], [35, -50], [82, -50], [130, -52], [175, -52]]
    }
  ],

  gyres: [
    { name: 'Noord-Atlantische gyre', dir: '↻', lon: -42, lat: 28 },
    { name: 'Zuid-Atlantische gyre', dir: '↺', lon: -16, lat: -24 },
    { name: 'Noord-Pacifische gyre', dir: '↻', lon: -148, lat: 28 },
    { name: 'Zuid-Pacifische gyre', dir: '↺', lon: -122, lat: -26 },
    { name: 'Indische gyre', dir: '↺', lon: 76, lat: -24 }
  ],

  volcanoes: [
    { name: 'Mount Fuji', country: 'Japan', lon: 138.73, lat: 35.36, note: 'Stratovulkaan (3.776 m) bij Tokio op een subductiezone.' },
    { name: 'Sakurajima', country: 'Japan', lon: 130.66, lat: 31.59, note: 'Een van de actiefste vulkanen van Japan.' },
    { name: 'Merapi', country: 'Indonesië', lon: 110.45, lat: -7.54, note: 'Zeer actieve stratovulkaan op Java.' },
    { name: 'Krakatau', country: 'Indonesië', lon: 105.42, lat: -6.10, note: 'Beroemde eilandvulkaan tussen Java en Sumatra (uitbarsting 1883).' },
    { name: 'Tambora', country: 'Indonesië', lon: 118.0, lat: -8.25, note: 'Enorme uitbarsting in 1815 veroorzaakte wereldwijd afkoeling.' },
    { name: 'Pinatubo', country: 'Filipijnen', lon: 120.35, lat: 15.13, note: 'Krachtige uitbarsting in 1991 met aswolk tot in de stratosfeer.' },
    { name: 'Etna', country: 'Italië', lon: 14.99, lat: 37.75, note: 'Hoogste actieve vulkaan van Europa (± 3.350 m) op Sicilië.' },
    { name: 'Vesuvius', country: 'Italië', lon: 14.43, lat: 40.82, note: 'Vulkaan bij Napels, bekend van Pompeii (79 n.Chr.).' },
    { name: 'Stromboli', country: 'Italië', lon: 15.21, lat: 38.79, note: 'Vrijwel continu actieve vulkaan in de Tyrreense Zee.' },
    { name: 'Eyjafjallajökull', country: 'IJsland', lon: -19.62, lat: 63.63, note: 'Op de Mid-Atlantische Rug; legde in 2010 het Europese vliegverkeer stil.' },
    { name: 'Mount St. Helens', country: 'VS', lon: -122.19, lat: 46.20, note: 'Explosieve uitbarsting in 1980 door subductie van de Juan de Fucaplaat.' },
    { name: 'Kilauea', country: 'VS (Hawaï)', lon: -155.29, lat: 19.41, note: 'Actieve schildvulkaan boven een hotspot midden op de Pacifische plaat.' },
    { name: 'Popocatépetl', country: 'Mexico', lon: -98.62, lat: 19.02, note: 'Hoge actieve stratovulkaan (5.426 m) nabij Mexico-Stad.' },
    { name: 'Cotopaxi', country: 'Ecuador', lon: -78.44, lat: -0.68, note: 'Met sneeuw bedekte Andesvulkaan (5.897 m).' },
    { name: 'Villarrica', country: 'Chili', lon: -71.93, lat: -39.42, note: 'Een van de actiefste vulkanen van de zuidelijke Andes.' },
    { name: 'Nevado del Ruiz', country: 'Colombia', lon: -75.32, lat: 4.89, note: 'Modderstromen (lahars) verwoestten in 1985 de stad Armero.' },
    { name: 'Kilimanjaro', country: 'Tanzania', lon: 37.35, lat: -3.07, note: 'Hoogste berg van Afrika (5.895 m), ontstaan langs de Oost-Afrikaanse Slenk.' },
    { name: 'Nyiragongo', country: 'Congo (DRC)', lon: 29.25, lat: -1.52, note: 'Vulkaan met een groot, vloeibaar lavameer in de Oost-Afrikaanse Slenk.' },
    { name: 'Erta Ale', country: 'Ethiopië', lon: 40.67, lat: 13.60, note: 'Schildvulkaan met actief lavameer in de Afar-depressie.' },
    { name: 'Mount Ruapehu', country: 'Nieuw-Zeeland', lon: 175.56, lat: -39.28, note: 'Actieve stratovulkaan op het Noordereiland.' }
  ],

  earthquakes: [
    { name: 'Valdivia (Chili)', year: 1960, mag: '9,5', lon: -73.05, lat: -38.14, note: 'Zwaarste ooit gemeten aardbeving (subductie Nazcaplaat).' },
    { name: 'Maule (Chili)', year: 2010, mag: '8,8', lon: -72.9, lat: -35.9, note: 'Zware subductiebeving gevolgd door een tsunami.' },
    { name: 'Alaska', year: 1964, mag: '9,2', lon: -147.65, lat: 61.02, note: 'Zeer krachtige beving langs de Aleoetentrog.' },
    { name: 'Sumatra / Indische Oceaan', year: 2004, mag: '9,1', lon: 95.85, lat: 3.32, note: 'Veroorzaakte een verwoestende tsunami rond de Indische Oceaan.' },
    { name: 'Tohoku (Japan)', year: 2011, mag: '9,1', lon: 142.37, lat: 38.30, note: 'Zware zeebeving en tsunami bij Oost-Japan (Fukushima).' },
    { name: 'Kamtsjatka', year: 1952, mag: '9,0', lon: 159.8, lat: 52.6, note: 'Subductiebeving in het uiterste oosten van Rusland.' },
    { name: 'San Francisco', year: 1906, mag: '7,9', lon: -122.42, lat: 37.77, note: 'Langs de transforme San Andreasbreuk.' },
    { name: 'Mexico-Stad', year: 1985, mag: '8,0', lon: -102.5, lat: 18.2, note: 'Slappe meerbodem onder de stad versterkte de trillingen sterk.' },
    { name: 'Haïti', year: 2010, mag: '7,0', lon: -72.53, lat: 18.46, note: 'Grote schade door kwetsbare bebouwing en ondiep hypocentrum.' },
    { name: 'Turkije–Syrië', year: 2023, mag: '7,8', lon: 37.02, lat: 37.22, note: 'Zware schuifbeving langs de Oost-Anatolische breuk.' },
    { name: 'Nepal (Gorkha)', year: 2015, mag: '7,8', lon: 84.73, lat: 28.23, note: 'Gevolg van de botsing tussen de Indische en Euraziatische plaat.' },
    { name: 'Sichuan (China)', year: 2008, mag: '7,9', lon: 103.32, lat: 31.0, note: 'Zware beving aan de rand van het Tibetaans Plateau.' },
    { name: 'Christchurch', year: 2011, mag: '6,2', lon: 172.7, lat: -43.58, note: 'Ondiepe beving vlak onder de stad in Nieuw-Zeeland.' },
    { name: 'Lissabon', year: 1755, mag: '8,5', lon: -10.5, lat: 36.0, note: 'Historische zeebeving gevolgd door tsunami en stadsbrand.' }
  ],

  mountainRanges: [
    { name: 'ROCKY MOUNTAINS', lon: -112, lat: 47, rot: 56, tier: 1 },
    { name: 'ANDES', lon: -70, lat: -22, rot: 82, tier: 1 },
    { name: 'ALPEN', lon: 10.5, lat: 46.8, rot: -10, tier: 1 },
    { name: 'HIMALAYA', lon: 86, lat: 29.5, rot: 14, tier: 1 },
    { name: 'TIBETAANS PLATEAU', lon: 89, lat: 34.5, rot: 0, tier: 1 },
    { name: 'OERAL', lon: 59.5, lat: 60, rot: 78, tier: 1 },
    { name: 'ATLASGEBERGTE', lon: -3, lat: 32.5, rot: -16, tier: 1 },
    { name: 'GR. SCHEIDINGSGEB.', lon: 148, lat: -29, rot: 74, tier: 1 },
    { name: 'APPALACHEN', lon: -78, lat: 38, rot: -48, tier: 2 },
    { name: 'PYRENEEËN', lon: 0.5, lat: 42.6, rot: 8, tier: 2 },
    { name: 'KAUKASUS', lon: 44.5, lat: 42.8, rot: 16, tier: 2 },
    { name: 'SCAND. HOOGLAND', lon: 13.5, lat: 64.5, rot: -48, tier: 2 },
    { name: 'DRAKENSBERGEN', lon: 29, lat: -29.5, rot: -38, tier: 2 }
  ],

  riverLabels: [
    { name: 'Amazone', lon: -61, lat: -3.5, rot: -5, tier: 1 },
    { name: 'Nijl', lon: 31.8, lat: 20, rot: -82, tier: 1 },
    { name: 'Mississippi', lon: -91, lat: 35, rot: 78, tier: 1 },
    { name: 'Yangtze', lon: 112, lat: 30.2, rot: -4, tier: 1 },
    { name: 'Ganges', lon: 82.5, lat: 25.5, rot: 14, tier: 1 },
    { name: 'Congo', lon: 20.5, lat: 0.8, rot: -20, tier: 1 },
    { name: 'Wolga', lon: 46, lat: 52, rot: 68, tier: 1 },
    { name: 'Murray-Darling', lon: 143.5, lat: -33.2, rot: -14, tier: 1 },
    { name: 'Rijn', lon: 7.4, lat: 50.1, rot: -65, tier: 2 },
    { name: 'Donau', lon: 20.5, lat: 45.2, rot: 12, tier: 2 },
    { name: 'Niger', lon: -1.5, lat: 15.8, rot: -18, tier: 2 },
    { name: 'Paraná', lon: -58, lat: -27, rot: 62, tier: 2 },
    { name: 'Gele Rivier', lon: 111, lat: 37.5, rot: 0, tier: 2 },
    { name: 'Mekong', lon: 105, lat: 15.5, rot: 70, tier: 2 }
  ],

  tier1Countries: [
    'USA', 'CAN', 'MEX', 'BRA', 'ARG', 'CHL', 'PER', 'COL', 'GRL',
    'ISL', 'NOR', 'SWE', 'FIN', 'GBR', 'FRA', 'ESP', 'DEU', 'ITA', 'POL', 'UKR', 'RUS',
    'TUR', 'EGY', 'DZA', 'MAR', 'NGA', 'ETH', 'KEN', 'COD', 'ZAF', 'SDN',
    'SAU', 'IRN', 'KAZ', 'IND', 'CHN', 'MNG', 'IDN', 'JPN', 'AUS', 'NZL'
  ],

  capitals: [
    // Tier 1 (altijd zichtbaar als laag aan staat)
    { name: 'Amsterdam', country: 'Nederland', iso3: 'NLD', lon: 4.90, lat: 52.37, tier: 1 },
    { name: 'Londen', country: 'Verenigd Koninkrijk', iso3: 'GBR', lon: -0.12, lat: 51.51, tier: 1 },
    { name: 'Parijs', country: 'Frankrijk', iso3: 'FRA', lon: 2.35, lat: 48.86, tier: 1 },
    { name: 'Berlijn', country: 'Duitsland', iso3: 'DEU', lon: 13.40, lat: 52.52, tier: 1 },
    { name: 'Madrid', country: 'Spanje', iso3: 'ESP', lon: -3.70, lat: 40.42, tier: 1 },
    { name: 'Rome', country: 'Italië', iso3: 'ITA', lon: 12.50, lat: 41.90, tier: 1 },
    { name: 'Moskou', country: 'Rusland', iso3: 'RUS', lon: 37.62, lat: 55.75, tier: 1 },
    { name: 'Washington D.C.', country: 'Verenigde Staten', iso3: 'USA', lon: -77.04, lat: 38.91, tier: 1 },
    { name: 'Ottawa', country: 'Canada', iso3: 'CAN', lon: -75.70, lat: 45.42, tier: 1 },
    { name: 'Mexico-Stad', country: 'Mexico', iso3: 'MEX', lon: -99.13, lat: 19.43, tier: 1 },
    { name: 'Brasília', country: 'Brazilië', iso3: 'BRA', lon: -47.93, lat: -15.79, tier: 1 },
    { name: 'Buenos Aires', country: 'Argentinië', iso3: 'ARG', lon: -58.38, lat: -34.60, tier: 1 },
    { name: 'Santiago', country: 'Chili', iso3: 'CHL', lon: -70.65, lat: -33.45, tier: 1 },
    { name: 'Caïro', country: 'Egypte', iso3: 'EGY', lon: 31.24, lat: 30.04, tier: 1 },
    { name: 'Abuja', country: 'Nigeria', iso3: 'NGA', lon: 7.49, lat: 9.06, tier: 1 },
    { name: 'Nairobi', country: 'Kenia', iso3: 'KEN', lon: 36.82, lat: -1.29, tier: 1 },
    { name: 'Pretoria', country: 'Zuid-Afrika', iso3: 'ZAF', lon: 28.23, lat: -25.75, tier: 1 },
    { name: 'Peking', country: 'China', iso3: 'CHN', lon: 116.41, lat: 39.90, tier: 1 },
    { name: 'Tokio', country: 'Japan', iso3: 'JPN', lon: 139.69, lat: 35.69, tier: 1 },
    { name: 'New Delhi', country: 'India', iso3: 'IND', lon: 77.21, lat: 28.61, tier: 1 },
    { name: 'Jakarta', country: 'Indonesië', iso3: 'IDN', lon: 106.85, lat: -6.21, tier: 1 },
    { name: 'Bangkok', country: 'Thailand', iso3: 'THA', lon: 100.50, lat: 13.76, tier: 1 },
    { name: 'Riyad', country: 'Saoedi-Arabië', iso3: 'SAU', lon: 46.68, lat: 24.71, tier: 1 },
    { name: 'Ankara', country: 'Turkije', iso3: 'TUR', lon: 32.86, lat: 39.93, tier: 1 },
    { name: 'Canberra', country: 'Australië', iso3: 'AUS', lon: 149.13, lat: -35.28, tier: 1 },
    { name: 'Wellington', country: 'Nieuw-Zeeland', iso3: 'NZL', lon: 174.78, lat: -41.29, tier: 1 },

    // Tier 2 (verschijnen automatisch bij inzoomen)
    { name: 'Brussel', country: 'België', iso3: 'BEL', lon: 4.35, lat: 50.85, tier: 2 },
    { name: 'Bern', country: 'Zwitserland', iso3: 'CHE', lon: 7.45, lat: 46.95, tier: 2 },
    { name: 'Wenen', country: 'Oostenrijk', iso3: 'AUT', lon: 16.37, lat: 48.21, tier: 2 },
    { name: 'Warschau', country: 'Polen', iso3: 'POL', lon: 21.01, lat: 52.23, tier: 2 },
    { name: 'Praag', country: 'Tsjechië', iso3: 'CZE', lon: 14.44, lat: 50.08, tier: 2 },
    { name: 'Boedapest', country: 'Hongarije', iso3: 'HUN', lon: 19.04, lat: 47.50, tier: 2 },
    { name: 'Athene', country: 'Griekenland', iso3: 'GRC', lon: 23.73, lat: 37.98, tier: 2 },
    { name: 'Boekarest', country: 'Roemenië', iso3: 'ROU', lon: 26.10, lat: 44.43, tier: 2 },
    { name: 'Kiev', country: 'Oekraïne', iso3: 'UKR', lon: 30.52, lat: 50.45, tier: 2 },
    { name: 'Stockholm', country: 'Zweden', iso3: 'SWE', lon: 18.07, lat: 59.33, tier: 2 },
    { name: 'Oslo', country: 'Noorwegen', iso3: 'NOR', lon: 10.75, lat: 59.91, tier: 2 },
    { name: 'Helsinki', country: 'Finland', iso3: 'FIN', lon: 24.94, lat: 60.17, tier: 2 },
    { name: 'Kopenhagen', country: 'Denemarken', iso3: 'DNK', lon: 12.57, lat: 55.68, tier: 2 },
    { name: 'Dublin', country: 'Ierland', iso3: 'IRL', lon: -6.26, lat: 53.35, tier: 2 },
    { name: 'Lissabon', country: 'Portugal', iso3: 'PRT', lon: -9.14, lat: 38.72, tier: 2 },
    { name: 'Reykjavik', country: 'IJsland', iso3: 'ISL', lon: -21.94, lat: 64.15, tier: 2 },
    { name: 'Belgrado', country: 'Servië', iso3: 'SRB', lon: 20.46, lat: 44.79, tier: 2 },
    { name: 'Sofia', country: 'Bulgarije', iso3: 'BGR', lon: 23.32, lat: 42.70, tier: 2 },
    { name: 'Zagreb', country: 'Kroatië', iso3: 'HRV', lon: 15.98, lat: 45.81, tier: 2 },
    { name: 'Minsk', country: 'Belarus', iso3: 'BLR', lon: 27.56, lat: 53.90, tier: 2 },
    { name: 'Rabat', country: 'Marokko', iso3: 'MAR', lon: -6.85, lat: 34.02, tier: 2 },
    { name: 'Algiers', country: 'Algerije', iso3: 'DZA', lon: 3.06, lat: 36.75, tier: 2 },
    { name: 'Tunis', country: 'Tunesië', iso3: 'TUN', lon: 10.18, lat: 36.81, tier: 2 },
    { name: 'Tripoli', country: 'Libië', iso3: 'LBY', lon: 13.19, lat: 32.89, tier: 2 },
    { name: 'Khartoem', country: 'Soedan', iso3: 'SDN', lon: 32.56, lat: 15.50, tier: 2 },
    { name: 'Addis Abeba', country: 'Ethiopië', iso3: 'ETH', lon: 38.76, lat: 9.03, tier: 2 },
    { name: 'Kinshasa', country: 'Congo (DRC)', iso3: 'COD', lon: 15.27, lat: -4.44, tier: 2 },
    { name: 'Dakar', country: 'Senegal', iso3: 'SEN', lon: -17.44, lat: 14.72, tier: 2 },
    { name: 'Accra', country: 'Ghana', iso3: 'GHA', lon: -0.19, lat: 5.56, tier: 2 },
    { name: 'Luanda', country: 'Angola', iso3: 'AGO', lon: 13.23, lat: -8.84, tier: 2 },
    { name: 'Windhoek', country: 'Namibië', iso3: 'NAM', lon: 17.08, lat: -22.56, tier: 2 },
    { name: 'Dodoma', country: 'Tanzania', iso3: 'TZA', lon: 35.75, lat: -6.16, tier: 2 },
    { name: 'Antananarivo', country: 'Madagaskar', iso3: 'MDG', lon: 47.52, lat: -18.88, tier: 2 },
    { name: 'Bogota', country: 'Colombia', iso3: 'COL', lon: -74.07, lat: 4.71, tier: 2 },
    { name: 'Caracas', country: 'Venezuela', iso3: 'VEN', lon: -66.90, lat: 10.49, tier: 2 },
    { name: 'Lima', country: 'Peru', iso3: 'PER', lon: -77.04, lat: -12.05, tier: 2 },
    { name: 'Quito', country: 'Ecuador', iso3: 'ECU', lon: -78.47, lat: -0.18, tier: 2 },
    { name: 'La Paz', country: 'Bolivia', iso3: 'BOL', lon: -68.12, lat: -16.50, tier: 2 },
    { name: 'Montevideo', country: 'Uruguay', iso3: 'URY', lon: -56.16, lat: -34.90, tier: 2 },
    { name: 'Havana', country: 'Cuba', iso3: 'CUB', lon: -82.37, lat: 23.11, tier: 2 },
    { name: 'Paramaribo', country: 'Suriname', iso3: 'SUR', lon: -55.20, lat: 5.85, tier: 2 },
    { name: 'Dhaka', country: 'Bangladesh', iso3: 'BGD', lon: 90.41, lat: 23.81, tier: 2 },
    { name: 'Islamabad', country: 'Pakistan', iso3: 'PAK', lon: 73.05, lat: 33.68, tier: 2 },
    { name: 'Teheran', country: 'Iran', iso3: 'IRN', lon: 51.39, lat: 35.69, tier: 2 },
    { name: 'Bagdad', country: 'Irak', iso3: 'IRQ', lon: 44.36, lat: 33.31, tier: 2 },
    { name: 'Seoel', country: 'Zuid-Korea', iso3: 'KOR', lon: 126.98, lat: 37.57, tier: 2 },
    { name: 'Hanoi', country: 'Vietnam', iso3: 'VNM', lon: 105.85, lat: 21.03, tier: 2 },
    { name: 'Manilla', country: 'Filipijnen', iso3: 'PHL', lon: 120.98, lat: 14.60, tier: 2 },
    { name: 'Ulaanbaatar', country: 'Mongolië', iso3: 'MNG', lon: 106.91, lat: 47.92, tier: 2 },
    { name: 'Astana', country: 'Kazachstan', iso3: 'KAZ', lon: 71.47, lat: 51.17, tier: 2 },
    { name: 'Port Moresby', country: 'Papoea-Nieuw-Guinea', iso3: 'PNG', lon: 147.18, lat: -9.44, tier: 2 }
  ]
};
