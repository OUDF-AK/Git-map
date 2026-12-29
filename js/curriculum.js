/**
 * ============================================================================
 * INHOUD VAN DE WEBSITE — Aardrijkskunde
 * ============================================================================
 *
 * Zelf een nieuw model, opdracht of uitleg toevoegen?
 * Zoek het juiste hoofdstuk hieronder op en voeg een regel toe tussen [ ... ]
 * bij `links`. Gebruik als `type` één van:
 *   '3D-model' | 'Animatie' | 'Opdracht' | 'Uitleg'
 *
 * Voorbeelden om te kopiëren:
 *   {
 *     title: 'Alpiene Gletsjersimulatie',
 *     url: 'gletsjer-simulatie-3d/index.html',
 *     type: '3D-model',
 *     note: 'Van V-dal naar U-dal, morenen en terugtrekking'
 *   },
 *   {
 *     title: 'Waterval bij Schaffhausen',
 *     url: 'waterval-schaffhausen-3d/index.html',
 *     type: '3D-model',
 *     note: 'Terugschrijdende erosie in 3 fases'
 *   },
 *   {
 *     title: 'Platentektoniek & Aardbevingen',
 *     url: '#model=plate-tectonics',
 *     type: 'Animatie',
 *     note: 'Convergent, divergent en transform met uitleg en begrippen'
 *   },
 *   {
 *     title: 'Oefenopdracht kaartvaardigheden',
 *     url: 'https://voorbeeld.nl/opdracht',
 *     type: 'Opdracht',
 *     external: true
 *   }
 */

window.CURRICULUM_DATA = [
  {
    klas: '1',
    label: 'Klas 1',
    chapters: [
      {
        id: 'k1-h1',
        title: 'H1 Australië',
        description: '',
        links: [
          {
            title: 'Indeling van de aarde (3D) & Schaalniveaus',
            url: 'indeling-aarde-schaalniveaus/index.html',
            type: '3D-model',
            note: 'Draaibare 3D-wereldbol (evenaar, nulmeridiaan, halfronden, keerkringen & gradennet), vloeiende schaalniveaus-animaties (Wereldbol → Australië → Outback → Sydney én Wereldbol → Europa → Nederland → Utrecht) & 10 gekoppelde onderzoeksvragen'
          },
          {
            title: 'Interactieve thematische kaart van Australië',
            url: 'australie-kaart/index.html',
            type: 'Interactieve kaart',
            note: '6 kaartlagen (landschap & reliëf, vegetatie & natuurzones, neerslag, bevolkingsdichtheid, oorspronkelijke bevolking, coördinatenraster), schaalvergelijking NL/Europa, 11 plekken met landschapsfoto & 4 analysevragen'
          },
          {
            title: 'Oefenmodule H1 Australië: Coördinaten, Schaal, Landschap & Bevolking',
            url: 'australie-h1/index.html',
            type: 'Opdracht',
            note: '3 speelse rondes: coördinaten-jacht (wereldsteden & oefentoets), interactieve liniaal, kaartonderdelen, schaalniveaus, landschap & bevolking'
          }
        ]
      },
      {
        id: 'k1-h2',
        title: 'H2 Grote natuurlandschappen op aarde',
        description: '',
        links: []
      },
      {
        id: 'k1-h4',
        title: 'H4 Natuurrampen in Japan',
        description: '',
        links: [
          {
            title: 'Subductiezone & Natuurrampen in Japan (3D)',
            url: 'subductie-japan-3d/index.html',
            type: '3D-model',
            note: 'Interactieve 3D-maquette van de Pacifische plaat onder Japan in 6 fasen: Japantrog, subductie, grote asthenosfeer, smeltende oceanische plaat & magma, doorgesneden stratovulkaan, aardbeving (hypo-/epicentrum), tsunami-simulatie, opbouw van de aarde, begrippen & 6 oefenvragen'
          }
        ]
      },
      {
        id: 'k1-h5',
        title: 'H5 Land in Zuidoost-Azië: Indonesië',
        description: '',
        links: []
      },
      {
        id: 'k1-h8',
        title: 'H8 Brazilië: reus van Zuid-Amerika',
        description: '',
        links: []
      }
    ]
  },
  {
    klas: '2',
    label: 'Klas 2',
    chapters: [
      {
        id: 'k2-h1',
        title: 'H1 Waanzinnig China',
        description: '',
        links: []
      },
      {
        id: 'k2-h2',
        title: 'H2 Van de bergen naar de zee',
        description: '',
        links: [
          {
            title: 'Ontstaan van de Alpen (plooiingsgebergte & platentektoniek)',
            url: 'alpen-ontstaan/index.html',
            type: 'Animatie',
            note: 'Vloeiende tijdlijn in 4 fasen (150 mln j.g. → heden): Tethysoceaan, subductie, plooiing & dekbladen, opheffing vs. erosie, fossiel-spoor, Zoek & Klik en quiz (6 vragen)'
          },
          {
            title: 'De gesteentekringloop',
            url: 'gesteentekringloop/index.html',
            type: 'Animatie & schema',
            note: 'Basisschema én 2D-dwarsdoorsnede, animatie per proces, voorbeeldfoto’s per gesteente, sorteerspel en denkvragen'
          },
          {
            title: 'Soorten verwering (3D)',
            url: 'verwering/index.html',
            type: '3D-model',
            note: 'Mechanische (vorst & insolatie), chemische (oplossing & oxidatie) en biologische verwering, klimaatvergelijker, verschil met erosie, 6 casussen en quiz (7 vragen)'
          },
          {
            title: 'Grand Canyon: Ontstaan van een V-dal',
            url: 'modellen/grand-canyon-vdal.html',
            type: 'Animatie',
            note: 'Riviererosie, verwering, sedimentatie, opheffing, V-dal vs. U-dal & quiz'
          },
          {
            title: 'Gletsjer 3D',
            url: 'gletsjer-3d/index.html',
            type: '3D-model',
            note: 'Van V-dal naar U-dal, firnbekken, morenen en terugtrekking'
          },
          {
            title: 'Loop van de rivier 3D (Stroomgebied van de Rijn)',
            url: 'rivier-stroomgebied-3d/index.html',
            type: '3D-model',
            note: 'Verlengde Rijn (Alpen → Noordzee): waterscheiding, Bodensee, waterval bij Schaffhausen (+ doorsnede-lab), interactieve 3D meander → hoefijzermeer animatie, delta vs. gekanaliseerd, verval & verhang en 9 oefenvragen'
          },
          {
            title: 'Soorten kusten 3D (Aanslibbingskust & Afbraakkust)',
            url: 'modellen/soorten-kusten-3d.html',
            type: '3D-model',
            note: 'Aanslibbingskust, klifkust, waddenkust, opdrachten in 3D en eindquiz'
          },
          {
            title: 'Een reis langs de Rijn',
            url: 'https://arcg.is/1bX9101',
            type: 'Open StoryMap',
            external: true
          }
        ]
      },
      {
        id: 'k2-h3',
        title: 'H3 Het Midden-Oosten: regio van verschillen',
        description: '',
        links: []
      },
      {
        id: 'k2-h4',
        title: 'H4 Grenzeloos Europa',
        description: '',
        links: []
      },
      {
        id: 'k2-h5',
        title: 'H5 Nigeria: rijk en toch ook arm',
        description: '',
        links: []
      }
    ]
  },
  {
    klas: '3',
    label: 'Klas 3',
    chapters: [
      {
        id: 'k3-h8',
        title: 'H8 Een kwetsbare planeet',
        description: '',
        links: []
      },
      {
        id: 'k3-h1',
        title: 'H1 De Verenigde Staten in beeld',
        description: '',
        links: [
          {
            title: 'Opbouw van een Amerikaanse stad (Chicago)',
            url: 'modellen/chicago-opbouw.html',
            type: 'Interactieve kaart',
            note: 'Verken Downtown, de centrale stad en de suburbs rond Lake Michigan'
          },
          {
            title: 'Ontstaan van een agglomeratie',
            url: 'agglomeratie-ontstaan/index.html',
            type: 'Animatie & kaart',
            note: '4-fasen groei-animatie (CBD, suburbanisatie, agglomeratie, edge city & stadsgewest), echte kaarten/satellietbeelden (Chicago, LA, BosWash & Randstad), Zoek & Klik, Oorzaak → Gevolg en quiz (6 vragen)'
          },
          {
            title: 'Temperatuurverschillen & Factoren (VS)',
            url: 'vs-temperatuurfactoren/index.html',
            type: 'Interactieve kaart',
            note: 'Vergelijk echte 1991–2020 klimaatgrafieken op een Natural Earth-kaart (reliëf, zeestromen & breedtecirkels), bereken de jaaramplitude, verklaar verschillen in 3 stappen met de 5 temperatuurfactoren en oefen met 4 mystery-cases & 8 quizvragen'
          },
          {
            title: 'Binnenlandse migratie & Demografisch zwaartepunt (VS)',
            url: 'vs-migratie-zwaartepunt/index.html',
            type: 'Interactieve kaart',
            note: 'Snowbelt/Rustbelt vs. Sunbelt, geanimeerde migratiestromen, historisch US Census-zwaartepunt (1790–2020 met knikpunt 1950), 6 voorbeeldsteden, Push & Pull-sorteerder, kaartonderzoek en quiz (6 vragen)'
          }
        ]
      },
      {
        id: 'k3-h3',
        title: 'H3 Chili: het land waar de aarde ophoudt',
        description: '',
        links: [
          {
            title: 'El Niño & de Grote Oceaan (3D & kaart)',
            url: 'el-nino-3d/index.html',
            type: '3D-model',
            note: 'Interactief 3D-blokdiagram (thermocline, passaatwinden, Walker-circulatie & visserij), gekoppelde 2D-zeewatertemperatuurkaart, vergelijkingstabel met voorspelstand en 4-stappen quiz'
          },
          {
            title: 'Hoe ontstaat stuwingsneerslag?',
            url: 'stuwingsneerslag/index.html',
            type: 'Animatie',
            note: 'Doorsnede (schematisch & realistisch), loefzijde, lijzijde, regenschaduw, kaart & controlevragen'
          },
          {
            title: 'Hotspotvulkanisme: Hawaï 3D',
            url: 'modellen/hotspot-hawai.html',
            type: '3D-model',
            note: 'Draaibare 3D-bathymetrie, mantelpluim, hotspot en plaatbeweging'
          }
        ]
      },
      {
        id: 'k3-h5',
        title: 'H5 Verschillen in India',
        description: '',
        links: [
          {
            title: 'Zon, Aarde & Seizoenen 3D',
            url: 'seizoenen-3d/index.html',
            type: '3D-model',
            note: 'Aardas, zonnestand, daglengte en invalshoek per breedtegraad'
          },
          {
            title: 'ITCZ & Moesson in India',
            url: 'moesson-itcz-3d/index.html',
            type: '3D-model',
            note: 'Hadleycel, luchtdruk, verschuiving van de ITCZ en zomer-/wintermoesson'
          }
        ]
      },
      {
        id: 'k3-h2',
        title: 'H2 Nederland in 2050',
        description: '',
        links: []
      }
    ]
  },
  {
    klas: 'algemeen',
    label: 'Algemeen',
    emptyText: 'Binnenkort nieuwe kaarten, data en oefenmodules',
    chapters: [
      {
        id: 'kaarten-wereldkaart',
        title: 'Kaarten & Kaartvaardigheden',
        description: '',
        links: [
          {
            title: 'Verken de wereldkaart',
            url: 'wereldkaart/index.html',
            type: 'Interactieve kaart',
            note: 'Volle-breedte interactieve wereldatlas met reliëf (OSM/DEM), Köppen-Geiger klimaatzones, bevolking & welvaart (dichtheid, aantal, verstedelijking, levensverwachting, groei, kindertal), zeestromen, vulkanen & aardbevingen, plaatgrenzen, topografie en tijdzones'
          },
          {
            title: 'Kaartvaardigheden: Kaartlezen, Schaal & Kaartanalyse',
            url: 'kaartvaardigheden/index.html',
            type: 'Interactieve kaart',
            note: 'Algemene kaarttrainer (klas 1–3): Kaart-Inspector (4 kaartelementen & open-data kaarten o.a. Europa, NL en Amersfoort), Verbanden-Legger, Schaal & Liniaal met traptabel, Atlas-zoekvaktrainer, 12 begrippenkaarten & Kaart-Challenge'
          }
        ]
      },
      {
        id: 'landen-demografie',
        title: 'Landen cijfers vergelijken',
        description: '',
        links: [
          {
            title: 'Demografische cijfers per land vergelijken (1960–heden)',
            url: 'landen-vergelijken/index.html',
            type: 'Interactieve data',
            note: 'Vergelijk twee landen op bevolkingsgroei, geboorte- en sterftecijfer (demografisch transitiemodel), levensverwachting, vruchtbaarheid, verstedelijking, bevolkingsdichtheid en bevolkingsdiagram (leeftijdsopbouw) — met live Wereldbank-cijfers en een doorzoekbare tabel van ~217 landen'
          }
        ]
      },
      {
        id: 'alg-koppen-klimaat',
        title: 'Klimaatsysteem van Köppen',
        description: '',
        links: [
          {
            title: 'Klimaatsysteem van Köppen',
            url: 'koppen-klimaat/index.html',
            type: 'Uitleg & Oefening',
            note: 'Klimaatgrafieken lezen (De Bilt & 26 echte weerstations 1991–2020), interactief stappenplan, oefenquiz met wereldkaart-onthulling en spiekkaart'
          }
        ]
      },
      {
        id: 'alg-examentraining',
        title: 'Eindexamentraining (HAVO & VWO)',
        description: '',
        links: [
          {
            title: 'HAVO Aardrijkskunde Eindexamentrainer',
            url: 'havo-examentrainer/index.html',
            type: 'Open examentrainer',
            note: 'Oefen in 4 stappen met formuleren, AI-coach en AI-nakijken van officiële CE-vragen (2025 TV1 & TV2, 2026 TV1 & TV2 — 132 vragen, incl. bronnen, kaarten, spiekkaart & eigen voortgang)'
          },
          {
            title: 'VWO Aardrijkskunde Eindexamentrainer',
            url: 'vwo-examentrainer/index.html',
            type: 'Open examentrainer',
            note: 'Oefen in 4 stappen met formuleren, AI-coach en AI-nakijken van officiële CE-vragen (2025 TV1 & TV2, 2026 TV1 & TV2 — 134 vragen, incl. bronnen, kaarten, spiekkaart & eigen voortgang)'
          }
        ]
      }
    ]
  },
  {
    klas: 'handige-links',
    label: 'Handige links',
    emptyText: 'Binnenkort nieuwe links en modellen',
    chapters: [
      {
        id: 'alg-kaarten-gis',
        title: 'Interactieve kaarten & GIS',
        description: '',
        links: [
          {
            title: 'The True Size Of...',
            url: 'https://thetruesize.com/#',
            type: 'Open kaart',
            note: 'Vergelijk de echte grootte van landen zonder kaartvervorming',
            external: true
          },
          {
            title: 'Windy',
            url: 'https://www.windy.com/',
            type: 'Open kaart',
            note: 'Live interactieve kaart met wind, neerslag, temperatuur en stormen',
            external: true
          },
          {
            title: 'Meteoblue Klimaatdiagrammen',
            url: 'https://www.meteoblue.com/products/cityclimate',
            type: 'Open website',
            note: 'Klimaatdiagrammen en gemiddeld weer voor steden wereldwijd',
            external: true
          },
          {
            title: 'Topotijdreis',
            url: 'https://www.topotijdreis.nl',
            type: 'Open kaart',
            note: '200 jaar topografische kaarten van Nederland door de tijd heen',
            external: true
          },
          {
            title: 'Overstroom ik?',
            url: 'https://overstroomik.nl',
            type: 'Open kaart',
            note: 'Bekijk per postcode hoe hoog het water kan komen bij een overstroming',
            external: true
          },
          {
            title: 'Klimaateffectatlas',
            url: 'https://www.klimaateffectatlas.nl',
            type: 'Open kaart',
            note: 'Kaarten van Nederland voor hitte, droogte en wateroverlast',
            external: true
          },
          {
            title: 'Atlas Leefomgeving',
            url: 'https://www.atlasleefomgeving.nl',
            type: 'Open kaart',
            note: 'Luchtkwaliteit, geluid en natuur rond je eigen woonplaats',
            external: true
          }
        ]
      },
      {
        id: 'alg-3d-animaties',
        title: '3D-modellen & live animaties',
        description: '',
        links: [
          {
            title: 'Interactive Explainers (Animaties)',
            url: 'https://interactiveexplainers.com/animaties.html',
            type: 'Open animatie',
            note: 'Geanimeerde grafieken over bevolking, geboorte- en sterftecijfers',
            external: true
          },
          {
            title: 'Earth Nullschool',
            url: 'https://earth.nullschool.net',
            type: 'Open 3D-kaart',
            note: 'Live 3D-aardbol met actuele wereldwijde wind- en zeestromingen',
            external: true
          },
          {
            title: 'Ancient Earth Globe',
            url: 'https://dinosaurpictures.org/ancient-earth',
            type: 'Open 3D-kaart',
            note: 'Draaibare 3D-aardbol tot 750 miljoen jaar terug in de tijd (platentektoniek)',
            external: true
          },
          {
            title: 'Google Earth',
            url: 'https://earth.google.com',
            type: 'Open 3D-kaart',
            note: 'Verken landschappen, vulkanen en steden wereldwijd in 3D',
            external: true
          },
          {
            title: 'USGS Live Aardbevingen',
            url: 'https://earthquake.usgs.gov/earthquakes/map/',
            type: 'Open kaart',
            note: 'Live wereldkaart met alle recente aardbevingen op aarde',
            external: true
          },
          {
            title: 'Ventusky',
            url: 'https://www.ventusky.com',
            type: 'Open kaart',
            note: 'Geanimeerde live weerkaart voor wind, neerslag en luchtdruk',
            external: true
          }
        ]
      },
      {
        id: 'alg-links',
        title: 'Handige aardrijkskunde-links & data',
        description: '',
        links: [
          {
            title: 'NOS op 3: 8 miljard mensen',
            url: 'https://app.nos.nl/op3/8-miljard-mensen/#/',
            type: 'Open verhaal',
            note: 'Interactief verhaal over de groei en verdeling van de wereldbevolking',
            external: true
          },
          {
            title: 'The World Counts — Wereldbevolking',
            url: 'https://www.theworldcounts.com/humanity/populations/world-population',
            type: 'Open website',
            note: 'Live teller van de wereldbevolking, geboortes en sterftes',
            external: true
          },
          {
            title: 'World Bank Data (BBP: China, NL & VS)',
            url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.KN?end=2021&locations=CN-NL-US&start=1960&view=chart&year=2010',
            type: 'Open grafiek',
            note: 'Economische groei van China, Nederland en de VS vanaf 1960',
            external: true
          },
          {
            title: 'OpenFactBook',
            url: 'https://openfactbook.org/',
            type: 'Open website',
            note: 'Uitgebreide landenfeiten, kaarten en statistieken van over de hele wereld',
            external: true
          },
          {
            title: 'Gapminder (& Dollar Street)',
            url: 'https://www.gapminder.org',
            type: 'Open website',
            note: "Wereldstatistieken en foto's van echte gezinnen op inkomensniveau",
            external: true
          },
          {
            title: 'De Geobronnen',
            url: 'https://geobronnen.com',
            type: 'Open website',
            note: 'Actueel aardrijkskundenieuws, bronnen en uitleg voor het VO',
            external: true
          },
          {
            title: 'Global Volcanism Program',
            url: 'https://volcano.si.edu',
            type: 'Open website',
            note: 'Overzicht van alle actieve vulkanen en uitbarstingen wereldwijd',
            external: true
          }
        ]
      },
      {
        id: 'alg-spellen',
        title: 'Aardrijkskunde-spellen',
        description: '',
        links: [
          {
            title: 'WorldGuessr',
            url: 'https://www.worldguessr.com/',
            type: 'Speel spel',
            note: 'Gratis Street View-raadspel: ontdek waar ter wereld je bent gedropt',
            external: true
          },
          {
            title: 'GeoGuessr',
            url: 'https://www.geoguessr.com/',
            type: 'Speel spel',
            note: 'Het bekende Street View-aardrijkskundespel',
            external: true
          },
          {
            title: 'GeoHints',
            url: 'https://geohints.com/',
            type: 'Open website',
            note: 'Herken landen aan verkeersborden, kentekens, paaltjes en landschap (tips bij GeoGuessr)',
            external: true
          },
          {
            title: 'Worldle',
            url: 'https://worldle.teuteuf.fr/',
            type: 'Speel spel',
            note: 'Raad elke dag een land aan de hand van de omtrek en afstand',
            external: true
          },
          {
            title: 'GeoSlice',
            url: 'https://geoslice.net/#',
            type: 'Speel spel',
            note: 'Verdeel landen en continenten zo precies mogelijk in gelijke bevolkingshelften',
            external: true
          },
          {
            title: 'Seterra Topografie',
            url: 'https://www.seterra.com',
            type: 'Speel spel',
            note: 'Oefen landen, hoofdsteden, rivieren en gebergten met kaartquizzen',
            external: true
          }
        ]
      },
      {
        id: 'alg-beeldmateriaal',
        title: 'Beeldmateriaal',
        description: '',
        links: [
          {
            title: 'Ruben Terlou',
            url: 'https://rubenterlou.com/',
            type: 'Open website',
            note: 'Documentaireseries en fotografie over China en Azië (o.a. Langs de oevers van de Yangtze en De wereld van de Chinezen)',
            external: true
          },
          {
            title: 'Johnny Harris (YouTube)',
            url: 'https://www.youtube.com/@johnnyharris',
            type: 'Open YouTube',
            note: 'Visuele aardrijkskunde- en geopolitiekvideo’s met duidelijke kaarten over grenzen, klimaat en de wereld',
            external: true
          },
          {
            title: 'ROCAnews (YouTube)',
            url: 'https://www.youtube.com/@rocanews',
            type: 'Open YouTube',
            note: 'Reportages en reisdocumentaires van over de hele wereld over regio’s, culturen en actuele vraagstukken',
            external: true
          },
          {
            title: 'NOS+ (YouTube)',
            url: 'https://www.youtube.com/@nosplus',
            type: 'Open YouTube',
            note: 'Heldere uitlegvideo’s (voorheen NOS op 3) over wereldnieuws, klimaat, geopolitiek, economie en achtergronden',
            external: true
          },
          {
            title: 'Business Insider — Moderne slavernij (YouTube)',
            url: 'https://www.youtube.com/watch?v=A2WoI4e50XU',
            type: 'Bekijk video',
            note: 'Documentaire-onderzoek over moderne slavernij, wereldwijde productieketens, arbeidsomstandigheden en ongelijkheid',
            external: true
          }
        ]
      }
    ]
  }
];
