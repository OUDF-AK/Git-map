/**
 * ============================================================================
 * GEOJSON & THEMATISCHE DATA — Interactieve Kaart van Australië
 * 1 havo/vwo · Methode De Geo · Hoofdstuk 1: Australië
 * ============================================================================
 * Bevat echte WGS84 [lon, lat] GeoJSON-geometrie voor:
 *  - Australië (vasteland, Tasmanië, Kangaroo Island + noordelijke buureilanden)
 *  - Deelstaatgrenzen (WA, NT, SA, QLD, NSW, VIC, TAS)
 *  - Thematische kaartlagen:
 *      1. Landschap & Reliëf (Outback, Groot Australisch Scheidingsgebergte,
 *         Great Barrier Reef, natuurlandschap vs. ingericht landschap)
 *      2. Neerslag (5 kleurenblindveilige klassen in mm/jaar)
 *      3. Bevolkingsdichtheid & Steden (dichtheidszones + proportionele steden)
 *  - 6 klikbare locatiemarkers met pop-upgegevens
 *  - Oppervlaktegetrouwe GeoJSON-omtrekken van Nederland en West-Europa
 *  - 3 analysevragen voor het zijpaneel "Ontdek de kaart"
 */
window.AUS_THEMATIC_DATA = (function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. KAARTPROJECTION & KADER (ca. 10° ZB – 44° ZB en 113° OL – 154° OL)
  //    Cosinus-gecorrigeerde equirectangulaire projectie op 27° ZB (cos = 0.891)
  //    -> Rechte breedte- en lengtecirkels én natuurgetrouwe verhoudingen!
  // --------------------------------------------------------------------------
  const MAP_BOUNDS = {
    lonMin: 110.0,
    lonMax: 157.5,
    latMax: -8.8,
    latMin: -45.0,
    refLat: -27.0,
    cosRef: Math.cos((27.0 * Math.PI) / 180),
    svgWidth: 1000,
    svgHeight: 856
  };

  // --------------------------------------------------------------------------
  // 2. GEOJSON: KUSTLIJN AUSTRALIË (WGS84 [lon, lat])
  // --------------------------------------------------------------------------
  const AUS_COASTLINE = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { id: 'mainland', name: 'Australië (vasteland)' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [152.90,-31.93],[151.65,-33.25],[151.49,-33.79],[151.12,-34.33],[150.95,-34.91],
            [150.65,-35.37],[150.43,-36.21],[150.12,-36.77],[150.02,-37.47],[149.84,-37.82],
            [149.40,-38.01],[147.83,-38.15],[147.38,-38.47],[146.67,-38.75],[146.27,-39.26],
            [146.07,-39.14],[145.78,-38.71],[145.50,-38.60],[144.52,-38.56],[143.87,-38.89],
            [143.66,-38.91],[143.02,-38.60],[142.11,-38.47],[141.54,-38.17],[140.22,-37.97],
            [139.60,-37.28],[139.37,-36.19],[138.78,-35.70],[138.21,-35.73],[138.38,-35.34],
            [138.33,-34.98],[138.19,-34.86],[137.78,-34.96],[137.52,-34.86],[137.27,-33.93],
            [137.10,-33.93],[136.83,-34.08],[135.96,-34.87],[135.63,-34.90],[135.08,-34.37],
            [134.79,-33.72],[134.16,-33.42],[133.78,-32.67],[133.36,-32.27],[133.13,-32.15],
            [132.29,-32.03],[131.77,-31.69],[131.41,-31.58],[129.12,-31.61],[127.17,-32.50],
            [125.39,-32.63],[124.84,-32.98],[124.21,-33.18],[123.61,-33.92],[123.23,-34.16],
            [120.16,-34.17],[119.64,-34.32],[118.93,-34.86],[118.55,-35.02],[117.77,-35.14],
            [116.30,-35.02],[115.22,-34.46],[114.99,-34.15],[115.03,-33.67],[115.47,-32.97],
            [115.47,-32.08],[115.37,-31.69],[114.98,-30.99],[114.89,-29.45],[114.01,-27.82],
            [113.84,-27.24],[113.22,-26.35],[113.23,-26.04],[113.70,-25.24],[113.46,-24.63],
            [113.47,-23.19],[113.57,-22.71],[114.12,-22.29],[114.12,-21.78],[114.21,-21.61],
            [115.17,-21.37],[115.49,-20.94],[116.23,-20.54],[117.55,-20.40],[118.35,-19.99],
            [120.32,-19.87],[120.78,-19.74],[121.25,-19.32],[121.50,-18.71],[121.87,-18.21],
            [121.97,-17.43],[122.16,-16.99],[123.25,-16.00],[124.29,-15.76],[124.77,-15.14],
            [125.14,-14.13],[125.64,-13.92],[126.13,-13.59],[126.61,-13.47],[127.21,-13.52],
            [128.67,-14.72],[128.91,-14.80],[129.22,-14.75],[129.60,-13.58],[130.63,-12.35],
            [130.60,-12.20],[130.15,-11.87],[130.11,-11.61],[130.50,-11.16],[130.97,-10.99],
            [132.64,-10.99],[133.18,-11.31],[134.58,-11.88],[136.12,-11.84],[136.33,-11.69],
            [136.60,-11.21],[136.75,-11.14],[136.88,-11.19],[137.03,-11.46],[137.08,-12.53],
            [136.84,-13.29],[137.08,-14.08],[136.82,-14.46],[136.30,-14.34],[136.09,-14.40],
            [135.85,-14.70],[135.93,-14.94],[136.37,-15.35],[137.87,-16.02],[138.62,-16.62],
            [138.83,-16.66],[139.34,-16.46],[139.82,-16.54],[139.95,-16.78],[139.91,-17.26],
            [140.21,-17.39],[140.60,-17.34],[140.82,-17.18],[141.39,-15.98],[141.44,-12.36],
            [141.84,-11.59],[141.99,-10.31],[142.10,-10.13],[142.29,-10.06],[142.49,-10.21],
            [142.71,-10.73],[143.07,-11.20],[143.18,-12.02],[143.65,-12.83],[143.71,-13.74],
            [145.24,-14.53],[145.49,-14.85],[145.59,-15.98],[146.10,-16.79],[146.13,-17.64],
            [146.47,-18.20],[146.51,-18.75],[147.82,-19.79],[148.69,-19.96],[149.13,-20.26],
            [149.52,-20.85],[149.71,-22.17],[149.91,-22.31],[150.79,-22.48],[150.99,-22.66],
            [151.27,-23.18],[151.82,-23.30],[152.21,-23.79],[152.21,-24.19],[152.34,-24.43],
            [153.09,-25.18],[153.11,-27.03],[153.55,-27.83],[153.64,-28.84],[153.23,-29.96],
            [153.06,-31.57],[152.90,-31.93]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { id: 'tasmania', name: 'Tasmanië' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [148.16,-39.97],[148.37,-40.08],[148.50,-40.29],[148.54,-41.61],[148.45,-41.92],
            [148.15,-42.38],[147.99,-42.83],[147.42,-43.44],[146.43,-43.76],[146.25,-43.77],
            [146.05,-43.62],[145.82,-43.21],[145.48,-42.86],[145.04,-42.20],[144.90,-41.82],
            [144.49,-41.17],[144.54,-40.70],[144.74,-40.51],[145.01,-40.46],[145.30,-40.54],
            [145.88,-40.89],[146.94,-40.93],[147.34,-40.77],[147.46,-40.59],[147.59,-40.20],
            [147.71,-40.06],[147.97,-39.96],[148.16,-39.97]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { id: 'kangaroo_island', name: 'Kangaroo Island' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [137.43,-35.65],[137.43,-35.81],[137.31,-35.91],[137.18,-35.91],
            [137.06,-35.81],[137.06,-35.65],[137.15,-35.59],[137.28,-35.57],[137.43,-35.65]
          ]]
        }
      }
    ]
  };

  // Subtiele context-eilanden ten noorden van Australië (Indonesië / Papoea-Nieuw-Guinea)
  const AUS_NEIGHBORS = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Kleine Soenda-eilanden' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [122.92,-8.78],[122.45,-8.93],[120.33,-9.16],[120.29,-9.35],[120.73,-10.12],
            [120.68,-10.33],[120.40,-10.41],[119.24,-9.88],[118.78,-9.13],[116.55,-9.04],
            [116.02,-8.79],[122.92,-8.78]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Timor' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [126.70,-8.77],[126.54,-8.95],[125.69,-9.18],[124.82,-9.96],[123.80,-10.43],
            [123.50,-10.39],[123.50,-9.77],[124.20,-8.98],[124.72,-8.75],[126.70,-8.77]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Nieuw-Guinea (west)' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [143.93,-8.79],[143.68,-9.03],[142.71,-9.47],[142.05,-9.15],[140.79,-9.06],
            [140.39,-8.78],[143.93,-8.79]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Papoea-Nieuw-Guinea' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [146.48,-8.77],[148.66,-8.76],[149.82,-9.26],[150.66,-8.77],[151.08,-8.76],
            [150.76,-9.40],[151.19,-10.78],[150.96,-10.91],[150.36,-10.91],[149.76,-10.60],
            [148.76,-10.40],[147.83,-10.02],[147.44,-9.79],[146.48,-8.77]
          ]]
        }
      }
    ]
  };

  // Deelstaatgrenzen van Australië (subtiele referentielijnen)
  const AUS_STATE_BORDERS = [
    // WA / NT & SA (129° OL)
    [[129.0, -14.7], [129.0, -31.65]],
    // NT / SA (26° ZB)
    [[129.0, -26.0], [141.0, -26.0]],
    // NT / QLD (138° OL)
    [[138.0, -16.4], [138.0, -26.0]],
    // SA / QLD & NSW (141° OL)
    [[141.0, -26.0], [141.0, -38.1]],
    // QLD / NSW (29° ZB -> kust)
    [[141.0, -29.0], [149.0, -29.0], [151.5, -28.8], [153.55, -28.18]],
    // NSW / VIC (Murray-rivier -> Cape Howe)
    [[141.0, -34.0], [142.3, -34.2], [144.8, -35.8], [146.9, -36.05], [148.2, -36.8], [149.98, -37.5]]
  ];

  const AUS_STATE_LABELS = [
    { abbr: 'WA',  name: 'West-Australië',   lon: 121.6, lat: -25.6 },
    { abbr: 'NT',  name: 'Noordelijk Terr.', lon: 133.4, lat: -19.2 },
    { abbr: 'SA',  name: 'Zuid-Australië',   lon: 135.5, lat: -29.8 },
    { abbr: 'QLD', name: 'Queensland',       lon: 144.5, lat: -22.5 },
    { abbr: 'NSW', name: 'New South Wales',  lon: 146.4, lat: -32.4 },
    { abbr: 'VIC', name: 'Victoria',         lon: 144.0, lat: -36.9 },
    { abbr: 'TAS', name: 'Tasmanië',         lon: 146.6, lat: -42.0 }
  ];

  // --------------------------------------------------------------------------
  // 3. LAAG 1: LANDSCHAP & RELIËF (Outback, Scheidingsgebergte, Great Barrier
  //    Reef, natuurlandschap vs. ingericht landschap)
  //    Alle landpolygonen worden netjes uitgesneden langs de kustlijn!
  // --------------------------------------------------------------------------
  const LANDSCAPE_ZONES = {
    // Basis natuurlandschappen (van groot naar detail)
    savanne: {
      type: 'Polygon',
      coordinates: [[
        [119.5, -18.5], [122.0, -13.0], [131.0, -10.5], [138.0, -10.5],
        [143.5, -9.8],  [146.2, -16.0], [148.5, -20.5], [145.5, -21.8],
        [141.0, -20.5], [136.5, -19.2], [131.5, -18.8], [126.5, -19.2],
        [121.5, -19.6], [119.5, -18.5]
      ]]
    },
    regenwoud: {
      type: 'Polygon',
      coordinates: [[
        [144.3, -14.2], [146.6, -15.2], [147.8, -18.8], [149.4, -20.8],
        [148.2, -21.2], [146.1, -18.8], [145.0, -16.8], [144.0, -14.8],
        [144.3, -14.2]
      ]]
    },
    outback: {
      type: 'Polygon',
      coordinates: [[
        [113.0, -21.0], [120.5, -19.4], [127.0, -18.8], [133.5, -18.5],
        [140.5, -19.6], [145.2, -21.5], [145.8, -25.8], [144.8, -30.5],
        [142.2, -33.2], [138.8, -33.0], [135.2, -32.8], [131.0, -32.2],
        [125.0, -33.5], [120.5, -32.8], [118.2, -30.5], [115.6, -28.0],
        [113.0, -25.8], [113.0, -21.0]
      ]]
    },
    // Ingericht landschap (intensieve landbouw, akkers, steden & mijnbouw)
    ingerichtPolygons: [
      {
        id: 'ingericht-oost-zuidoost',
        name: 'Ingericht landschap: kuststeden & Murray-Darling landbouw',
        coords: [
          [154.2, -23.5], [154.2, -33.8], [150.5, -39.6], [141.0, -39.2],
          [137.4, -36.6], [136.5, -34.2], [138.8, -32.8], [141.8, -33.4],
          [144.5, -31.8], [146.6, -29.2], [148.6, -26.2], [150.2, -23.8],
          [154.2, -23.5]
        ]
      },
      {
        id: 'ingericht-zuidwest',
        name: 'Ingericht landschap: Perth & Wheatbelt (graanakkers)',
        coords: [
          [114.2, -28.6], [117.2, -29.6], [120.8, -33.0], [122.4, -34.8],
          [114.5, -35.6], [114.2, -28.6]
        ]
      },
      {
        id: 'ingericht-tasmanie',
        name: 'Ingericht landschap: landbouw & steden (oostelijk Tasmanië)',
        coords: [
          [146.5, -40.2], [149.0, -40.2], [148.6, -43.6], [146.8, -43.5],
          [146.4, -41.7], [146.5, -40.2]
        ]
      },
      {
        id: 'ingericht-pilbara',
        name: 'Ingericht landschap: mijnbouwregio Pilbara (ijzererts)',
        coords: [
          [116.1, -20.2], [120.2, -20.2], [120.6, -22.6], [118.4, -23.6],
          [116.2, -22.8], [115.6, -21.2], [116.1, -20.2]
        ]
      }
    ],
    // Groot Australisch Scheidingsgebergte (Great Dividing Range)
    dividingRangePolygon: [
      [144.1, -14.8], [145.6, -15.4], [146.2, -17.6], [147.6, -19.9],
      [149.2, -21.8], [150.8, -24.0], [152.2, -26.8], [152.6, -29.6],
      [151.6, -32.4], [150.6, -35.0], [149.6, -37.2], [147.2, -37.8],
      [144.6, -37.5], [142.4, -37.4], [142.3, -36.7], [145.2, -36.4],
      [147.6, -35.8], [148.9, -34.2], [149.6, -31.8], [150.4, -29.2],
      [149.6, -26.5], [148.0, -24.2], [146.5, -21.5], [145.0, -18.5],
      [143.8, -16.0], [144.1, -14.8]
    ],
    // Bergkam-symbolen langs het Scheidingsgebergte
    dividingRangePeaks: [
      [145.1, -16.8], [146.3, -19.2], [148.0, -21.6], [149.6, -24.2],
      [151.2, -26.8], [151.6, -29.2], [150.7, -31.8], [149.9, -34.0],
      [148.3, -36.45], // Mount Kosciuszko (2.228 m)
      [146.2, -37.1], [143.6, -37.1]
    ],
    // Great Barrier Reef (koraalrif in de Koraalzee voor de NO-kust)
    greatBarrierReef: {
      outerBand: [
        [143.1, -10.8], [144.0, -11.4], [144.7, -13.0], [145.9, -14.5],
        [146.6, -16.4], [147.5, -18.0], [149.4, -19.3], [151.2, -20.8],
        [152.8, -22.4], [153.2, -23.9], [152.5, -24.3], [151.6, -22.8],
        [150.0, -21.2], [148.5, -19.7], [146.7, -18.3], [145.9, -16.6],
        [145.2, -14.8], [143.9, -13.3], [143.3, -11.6], [142.8, -10.9],
        [143.1, -10.8]
      ],
      reefClusters: [
        [143.6, -11.5], [144.1, -12.6], [144.8, -13.8], [145.7, -15.1],
        [146.2, -16.3], [146.7, -17.3], [147.3, -18.3], [148.4, -19.1],
        [149.5, -19.9], [150.5, -20.8], [151.5, -21.7], [152.3, -22.7],
        [152.6, -23.6]
      ]
    }
  };

  // --------------------------------------------------------------------------
  // 4. LAAG 2: NEERSLAG (mm per jaar — kleurenblindveilig YlBu-5 verloop)
  //    Opbouw van droogste basis (<250 mm) naar steeds nattere kustgordels.
  //    Gebaseerd op klimaatpatronen van het Australian Bureau of Meteorology.
  // --------------------------------------------------------------------------
  const RAINFALL_CLASSES = [
    { id: 'r1', label: '< 250 mm',         desc: 'Zeer droog (woestijn)', color: '#FDF2C4' },
    { id: 'r2', label: '250 – 500 mm',     desc: 'Droog (steppe)',        color: '#C8E6F0' },
    { id: 'r3', label: '500 – 1.000 mm',   desc: 'Matig nat',             color: '#72B6DA' },
    { id: 'r4', label: '1.000 – 1.500 mm', desc: 'Nat',                   color: '#2875B5' },
    { id: 'r5', label: '> 1.500 mm',       desc: 'Zeer nat (tropisch / stuwingsregen)', color: '#0A3D78' }
  ];

  // Gelaagde polygonen: eerst hele land = r1 (<250 mm), daarna r2, r3, r4, r5 eroverheen
  const RAINFALL_POLYGONS = [
    // 250 – 500 mm (omringt de droge woestijnkern aan noord, oost, zuid & zuidwest)
    {
      level: 'r2',
      color: '#C8E6F0',
      polygons: [
        // Noord + Oost + Zuidoost + Zuidkust
        [
          [112.0, -19.8], [121.0, -19.6], [128.5, -19.8], [134.5, -20.4],
          [139.0, -21.8], [142.4, -24.4], [143.4, -28.0], [142.2, -31.8],
          [138.8, -32.6], [135.2, -33.2], [132.0, -31.8], [128.2, -32.2],
          [123.5, -33.4], [120.2, -32.2], [117.4, -29.2], [114.2, -26.4],
          [112.0, -25.8], [112.0, -37.0], [156.0, -45.0], [156.0, -9.0],
          [112.0, -9.0],  [112.0, -19.8]
        ]
      ]
    },
    // 500 – 1.000 mm (noorden, brede oost-/zuidoostkust, zuidwestpunt, Tasmanië)
    {
      level: 'r3',
      color: '#72B6DA',
      polygons: [
        // Tropisch noorden + hele oostkust + Victoria + Adelaide + Tasmanië
        [
          [120.0, -17.8], [125.8, -17.6], [131.5, -17.0], [137.0, -17.8],
          [141.8, -19.6], [146.2, -21.8], [147.8, -25.8], [147.6, -30.2],
          [146.0, -33.8], [143.2, -35.8], [139.4, -36.0], [138.0, -34.4],
          [136.8, -36.4], [139.0, -39.5], [144.0, -44.6], [156.0, -44.6],
          [156.0, -9.0],  [120.0, -9.0],  [120.0, -17.8]
        ],
        // Zuidwestkust rond Perth
        [
          [114.0, -30.0], [116.8, -31.2], [119.2, -33.8], [121.2, -34.8],
          [114.0, -36.2], [114.0, -30.0]
        ]
      ]
    },
    // 1.000 – 1.500 mm (natte noordkust, oostkust aan loefzijde Scheidingsgebergte, SW-punt, Tasmanië)
    {
      level: 'r4',
      color: '#2875B5',
      polygons: [
        // Noordkust (Kimberley, Darwin/Arnhem, Cape York)
        [
          [123.5, -15.6], [128.0, -15.4], [132.6, -14.8], [137.5, -14.4],
          [141.4, -15.2], [145.6, -15.2], [146.0, -9.0],  [123.5, -9.0],
          [123.5, -15.6]
        ],
        // Oostkust (van Cape York via Brisbane, Sydney tot Gippsland/Melbourne-oost)
        [
          [144.6, -14.5], [146.2, -18.5], [148.6, -21.2], [150.6, -24.2],
          [151.8, -27.5], [151.6, -31.2], [150.2, -34.2], [148.4, -36.8],
          [145.8, -38.0], [145.2, -39.6], [156.0, -39.6], [156.0, -13.5],
          [144.6, -14.5]
        ],
        // Uiterste zuidwestpunt (ten zuiden van Perth)
        [
          [114.4, -32.6], [116.2, -33.6], [117.4, -35.4], [114.4, -35.6], [114.4, -32.6]
        ],
        // Westelijk en centraal Tasmanië
        [
          [144.0, -40.2], [147.2, -40.8], [146.9, -44.2], [144.0, -44.2], [144.0, -40.2]
        ]
      ]
    },
    // > 1.500 mm (tropische regenwoudkust Cairns, Top End/Darwin, natste stukken oostkust & west-Tasmanië)
    {
      level: 'r5',
      color: '#0A3D78',
      polygons: [
        // Darwin / Tiwi / noordpunt Top End
        [
          [129.6, -13.1], [132.4, -12.6], [136.6, -12.4], [136.8, -10.4],
          [129.6, -10.4], [129.6, -13.1]
        ],
        // Cape York noordpunt + Daintree / Cairns tropische kust
        [
          [141.6, -12.8], [143.8, -13.2], [146.4, -15.4], [146.9, -18.2],
          [145.8, -18.4], [145.1, -16.4], [142.8, -13.8], [141.6, -12.8]
        ],
        // Natste strook oostkust (Byron Bay / Sunshine Coast)
        [
          [152.6, -26.5], [154.0, -26.5], [154.0, -30.5], [152.7, -30.4],
          [152.5, -28.4], [152.6, -26.5]
        ],
        // Westkust Tasmanië (sterke westenwind + gebergte)
        [
          [144.2, -41.0], [146.1, -41.4], [146.2, -43.8], [144.2, -43.8], [144.2, -41.0]
        ]
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // 5. LAAG 3: BEVOLKINGSDICHTHEID & STEDEN (kleurenblindveilig Magenta/Paars
  //    zodat het loepzuiver combineert met Geel-Blauw Neerslag!)
  // --------------------------------------------------------------------------
  const POPULATION_CLASSES = [
    { id: 'p1', label: '< 0,1 inw./km²',   desc: 'Zeer dunbevolkt (Outback)',  color: '#F5F1F4', stroke: '#D5CBD2' },
    { id: 'p2', label: '0,1 – 5 inw./km²', desc: 'Dunbevolkt (landbouwgebied)', color: '#DFB6CE', stroke: '#C68CB0' },
    { id: 'p3', label: '5 – 50 inw./km²',  desc: 'Matig bevolkt kustgebied',    color: '#B85590', stroke: '#973871' },
    { id: 'p4', label: '> 50 inw./km²',    desc: 'Dichtbevolkt (grote steden)', color: '#6E144D', stroke: '#4E0B36' }
  ];

  const POPULATION_POLYGONS = [
    // 0,1 – 5 inw./km² (kustgordels, landbouwgebieden, Tasmanië, rond Darwin)
    {
      level: 'p2',
      color: '#DFB6CE',
      polygons: [
        // Oost-, zuidoost- & zuidkust (van Cairns via Brisbane, Sydney, Melbourne tot Adelaide)
        [
          [145.0, -16.2], [148.2, -19.2], [151.6, -22.2], [154.4, -25.0],
          [154.4, -34.2], [150.6, -39.6], [140.8, -39.2], [137.0, -36.4],
          [135.4, -34.8], [136.4, -33.2], [139.2, -32.6], [142.2, -33.4],
          [145.2, -31.2], [147.8, -28.0], [149.2, -24.4], [147.0, -21.2],
          [144.6, -17.6], [145.0, -16.2]
        ],
        // Zuidwest-Australië (rond Perth & Wheatbelt)
        [
          [114.2, -28.8], [117.4, -30.2], [120.2, -33.2], [121.6, -34.6],
          [114.2, -35.8], [114.2, -28.8]
        ],
        // Tasmanië (noord en oost)
        [
          [145.2, -40.4], [148.8, -40.4], [148.4, -43.7], [146.2, -43.5],
          [145.8, -41.5], [145.2, -40.4]
        ],
        // Rond Darwin (Top End)
        [
          [130.0, -11.8], [132.0, -12.0], [132.1, -13.6], [130.1, -13.4], [130.0, -11.8]
        ]
      ]
    },
    // 5 – 50 inw./km² (dichtere kustzones rond de grote steden)
    {
      level: 'p3',
      color: '#B85590',
      polygons: [
        // Oost- & zuidoostkust: Brisbane -> Sydney -> Canberra -> Melbourne
        [
          [151.9, -25.8], [154.0, -26.2], [154.0, -34.2], [150.8, -37.2],
          [148.8, -38.4], [145.4, -39.2], [142.6, -38.6], [142.8, -36.7],
          [145.6, -36.1], [147.8, -35.2], [149.0, -33.2], [150.9, -30.6],
          [151.4, -27.8], [151.9, -25.8]
        ],
        // Adelaide regio
        [
          [137.8, -34.0], [139.6, -34.2], [139.6, -36.0], [138.0, -35.9], [137.8, -34.0]
        ],
        // Perth kustzone
        [
          [114.8, -31.1], [116.8, -31.4], [116.7, -33.9], [114.8, -33.8], [114.8, -31.1]
        ],
        // Cairns / Townsville kleine kuststrook
        [
          [145.3, -16.4], [146.4, -16.8], [147.2, -19.3], [146.2, -19.5],
          [145.4, -17.8], [145.3, -16.4]
        ],
        // Hobart & Launceston (Tasmanië)
        [
          [146.6, -41.0], [147.9, -41.2], [147.9, -43.3], [146.8, -43.3], [146.6, -41.0]
        ]
      ]
    },
    // > 50 inw./km² (dichtbevolkte stedelijke kernen)
    {
      level: 'p4',
      color: '#6E144D',
      polygons: [
        // Greater Sydney – Newcastle – Wollongong
        [
          [150.4, -32.7], [152.2, -32.7], [151.8, -34.8], [150.3, -34.7], [150.4, -32.7]
        ],
        // Greater Melbourne – Geelong
        [
          [144.0, -37.2], [146.0, -37.3], [145.9, -38.6], [143.9, -38.5], [144.0, -37.2]
        ],
        // Greater Brisbane – Gold Coast – Sunshine Coast
        [
          [152.3, -26.5], [153.8, -26.6], [153.8, -28.4], [152.3, -28.3], [152.3, -26.5]
        ],
        // Canberra
        [
          [148.6, -34.9], [149.7, -34.9], [149.7, -35.7], [148.6, -35.7], [148.6, -34.9]
        ],
        // Greater Perth
        [
          [115.2, -31.5], [116.4, -31.5], [116.4, -32.6], [115.2, -32.6], [115.2, -31.5]
        ],
        // Greater Adelaide
        [
          [138.1, -34.5], [139.1, -34.5], [139.1, -35.4], [138.1, -35.4], [138.1, -34.5]
        ]
      ]
    }
  ];

  // Steden voor de laag "Bevolkingsdichtheid & Steden" (proportionele cirkels)
  const CITIES = [
    { id: 'sydney',        name: 'Sydney',        lon: 151.21, lat: -33.87, popM: 5.4,   popText: '5,4 mln', capital: false, r: 11.5, dx: 15,  dy: 4 },
    { id: 'melbourne',     name: 'Melbourne',     lon: 144.96, lat: -37.81, popM: 5.2,   popText: '5,2 mln', capital: false, r: 11.0, dx: -15, dy: 16, anchor: 'end' },
    { id: 'brisbane',      name: 'Brisbane',      lon: 153.03, lat: -27.47, popM: 2.7,   popText: '2,7 mln', capital: false, r: 8.5,  dx: -13, dy: 4,  anchor: 'end' },
    { id: 'perth',         name: 'Perth',         lon: 115.86, lat: -31.95, popM: 2.3,   popText: '2,3 mln', capital: false, r: 8.0,  dx: -13, dy: 4,  anchor: 'end' },
    { id: 'adelaide',      name: 'Adelaide',      lon: 138.60, lat: -34.93, popM: 1.4,   popText: '1,4 mln', capital: false, r: 6.5,  dx: -14, dy: 24, anchor: 'end' },
    { id: 'canberra',      name: 'Canberra',      lon: 149.13, lat: -35.28, popM: 0.47,  popText: '470.000', capital: true,  r: 6.2,  dx: -12, dy: -8, anchor: 'end' },
    { id: 'hobart',        name: 'Hobart',        lon: 147.33, lat: -42.88, popM: 0.25,  popText: '250.000', capital: false, r: 4.6,  dx: 10,  dy: 4 },
    { id: 'darwin',        name: 'Darwin',        lon: 130.84, lat: -12.46, popM: 0.15,  popText: '150.000', capital: false, r: 4.2,  dx: -9,  dy: -8, anchor: 'end' },
    { id: 'alice-springs', name: 'Alice Springs', lon: 133.88, lat: -23.70, popM: 0.026, popText: '26.000',  capital: false, r: 3.4,  dx: 10,  dy: 14 }
  ];

  // --------------------------------------------------------------------------
  // 6. 6 KLIKBARE MARKERS MET UITGEBREIDE POP-UP (1 havo/vwo)
  // --------------------------------------------------------------------------
  const PLACE_MARKERS = [
    {
      id: 'sydney',
      name: 'Sydney',
      subtitle: 'Grootste stad van Australië (New South Wales)',
      badge: 'Miljoenenstad',
      lon: 151.21,
      lat: -33.87,
      coordText: '33,9° ZB · 151,2° OL',
      tropicNote: 'Ten zuiden van de Steenbokskeerkring (gematigd zeeklimaat)',
      population: 'ca. 5,4 miljoen inwoners',
      density: '± 440 inw./km² (binnenstad > 4.000 inw./km²)',
      landscapeType: 'ingericht',
      landscapeLabel: 'Vooral ingericht landschap',
      landscapeExplain: 'Dichtbebouwde havenstad met wolkenkrabbers, de Sydney Harbour Bridge, het Opera House, snelwegen en grote woonwijken. De mens heeft het kustlandschap hier sterk ingericht.',
      rainfallNote: '± 1.200 mm neerslag per jaar (natte oostkust door vochtige zeewind uit de Grote Oceaan).',
      extraFact: 'Ongeveer 1 op de 5 Australiërs woont in de regio Sydney!'
    },
    {
      id: 'canberra',
      name: 'Canberra',
      subtitle: 'Hoofdstad van Australië (Australian Capital Territory)',
      badge: 'Hoofdstad',
      lon: 149.13,
      lat: -35.28,
      coordText: '35,3° ZB · 149,1° OL',
      tropicNote: 'Ten zuiden van de Steenbokskeerkring (binnenlands, koelere winters)',
      population: 'ca. 470.000 inwoners',
      density: '± 580 inw./km² (stedelijk gebied)',
      landscapeType: 'ingericht',
      landscapeLabel: 'Vooral ingericht landschap',
      landscapeExplain: 'Speciaal op de tekentafel ontworpen regeringsstad met brede lanen, parken, overheidsgebouwen en het aangelegde Lake Burley Griffin.',
      rainfallNote: '± 630 mm neerslag per jaar (iets droger dan Sydney, omdat het achter de bergen ligt).',
      extraFact: 'Canberra werd in 1913 gekozen als compromis omdat Sydney en Melbourne ruzie hadden over wie hoofdstad mocht zijn.'
    },
    {
      id: 'melbourne',
      name: 'Melbourne',
      subtitle: 'Tweede grootste stad van Australië (Victoria)',
      badge: 'Miljoenenstad',
      lon: 144.96,
      lat: -37.81,
      coordText: '37,8° ZB · 145,0° OL',
      tropicNote: 'Ten zuiden van de Steenbokskeerkring (gematigd zeeklimaat)',
      population: 'ca. 5,2 miljoen inwoners',
      density: '± 520 inw./km² (grootstedelijk gebied)',
      landscapeType: 'ingericht',
      landscapeLabel: 'Vooral ingericht landschap',
      landscapeExplain: 'Grote kustmetropool aan Port Phillip Bay met containerhavens, industrie, spoorwegen, uitgestrekte buitenwijken en omliggende landbouw.',
      rainfallNote: '± 650 mm neerslag per jaar, vrij gelijkmatig verdeeld over de seizoenen.',
      extraFact: 'Samen met Sydney en Brisbane woont meer dan de helft van heel Australië in de zuidoost- en oosthoek.'
    },
    {
      id: 'perth',
      name: 'Perth',
      subtitle: 'Hoofdstad van West-Australië (Indische Oceaan)',
      badge: 'Zuidwestkust',
      lon: 115.86,
      lat: -31.95,
      coordText: '32,0° ZB · 115,9° OL',
      tropicNote: 'Ten zuiden van de Steenbokskeerkring (mediterraan klimaat)',
      population: 'ca. 2,3 miljoen inwoners',
      density: '± 360 inw./km² (stedelijk gebied)',
      landscapeType: 'ingericht',
      landscapeLabel: 'Vooral ingericht landschap',
      landscapeExplain: 'Moderne kuststad met havens, wegen en woonwijken, omringd door de vruchtbare Wheatbelt (grote graanakkers en veehouderij).',
      rainfallNote: '± 730 mm neerslag per jaar (vooral in de zachte wintermaanden juni–augustus; droge zomers).',
      extraFact: 'Perth ligt bijna 3.300 km van Sydney — even ver als van Amsterdam naar Caïro!'
    },
    {
      id: 'alice-springs',
      name: 'Alice Springs & Uluru',
      subtitle: 'Centraal-Australië · Hart van de Outback',
      badge: 'De Outback',
      lon: 133.88,
      lat: -23.70,
      uluruLon: 131.04,
      uluruLat: -25.34,
      coordText: '23,7° ZB · 133,9° OL (Uluru: 25,3° ZB · 131,0° OL)',
      tropicNote: 'Vlak onder de Steenbokskeerkring (23,5° ZB) · woestijnklimaat',
      population: 'ca. 26.000 inwoners (Alice Springs)',
      density: 'omgeving < 0,1 inw./km² (extreem dunbevolkt)',
      landscapeType: 'natuur',
      landscapeLabel: 'Vooral natuurlandschap',
      landscapeExplain: 'Uitgestrekte rode zand- en rotswoestijn (de Outback) met de beroemde rode zandsteenrots Uluru (Ayers Rock). Op het kleine stadje en een paar verbindingswegen na overheerst de ruige natuur.',
      rainfallNote: 'Slechts ± 280 mm neerslag per jaar en extreme hitte overdag (vaak > 35 °C in de zomer).',
      extraFact: 'De dichtstbijzijnde grote stad (Adelaide of Darwin) ligt ruim 1.300 km verderop!'
    },
    {
      id: 'great-barrier-reef',
      name: 'Great Barrier Reef',
      subtitle: 'Koraalzee voor de noordoostkust van Queensland',
      badge: 'Werelderfgoed',
      lon: 147.70,
      lat: -18.28,
      coordText: '18,3° ZB · 147,7° OL (strekt zich uit van 10,5° tot 24° ZB)',
      tropicNote: 'Ten noorden van de Steenbokskeerkring (warm tropisch zeewater)',
      population: '0 permanente inwoners op het rif (kustplaats Cairns: ± 160.000)',
      density: '0 inw./km² (beschermd zeenatuurgebied)',
      landscapeType: 'natuur',
      landscapeLabel: 'Vooral natuurlandschap',
      landscapeExplain: 'Met ca. 2.300 km het grootste levende koraalrif op aarde, opgebouwd door miljarden koraaldiertjes. Een uniek natuurlandschap dat vanuit de ruimte te zien is.',
      rainfallNote: 'Nabije kust (Cairns) krijgt > 2.000 mm tropische regen per jaar; zeewater is het hele jaar 23–29 °C.',
      extraFact: 'Het rif is ongeveer 7 keer zo lang als Nederland van noord naar zuid (300 km)!'
    }
  ];

  // --------------------------------------------------------------------------
  // 7. OPPERVLAKTEGETROUWE VERGELIJKING: NEDERLAND & WEST-EUROPA (WGS84)
  //    Wordt via sinusoidale lokale km-omrekening exact op ware schaal over
  //    Australië gelegd (geen kaartvervorming door breedtegraadverschil!).
  // --------------------------------------------------------------------------
  const NL_OUTLINE = {
    refLon: 5.3,
    refLat: 52.15,
    areaText: '41.543 km²',
    ratioText: 'Australië (7,69 mln km²) is ruim 185× zo groot als Nederland! Zelfs het eiland Tasmanië (68.401 km²) is al groter dan heel Nederland.',
    // Buitengrens Nederland
    polygon: [
      [3.36,51.37],[3.68,51.45],[3.85,51.72],[4.05,51.98],[4.32,52.12],[4.58,52.46],
      [4.72,52.96],[5.08,52.93],[5.38,53.18],[5.85,53.36],[6.35,53.40],[6.86,53.43],
      [7.20,53.24],[7.08,52.98],[7.07,52.64],[6.72,52.62],[7.06,52.38],[6.82,52.00],
      [6.16,51.84],[5.95,51.72],[6.22,51.36],[6.08,51.06],[5.98,50.76],[5.68,50.78],
      [5.64,51.14],[5.12,51.28],[4.96,51.46],[4.46,51.45],[4.24,51.36],[3.98,51.22],
      [3.38,51.26],[3.36,51.37]
    ],
    // IJsselmeer-detail voor herkenbaarheid
    ijsselmeer: [
      [5.05,52.46],[5.38,52.52],[5.58,52.78],[5.40,53.06],[5.05,52.90],[5.05,52.46]
    ]
  };

  const WEST_EUROPE_OUTLINE = {
    refLon: 4.5,
    refLat: 47.8,
    areaText: 'ca. 2,4 mln km² · 13 landen',
    ratioText: 'Australië (7,69 mln km²) is ruim 3× zo groot als heel West-Europa samen! Van Perth naar Sydney is even ver als van Lissabon naar Moskou.',
    countries: [
      {
        id: 'nl', name: 'NL', fullName: 'Nederland', highlight: true, labelPos: [5.4, 52.2],
        coords: [
          [3.36,51.37],[3.68,51.45],[3.85,51.72],[4.05,51.98],[4.32,52.12],[4.58,52.46],
          [4.72,52.96],[5.08,52.93],[5.38,53.18],[5.85,53.36],[6.35,53.40],[6.86,53.43],
          [7.20,53.24],[7.08,52.98],[7.07,52.64],[6.72,52.62],[7.06,52.38],[6.82,52.00],
          [6.16,51.84],[5.95,51.72],[6.22,51.36],[6.08,51.06],[5.98,50.76],[5.68,50.78],
          [5.64,51.14],[5.12,51.28],[4.96,51.46],[4.46,51.45],[4.24,51.36],[3.98,51.22],
          [3.38,51.26],[3.36,51.37]
        ]
      },
      {
        id: 'be', name: 'BE', fullName: 'België', labelPos: [4.5, 50.6],
        coords: [
          [2.55,51.09],[3.38,51.26],[3.98,51.22],[4.24,51.36],[4.46,51.45],[4.96,51.46],
          [5.12,51.28],[5.64,51.14],[5.68,50.78],[6.02,50.75],[6.40,50.32],[6.14,50.13],
          [5.82,49.55],[5.48,49.50],[4.86,49.79],[4.76,50.12],[4.16,49.98],[3.68,50.34],
          [3.12,50.76],[2.58,50.80],[2.55,51.09]
        ]
      },
      {
        id: 'lu', name: '', fullName: 'Luxemburg',
        coords: [
          [6.02,50.18],[6.14,50.13],[6.53,49.81],[6.36,49.47],[5.82,49.55],[5.74,49.88],[6.02,50.18]
        ]
      },
      {
        id: 'de', name: 'Duitsland', fullName: 'Duitsland', labelPos: [10.4, 51.2],
        coords: [
          [8.65,54.90],[9.50,54.82],[10.12,54.36],[11.05,54.15],[12.10,54.18],[13.45,54.45],
          [14.22,53.88],[14.68,52.88],[14.74,51.85],[14.98,50.87],[13.84,50.75],[12.18,50.25],
          [13.84,48.77],[13.00,47.55],[11.65,47.55],[10.18,47.27],[9.55,47.54],[8.55,47.69],
          [7.58,47.59],[7.62,48.35],[8.22,48.98],[7.10,49.18],[6.36,49.47],[6.53,49.81],
          [6.14,50.13],[6.40,50.32],[6.02,50.75],[6.08,51.06],[6.22,51.36],[5.95,51.72],
          [6.16,51.84],[6.82,52.00],[7.06,52.38],[6.72,52.62],[7.07,52.64],[7.20,53.24],
          [7.78,53.70],[8.60,53.88],[8.96,54.18],[8.65,54.90]
        ]
      },
      {
        id: 'fr', name: 'Frankrijk', fullName: 'Frankrijk', labelPos: [2.4, 46.7],
        coords: [
          [2.55,51.09],[1.60,50.88],[1.38,50.10],[0.10,49.48],[-1.82,49.68],[-1.70,48.62],
          [-4.72,48.46],[-4.35,47.78],[-2.30,47.25],[-1.25,46.15],[-1.18,45.55],[-1.40,44.45],
          [-1.78,43.38],[-0.70,42.90],[0.75,42.75],[2.10,42.45],[3.18,42.44],[3.05,43.25],
          [4.35,43.45],[5.40,43.22],[6.70,43.35],[7.50,43.78],[6.88,44.65],[6.82,45.85],
          [6.02,46.22],[6.85,47.05],[7.58,47.59],[7.62,48.35],[8.22,48.98],[7.10,49.18],
          [6.36,49.47],[5.82,49.55],[5.48,49.50],[4.86,49.79],[4.76,50.12],[4.16,49.98],
          [3.68,50.34],[3.12,50.76],[2.58,50.80],[2.55,51.09]
        ]
      },
      {
        id: 'uk', name: 'VK', fullName: 'Verenigd Koninkrijk', labelPos: [-2.0, 53.6],
        coords: [
          [-5.70,50.08],[-4.15,50.35],[-2.45,50.62],[-0.80,50.78],[1.40,51.15],[1.76,52.48],
          [0.95,52.95],[0.35,52.95],[0.10,53.58],[-0.75,54.58],[-1.55,55.45],[-2.05,55.82],
          [-3.15,56.02],[-1.78,57.68],[-3.95,57.62],[-3.08,58.64],[-5.00,58.58],[-5.82,57.65],
          [-5.60,56.35],[-5.05,55.15],[-3.55,54.95],[-3.05,53.42],[-4.65,53.30],[-4.08,52.52],
          [-5.25,51.85],[-3.15,51.45],[-4.55,51.18],[-5.70,50.08]
        ]
      },
      {
        id: 'ie', name: 'IE', fullName: 'Ierland', labelPos: [-8.0, 53.2],
        coords: [
          [-6.10,52.20],[-6.05,53.35],[-6.20,54.05],[-5.45,54.65],[-6.10,55.22],[-7.40,55.35],
          [-8.45,54.85],[-9.85,54.25],[-10.10,53.50],[-9.50,52.85],[-10.35,51.90],[-9.40,51.48],
          [-7.95,51.85],[-6.10,52.20]
        ]
      },
      {
        id: 'es', name: 'Spanje', fullName: 'Spanje', labelPos: [-3.6, 40.3],
        coords: [
          [-9.25,42.95],[-8.00,43.72],[-5.65,43.58],[-3.75,43.46],[-1.78,43.38],[-0.70,42.90],
          [0.75,42.75],[2.10,42.45],[3.18,42.44],[2.15,41.35],[0.78,40.70],[-0.30,39.45],
          [0.18,38.75],[-0.70,37.60],[-2.15,36.75],[-4.45,36.68],[-5.55,36.02],[-6.35,36.58],
          [-7.40,37.20],[-7.10,38.10],[-7.32,39.00],[-6.85,40.25],[-6.50,41.45],[-7.20,41.95],
          [-8.85,41.88],[-9.25,42.95]
        ]
      },
      {
        id: 'pt', name: 'PT', fullName: 'Portugal', labelPos: [-8.2, 39.5],
        coords: [
          [-8.85,41.88],[-7.20,41.95],[-6.50,41.45],[-6.85,40.25],[-7.32,39.00],[-7.10,38.10],
          [-7.40,37.20],[-8.98,37.02],[-8.82,38.05],[-9.45,38.78],[-9.00,39.85],[-8.75,41.15],
          [-8.85,41.88]
        ]
      },
      {
        id: 'ch', name: 'CH', fullName: 'Zwitserland', labelPos: [8.2, 46.8],
        coords: [
          [6.02,46.22],[6.85,47.05],[7.58,47.59],[8.55,47.69],[9.55,47.54],[10.45,46.85],
          [10.12,46.25],[9.02,45.84],[7.85,45.95],[6.82,45.85],[6.02,46.22]
        ]
      },
      {
        id: 'at', name: 'AT', fullName: 'Oostenrijk', labelPos: [13.9, 47.6],
        coords: [
          [9.55,47.54],[10.18,47.27],[11.65,47.55],[13.00,47.55],[13.84,48.77],[15.05,48.95],
          [16.95,48.62],[17.08,48.05],[16.45,47.02],[15.65,46.65],[13.72,46.52],[12.25,46.70],
          [10.45,46.85],[9.55,47.54]
        ]
      },
      {
        id: 'it', name: 'Italië', fullName: 'Italië', labelPos: [12.8, 42.6],
        coords: [
          [6.82,45.85],[7.85,45.95],[9.02,45.84],[10.12,46.25],[10.45,46.85],[12.25,46.70],
          [13.72,46.52],[13.80,45.65],[12.35,45.42],[12.45,44.40],[13.65,43.55],[14.80,42.05],
          [16.15,41.88],[17.25,41.05],[18.45,40.15],[18.10,39.85],[17.20,40.42],[16.65,39.85],
          [17.15,39.05],[16.10,38.00],[15.65,38.18],[15.90,39.20],[15.00,40.40],[13.85,41.20],
          [12.25,41.78],[10.55,42.90],[10.15,43.95],[8.92,44.40],[7.50,43.78],[6.88,44.65],
          [6.82,45.85]
        ]
      },
      {
        id: 'it-sicily', name: '', fullName: 'Sicilië',
        coords: [
          [12.45,37.85],[13.65,38.15],[15.65,38.25],[15.20,36.70],[13.60,37.25],[12.45,37.85]
        ]
      },
      {
        id: 'it-sardinia', name: '', fullName: 'Sardinië',
        coords: [
          [8.20,40.95],[9.55,41.15],[9.80,39.20],[8.45,38.95],[8.20,40.95]
        ]
      },
      {
        id: 'dk', name: 'DK', fullName: 'Denemarken', labelPos: [9.5, 56.1],
        coords: [
          [8.65,54.90],[8.12,55.55],[8.22,56.85],[10.58,57.73],[10.45,56.95],[10.85,56.30],
          [10.05,55.65],[12.60,55.70],[12.15,54.85],[9.50,54.82],[8.65,54.90]
        ]
      }
    ]
  };

  // --------------------------------------------------------------------------
  // 8. SLIMME LAAG-COMBINATIES (presets)
  // --------------------------------------------------------------------------
  const LAYER_PRESETS = [
    {
      id: 'landschap',
      label: 'Landschap & reliëf',
      layers: { landscape: true, rainfall: false, population: false, grid: true },
      opacities: { landscape: 0.92, rainfall: 0.82, population: 0.85, grid: 0.85 },
      compare: 'none'
    },
    {
      id: 'neerslag-bevolking',
      label: 'Neerslag + Bevolking',
      layers: { landscape: false, rainfall: true, population: true, grid: true },
      opacities: { landscape: 0.85, rainfall: 0.88, population: 0.82, grid: 0.7 },
      compare: 'none'
    },
    {
      id: 'relief-neerslag',
      label: 'Reliëf + Neerslag',
      layers: { landscape: true, rainfall: true, population: false, grid: true },
      opacities: { landscape: 0.62, rainfall: 0.82, population: 0.82, grid: 0.75 },
      compare: 'none'
    },
    {
      id: 'schaal-nl',
      label: 'Vergelijk met Nederland',
      layers: { landscape: true, rainfall: false, population: true, grid: true },
      opacities: { landscape: 0.72, rainfall: 0.8, population: 0.78, grid: 0.9 },
      compare: 'nl'
    }
  ];

  // --------------------------------------------------------------------------
  // 9. ZIJPANEEL "ONTDEK DE KAART" — 3 KORTE ANALYSEVRAGEN (1 havo/vwo)
  // --------------------------------------------------------------------------
  const DISCOVERY_QUESTIONS = [
    {
      id: 'q1-neerslag-bevolking',
      nr: 1,
      badge: 'Neerslag + Bevolking',
      title: 'Waarom wonen bijna alle Australiërs aan de kust?',
      prompt: 'Zet Neerslag en Bevolkingsdichtheid & Steden tegelijk aan. Welk verband zie je tussen waar de meeste regen valt en waar de grote steden liggen?',
      preset: {
        layers: { landscape: false, rainfall: true, population: true, grid: true },
        opacities: { landscape: 0.8, rainfall: 0.88, population: 0.84, grid: 0.65 },
        compare: 'none'
      },
      hint: 'Vergelijk de donkerblauwe kustgebieden (veel neerslag) met de paarse dichtbevolkte gebieden rond Sydney, Melbourne, Brisbane en Perth. Kijk daarna naar het lichtgele binnenland.',
      options: [
        {
          text: 'De meeste mensen wonen in de nattere kustgebieden (oost, zuidoost en zuidwest); het kurkdroge binnenland (< 250 mm) is vrijwel leeg.',
          correct: true
        },
        {
          text: 'Mensen wonen juist het liefst midden in het droge binnenland, omdat het daar bijna nooit regent.',
          correct: false,
          feedback: 'Kijk nog eens goed naar de paarse vlekken en grote stadscirkels: die liggen juist aan de blauwe (nattere) randen van Australië, niet in het gele midden!'
        },
        {
          text: 'Er is geen enkel verband: de bevolking is overal in Australië precies gelijk verdeeld.',
          correct: false,
          feedback: 'De bevolkingsspreiding in Australië is juist heel ongelijk: bijna 90% woont in een smalle strook langs de nattere kusten.'
        }
      ],
      explanation: 'Precies! Mensen hebben zoet water, vruchtbare grond en een leefbaar klimaat nodig. Daarom is de <strong>bevolkingsspreiding</strong> sterk geconcentreerd aan de nattere oost-, zuidoost- en zuidwestkust. <em>Extra inzicht:</em> het natte uiterste noorden (bij Darwin) is tropisch heet en afgelegen, dus daar wonen toch veel minder mensen dan in het gematigde zuidoosten.'
    },
    {
      id: 'q2-relief-neerslag',
      nr: 2,
      badge: 'Landschap & Reliëf + Neerslag',
      title: 'Wat doet het Groot Australisch Scheidingsgebergte met de regen?',
      prompt: 'Combineer Landschap & Reliëf met Neerslag (schuif eventueel met de transparantie). Waarom is de smalle strook langs de oostkust veel natter dan de Outback erachter?',
      preset: {
        layers: { landscape: true, rainfall: true, population: false, grid: true },
        opacities: { landscape: 0.60, rainfall: 0.85, population: 0.8, grid: 0.7 },
        compare: 'none'
      },
      hint: 'Volg de roodbruine bergketen (▲) langs de oostkust. Aan welke kant van de bergen zie je diepblauw (veel regen) en aan welke kant wordt het ineens lichtgeel (droog)?',
      options: [
        {
          text: 'Vochtige zeewind uit de Grote Oceaan botst tegen het Scheidingsgebergte en regent uit aan de oostkust; achter de bergen (in de Outback) valt veel minder neerslag.',
          correct: true
        },
        {
          text: 'Het gebergte ligt aan de westkust bij Perth en houdt daar alle regen uit de Indische Oceaan tegen.',
          correct: false,
          feedback: 'Kijk op de kaart waar de bruine bergketen met ▲-symbolen ligt: helemaal langs de oostkust, niet bij Perth!'
        },
        {
          text: 'De Outback ligt hoger dan het Scheidingsgebergte, waardoor wolken alleen over zee blijven hangen.',
          correct: false,
          feedback: 'Het Groot Australisch Scheidingsgebergte (tot 2.228 m hoog) vormt juist de hoge barrière tussen de oostkust en de lagergelegen, droge Outback.'
        }
      ],
      explanation: 'Goed gecombineerd! Vochtige lucht vanaf de Grote Oceaan stijgt op tegen het <strong>Groot Australisch Scheidingsgebergte</strong> en geeft veel neerslag aan de oostkust (stuwingsneerslag). Achter de bergen daalt de lucht weer droog naar beneden (regenschaduw) — daar begint het droge binnenland van de <strong>Outback</strong>.'
    },
    {
      id: 'q3-schaal-coordinaten',
      nr: 3,
      badge: 'Coördinaten + Schaal (NL/Europa)',
      title: 'Hoe groot is Australië eigenlijk en welke keerkring loopt erdoorheen?',
      prompt: 'Zet Coördinatenraster en Landschap & Reliëf aan, en klik op "Nederland" bij Vergelijk grootte. Welke bijzondere lijn loopt vlak langs Alice Springs, en wat valt op aan de schaal?',
      preset: {
        layers: { landscape: true, rainfall: false, population: false, grid: true },
        opacities: { landscape: 0.88, rainfall: 0.8, population: 0.8, grid: 0.95 },
        compare: 'nl'
      },
      hint: 'Zoek de amberkleurige stippellijn op 23,5° ZB en sleep het oranje Nederland eens over de Outback of naar Tasmanië onderaan!',
      options: [
        {
          text: 'De Steenbokskeerkring (23,5° ZB) loopt dwars door de droge Outback, en Australië is enorm groot (± 185× Nederland) met uitgestrekte natuurlandschappen.',
          correct: true
        },
        {
          text: 'De Evenaar (0°) loopt dwars door Alice Springs, en Australië is ongeveer 5 keer zo groot als Nederland.',
          correct: false,
          feedback: 'Kijk naar de getallen op de verticale rand: Australië ligt tussen 10° ZB en 44° ZB (ten zuiden van de evenaar). En sleep Nederland eens rond: het past er wel 185 keer in!'
        },
        {
          text: 'De Kreeftskeerkring (23,5° NB) loopt door Australië, en heel Australië bestaat uit ingericht landschap.',
          correct: false,
          feedback: 'Let op ZB vs. NB! Op het zuidelijk halfrond ligt op 23,5° ZB de Steenbokskeerkring. En het grootste deel van het binnenland is juist natuurlandschap.'
        }
      ],
      explanation: 'Helemaal goed! Op <strong>23,5° ZB</strong> loopt de <strong>Steenbokskeerkring</strong> dwars door het midden van Australië. Omdat Australië bijna <strong>185× zo groot is als Nederland</strong> (en ruim 3× heel West-Europa) én grotendeels uit droog <strong>natuurlandschap</strong> bestaat, is de gemiddelde <strong>bevolkingsdichtheid</strong> maar ± 3,5 inw./km² (tegenover ± 525 inw./km² in Nederland).'
    }
  ];

  return {
    MAP_BOUNDS,
    AUS_COASTLINE,
    AUS_NEIGHBORS,
    AUS_STATE_BORDERS,
    AUS_STATE_LABELS,
    LANDSCAPE_ZONES,
    RAINFALL_CLASSES,
    RAINFALL_POLYGONS,
    POPULATION_CLASSES,
    POPULATION_POLYGONS,
    CITIES,
    PLACE_MARKERS,
    NL_OUTLINE,
    WEST_EUROPE_OUTLINE,
    LAYER_PRESETS,
    DISCOVERY_QUESTIONS
  };
})();
