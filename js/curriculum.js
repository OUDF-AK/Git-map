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
            title: 'Indeling van de aarde & Schaalniveaus',
            url: 'indeling-aarde-schaalniveaus/index.html',
            type: '3D-model',
            note: 'Draai de 3D-wereldbol met evenaar, halfronden en keerkringen en zoom in van wereld naar stad'
          },
          {
            title: 'Kaart van Australië',
            url: 'australie-kaart/index.html',
            type: 'Interactieve kaart',
            note: 'Ontdek landschap, klimaat, neerslag en bevolking van Australië op 6 kaartlagen'
          },
          {
            title: 'Oefenmodule Australië',
            url: 'australie-h1/index.html',
            type: 'Opdracht',
            note: 'Oefen met coördinaten, schaal, kaartonderdelen, landschap en bevolking'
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
            title: 'Subductie & Natuurrampen in Japan',
            url: 'subductie-japan-3d/index.html',
            type: '3D-model',
            note: 'Bekijk hoe subductie bij Japan leidt tot vulkanisme, aardbevingen en een tsunami'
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
            title: 'Ontstaan van de Alpen',
            url: 'alpen-ontstaan/index.html',
            type: 'Animatie',
            note: 'Volg hoe botsende aardplaten een zeebodem opplooien tot een hoog gebergte'
          },
          {
            title: 'De gesteentekringloop',
            url: 'gesteentekringloop/index.html',
            type: 'Animatie & schema',
            note: 'Ontdek hoe stollings-, sediment- en metamorf gesteente in elkaar overgaan'
          },
          {
            title: 'Soorten verwering',
            url: 'verwering/index.html',
            type: '3D-model',
            note: 'Vergelijk mechanische, chemische en biologische verwering en het verschil met erosie'
          },
          {
            title: 'Grand Canyon: ontstaan van een V-dal',
            url: 'modellen/grand-canyon-vdal.html',
            type: 'Animatie',
            note: 'Zie hoe riviererosie, verwering en opheffing een diep V-dal uitslijten'
          },
          {
            title: 'Gletsjer',
            url: 'gletsjer-3d/index.html',
            type: '3D-model',
            note: 'Van V-dal naar U-dal, firnbekken, morenen en terugtrekking'
          },
          {
            title: 'Loop van de rivier (de Rijn)',
            url: 'rivier-stroomgebied-3d/index.html',
            type: '3D-model',
            note: 'Volg de Rijn van bron tot delta met waterval, meanders, hoefijzermeer en verhang'
          },
          {
            title: 'Soorten kusten',
            url: 'modellen/soorten-kusten-3d.html',
            type: '3D-model',
            note: 'Vergelijk aanslibbingskust, klifkust en waddenkust in 3D'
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
            note: 'Volg in 4 fasen hoe steden uitgroeien tot een agglomeratie en stadsgewest'
          },
          {
            title: 'Temperatuurfactoren in de VS',
            url: 'vs-temperatuurfactoren/index.html',
            type: 'Interactieve kaart',
            note: 'Vergelijk klimaatgrafieken op de kaart en verklaar verschillen met de 5 temperatuurfactoren'
          },
          {
            title: 'Binnenlandse migratie in de VS',
            url: 'vs-migratie-zwaartepunt/index.html',
            type: 'Interactieve kaart',
            note: 'Verken de trek van Snowbelt naar Sunbelt, push- en pullfactoren en het zwaartepunt'
          }
        ]
      },
      {
        id: 'k3-h3',
        title: 'H3 Chili: het land waar de aarde ophoudt',
        description: '',
        links: [
          {
            title: 'El Niño & de Grote Oceaan',
            url: 'el-nino-3d/index.html',
            type: '3D-model',
            note: 'Zie hoe passaatwinden, zeewatertemperaturen en neerslag omslaan tijdens El Niño'
          },
          {
            title: 'Hoe ontstaat stuwingsneerslag?',
            url: 'stuwingsneerslag/index.html',
            type: 'Animatie',
            note: 'Volg stijgende lucht aan de loefzijde en de droge regenschaduw aan de lijzijde'
          },
          {
            title: 'Hotspotvulkanisme: Hawaï',
            url: 'modellen/hotspot-hawai.html',
            type: '3D-model',
            note: 'Zie hoe een bewegende oceaanplaat boven een hotspot een eilandenketen vormt'
          }
        ]
      },
      {
        id: 'k3-h5',
        title: 'H5 Verschillen in India',
        description: '',
        links: [
          {
            title: 'Zon, Aarde & Seizoenen',
            url: 'seizoenen-3d/index.html',
            type: '3D-model',
            note: 'Aardas, zonnestand, daglengte en invalshoek per breedtegraad'
          },
          {
            title: 'ITCZ & Moesson in India',
            url: 'moesson-itcz-3d/index.html',
            type: '3D-model',
            note: 'Hadleycel, luchtdruk, verschuiving van de ITCZ en zomer- en wintermoesson'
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
            note: 'Interactieve wereldatlas met reliëf, klimaat, bevolking, plaatgrenzen en zeestromen'
          },
          {
            title: 'Kaartvaardigheden',
            url: 'kaartvaardigheden/index.html',
            type: 'Interactieve kaart',
            note: 'Oefen kaartelementen, schaal berekenen, kaartanalyse en verbanden leggen'
          }
        ]
      },
      {
        id: 'landen-demografie',
        title: 'Landen cijfers vergelijken',
        description: '',
        links: [
          {
            title: 'Landen vergelijken',
            url: 'landen-vergelijken/index.html',
            type: 'Interactieve data',
            note: 'Vergelijk twee landen op bevolkingsgroei, geboorte- en sterftecijfer en leeftijdsopbouw'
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
            note: 'Leer klimaatgrafieken lezen en bepaal het juiste Köppen-klimaat met het stappenplan'
          }
        ]
      },
      {
        id: 'alg-examentraining',
        title: 'Eindexamentraining (HAVO & VWO)',
        description: '',
        links: [
          {
            title: 'HAVO Eindexamentrainer',
            url: 'havo-examentrainer/index.html',
            type: 'Open examentrainer',
            note: 'Oefen officiële havo-examenvragen (2025–2026) met stappenplan, bronnen en AI-feedback'
          },
          {
            title: 'VWO Eindexamentrainer',
            url: 'vwo-examentrainer/index.html',
            type: 'Open examentrainer',
            note: 'Oefen officiële vwo-examenvragen (2025–2026) met stappenplan, bronnen en AI-feedback'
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
