/* ==========================================================================
   AK-OUDF.NL — Domeindata voor "Ontstaan van een agglomeratie"
   Klas 3 havo/vwo · H1 De Verenigde Staten in beeld
   100% eigen uitleg, casussen en open kaartcoördinaten.
   ========================================================================== */

(function () {
  'use strict';

  var PHASES = [
    {
      id: 0,
      shortTitle: 'Fase 1',
      years: 'ca. 1880–1920',
      title: 'Compacte centrale stad & losse dorpen',
      summary:
        'De meeste mensen wonen lopend of per tram dicht bij hun werk in de haven, de fabrieken en het CBD (Downtown). Rondom de stad ligt open landbouwgrond met duidelijke, losse buurdorpen.',
      bullets: [
        '<strong>Centrale stad (CBD / Downtown):</strong> kantoren, winkels, station en bestuur zitten compact bij elkaar aan de rivier.',
        '<strong>Hoge bebouwingsdichtheid:</strong> zonder personenauto blijft de stad klein; de spoorlijn vormt de snelste verbinding.',
        '<strong>Duidelijke scheiding:</strong> tussen Riverton en buurdorpen als Oakdale, Millbrook en Pinehurst ligt veel open groen.'
      ],
      misconception:
        '<strong>Let op:</strong> In deze beginfase vallen de stadsgrens en het gemeentebord nog vrijwel samen. Dat blijft niet zo.'
    },
    {
      id: 1,
      shortTitle: 'Fase 2',
      years: 'ca. 1920–1960',
      title: 'Auto, snelwegen & begin van suburbanisatie',
      summary:
        'Door stijgende welvaart, massaal autobezit en de aanleg van brede snelwegen (interstates) en een ringweg trekken veel huishoudens uit de drukke binnenstad naar ruimere, groenere suburbs.',
      bullets: [
        '<strong>Suburbanisatie:</strong> wonen verschuift van de centrale stad naar eengezinswoningen met tuin in de voorsteden.',
        '<strong>Bereikbaarheid op afstand:</strong> de auto maakt kilometers ineens sneller aflegbaar (horizontale relatie via de weg).',
        '<strong>Eerste pendelstromen:</strong> overdag werken mensen nog vaak in Downtown; ’s avonds rijden ze terug naar hun suburb.'
      ],
      misconception:
        '<strong>Denkfout vermijden:</strong> Suburbanisatie ontstaat niet door één oorzaak. Autobezit, snelwegen, woonwensen én betaalbare bouwgrond buiten de stad versterken elkaar.'
    },
    {
      id: 2,
      shortTitle: 'Fase 3',
      years: 'ca. 1960–1995',
      title: 'Vastgroeien tot een agglomeratie',
      summary:
        'Door aanhoudende suburbanisatie en lage dichtheid (urban sprawl) groeien Riverton, de nieuwe suburbs en twee voormalige buurdorpen (Oakdale en Millbrook) fysiek aan elkaar vast.',
      bullets: [
        '<strong>Agglomeratie:</strong> één aaneengesloten bebouwd gebied, dwars over de gestippelde gemeentegrenzen heen.',
        '<strong>Edge city bij knooppunt:</strong> bij het grote snelwegknooppunt Westgate ontstaan kantoren, hotels en winkelcentra buiten het oude centrum.',
        '<strong>Nieuwe problemen:</strong> meer autokilometers zorgen voor files op de invalswegen en druk op open landschap.'
      ],
      misconception:
        '<strong>Belangrijkste misconceptie:</strong> De gestippelde <em>gemeentegrens</em> houdt de bebouwing niet tegen. Een agglomeratie stopt niet bij het gemeentebord!'
    },
    {
      id: 3,
      shortTitle: 'Fase 4',
      years: 'Heden',
      title: 'Agglomeratie, stadsgewest & netwerk',
      summary:
        'Om de aaneengesloten agglomeratie heen ligt een nog ruimere ring van losse forensendorpen. Daar zit nog groen tussen, maar via dagelijkse pendelstromen vormen ze samen het stadsgewest.',
      bullets: [
        '<strong>Agglomeratie (fysiek):</strong> de centrale stad plus alle woonwijken en dorpen die er zonder onderbreking aan vastzitten.',
        '<strong>Stadsgewest (functioneel):</strong> ook Cedar Falls, Pinehurst, Greenfield en Clearwater horen erbij dankzij intensief woon-werkverkeer.',
        '<strong>Meerkernig netwerk:</strong> er wordt niet alleen naar Downtown gependeld, maar ook van suburb naar edge cities (Westgate & Northcross).'
      ],
      misconception:
        '<strong>Verschil onthouden:</strong> <em>Agglomeratie</em> kijk je af aan de <strong>bebouwing</strong> (vastgegroeid?). <em>Stadsgewest</em> kijk je af aan de <strong>pendel</strong> (dagelijks verbonden?).'
    }
  ];

  // Live kengetallen (geïnterpoleerd langs t in [0..3])
  var KPI_KEYFRAMES = [
    { t: 0.0, year: 1880, suburbShare: 6,  builtIndex: 100, commuteKm: 2.4 },
    { t: 1.0, year: 1925, suburbShare: 21, builtIndex: 235, commuteKm: 6.1 },
    { t: 2.0, year: 1970, suburbShare: 52, builtIndex: 520, commuteKm: 13.8 },
    { t: 3.0, year: 2025, suburbShare: 67, builtIndex: 740, commuteKm: 19.6 }
  ];

  var CONCEPTS = [
    {
      id: 'centrale-stad',
      term: 'Centrale stad (CBD)',
      scale: 'Lokaal / regionaal',
      definition:
        'De oorspronkelijke kernstad van een stedelijk gebied. In het hart ligt het Central Business District (CBD / Downtown) met hoge kantoorgebouwen, winkels, bestuur en belangrijke vervoersknooppunten.',
      example: 'In de VS is Downtown Chicago (rond The Loop) een klassiek voorbeeld van een compact CBD aan het water.',
      contrast: 'In oude Europese binnensteden wonen relatief veel mensen in het centrum; in een Amerikaans CBD overheersen werk en hoogbouw.'
    },
    {
      id: 'suburbanisatie',
      term: 'Suburbanisatie',
      scale: 'Regionaal proces',
      definition:
        'Het proces waarbij inwoners (en later ook bedrijven en winkels) vanuit de drukke centrale stad verhuizen naar ruimere, groenere voorsteden (suburbs) langs snelwegen en spoorlijnen.',
      example: 'Na de Tweede Wereldoorlog groeiden rond veel Amerikaanse steden enorme wijken met vrijstaande huizen en brede opritten.',
      contrast: 'Verwar suburbanisatie niet met verstedelijking: bij suburbanisatie verhuist de stedelijke bevolking verder naar buiten.'
    },
    {
      id: 'agglomeratie',
      term: 'Agglomeratie',
      scale: 'Fysieke eenheid',
      definition:
        'Een centrale stad samen met alle suburbs en omliggende plaatsen die er fysiek aan vast zijn gegroeid. Je ziet één aaneengesloten bebouwd gebied, dwars over gemeentegrenzen heen.',
      example: 'Riverton, Oakdale en Millbrook zijn losse gemeenten, maar vormen samen één agglomeratie zodra het open land ertussen is volgebouwd.',
      contrast: 'Een gemeentegrens is bestuurlijk (politiek); een agglomeratiegrens zie je met je ogen op de kaart of op een satellietfoto.'
    },
    {
      id: 'stadsgewest',
      term: 'Stadsgewest',
      scale: 'Functionele eenheid',
      definition:
        'Het ruimere gebied rondom een stad dat economisch en sociaal met de stad verbonden is door dagelijkse pendelstromen (woon-werkverkeer, winkelen, studie). Ook dorpen waar nog groen tussen ligt horen erbij.',
      example: 'Clearwater en Pinehurst liggen los van de agglomeratie, maar toch reist een groot deel van de inwoners dagelijks naar werk in Riverton.',
      contrast: 'Agglomeratie = fysiek vastgegroeid. Stadsgewest = functioneel verbonden via horizontale relaties (pendel).'
    },
    {
      id: 'edge-city',
      term: 'Edge city',
      scale: 'Regionaal knooppunt',
      definition:
        'Een modern werk-, kantoren- en winkelcentrum aan de buitenrand van een agglomeratie, meestal bij een groot snelwegknooppunt of afrit. Overdag werken er vaak meer mensen dan er wonen.',
      example: 'Rond ringwegen van Amerikaanse steden (zoals langs de I-90 bij Chicago) liggen grootschalige kantorenparken en malls.',
      contrast: 'Een gewone suburb is vooral om te wonen; een edge city heeft zelf een sterk werk- en voorzieningencentrum.'
    },
    {
      id: 'urban-sprawl',
      term: 'Urban sprawl',
      scale: 'Ruimtelijk patroon',
      definition:
        'Uitgestrekte, ongeplande uitwaaiering van bebouwing met een lage bevolkingsdichtheid. Woonwijken, winkelparken en wegen nemen veel ruimte in en zijn sterk gericht op de auto.',
      example: 'Los Angeles staat bekend om extreme urban sprawl over tientallen kilometers brede dalen en snelwegcorridors.',
      contrast: 'In Nederland wordt nieuwbouw vaker geconcentreerd (compacte stad); in veel Amerikaanse regio’s is de groei veel verspreider.'
    },
    {
      id: 'megalopolis',
      term: 'Megalopolis',
      scale: 'Continentaal',
      definition:
        'Een enorme stedelijke corridor waarin meerdere agglomeraties en stadsgewesten langs een belangrijke vervoersas naar elkaar toe of aan elkaar groeien.',
      example: 'BosWash in het noordoosten van de VS (Boston – New York – Philadelphia – Baltimore – Washington D.C.).',
      contrast: 'Een agglomeratie draait om één centrale stad; een megalopolis koppelt meerdere grote agglomeraties over honderden kilometers.'
    }
  ];

  // Buitenrand-labels op de groei-animatie (genormaliseerde coördinaten [0..1])
  // De ankerposities (ax, ay) komen overeen met de echte getekende elementen in canvas-anim.js.
  var CANVAS_LABELS = [
    {
      id: 'lbl-cbd',
      conceptId: 'centrale-stad',
      text: 'CBD / Downtown',
      side: 'left',
      ax: 0.485,
      ay: 0.495,
      targetY: 0.28,
      minT: 0.0,
      maxT: 3.0
    },
    {
      id: 'lbl-spoor',
      conceptId: 'centrale-stad',
      text: 'Spoorlijn & haven',
      side: 'left',
      ax: 0.43,
      ay: 0.545,
      targetY: 0.45,
      minT: 0.0,
      maxT: 0.95
    },
    {
      id: 'lbl-los-dorp',
      conceptId: 'stadsgewest',
      text: 'Los buurdorp (Oakdale)',
      side: 'right',
      ax: 0.635,
      ay: 0.425,
      targetY: 0.44,
      minT: 0.0,
      maxT: 1.55
    },
    {
      id: 'lbl-mun-border',
      conceptId: 'agglomeratie',
      text: 'Gemeentegrens',
      side: 'right',
      ax: 0.585,
      ay: 0.33,
      targetY: 0.22,
      minT: 0.0,
      maxT: 3.0
    },
    {
      id: 'lbl-suburb',
      conceptId: 'suburbanisatie',
      text: 'Nieuwe suburbs',
      side: 'left',
      ax: 0.365,
      ay: 0.415,
      targetY: 0.43,
      minT: 0.7,
      maxT: 3.0
    },
    {
      id: 'lbl-interstate',
      conceptId: 'urban-sprawl',
      text: 'Snelweg & ringweg',
      side: 'right',
      ax: 0.665,
      ay: 0.56,
      targetY: 0.52,
      minT: 0.85,
      maxT: 1.85
    },
    {
      id: 'lbl-agglo',
      conceptId: 'agglomeratie',
      text: 'Agglomeratie',
      side: 'left',
      ax: 0.355,
      ay: 0.585,
      targetY: 0.58,
      minT: 1.65,
      maxT: 3.0
    },
    {
      id: 'lbl-edge',
      conceptId: 'edge-city',
      text: 'Edge city (Westgate)',
      side: 'right',
      ax: 0.645,
      ay: 0.59,
      targetY: 0.46,
      minT: 1.65,
      maxT: 3.0
    },
    {
      id: 'lbl-sprawl',
      conceptId: 'urban-sprawl',
      text: 'Urban sprawl',
      side: 'right',
      ax: 0.615,
      ay: 0.695,
      targetY: 0.62,
      minT: 1.9,
      maxT: 3.0
    },
    {
      id: 'lbl-metro',
      conceptId: 'stadsgewest',
      text: 'Stadsgewest',
      side: 'right',
      ax: 0.855,
      ay: 0.655,
      targetY: 0.77,
      minT: 2.35,
      maxT: 3.0
    }
  ];

  // Echte kaart-presets (open data via Leaflet: CartoDB Positron / OSM + Esri World Imagery)
  var MAP_PRESETS = [
    {
      id: 'chicago',
      label: 'Chicago',
      region: 'VS · Illinois',
      scaleLabel: 'Regionaal schaalniveau',
      mapTitle: 'Chicago — Centrale stad & suburbs',
      center: [41.8781, -87.82],
      zoom: 9,
      intro:
        'Chicago ligt aan de westoever van Lake Michigan. Door het meer kan de stad alleen naar het westen, noorden en zuiden uitgroeien: een halve waaier langs kaarsrechte interstates en spoorlijnen.',
      bullets: [
        '<strong>Centrale stad (Chicago):</strong> compact Downtown (The Loop) aan het meer met hoogbouw en historische wijken.',
        '<strong>Aaneengesloten agglomeratie:</strong> buurgemeenten zoals Evanston, Oak Park en Cicero zitten fysiek vast aan de stad.',
        '<strong>Stadsgewest (Chicagoland):</strong> zelfs verderop gelegen suburbs en edge cities langs de I-90 en I-88 zijn via pendel verbonden.'
      ],
      tip: '<strong>Vergelijk met satellietbeeld:</strong> zie je de scherpe rechte kustlijn en hoe het grijze stratenraster ver voorbij de stadsgrens doorloopt?',
      legend: [
        { color: '#8f2d14', fill: 'rgba(143,45,20,0.34)', label: 'Centrale stad / Downtown' },
        { color: '#1f4539', fill: 'rgba(31,69,57,0.16)', label: 'Agglomeratie (aaneengesloten)' },
        { color: '#b45309', fill: 'rgba(217,119,6,0.06)', dash: true, label: 'Stadsgewest (pendelzone)' }
      ],
      overlays: {
        core: [
          [42.02, -87.66], [42.02, -87.80], [41.94, -87.83], [41.88, -87.77],
          [41.78, -87.75], [41.65, -87.66], [41.65, -87.53], [41.76, -87.55],
          [41.88, -87.61], [41.96, -87.64]
        ],
        agglo: [
          [42.22, -87.80], [42.18, -88.02], [42.04, -88.14], [41.88, -88.12],
          [41.72, -88.05], [41.58, -87.86], [41.57, -87.52], [41.64, -87.48],
          [41.73, -87.54], [41.88, -87.61], [42.03, -87.67], [42.16, -87.74]
        ],
        metro: [
          [42.44, -87.82], [42.39, -88.24], [42.14, -88.42], [41.84, -88.44],
          [41.54, -88.24], [41.44, -87.82], [41.49, -87.34], [41.64, -87.30],
          [41.75, -87.53], [41.90, -87.60], [42.08, -87.67], [42.30, -87.77]
        ],
        markers: [
          { lat: 41.8781, lng: -87.6298, name: 'Downtown (The Loop)' },
          { lat: 42.0451, lng: -87.6877, name: 'Evanston (vastgegroeid)' },
          { lat: 41.7859, lng: -88.1473, name: 'Naperville (suburb / edge)' }
        ]
      }
    },
    {
      id: 'los-angeles',
      label: 'Los Angeles',
      region: 'VS · Californië',
      scaleLabel: 'Regionaal schaalniveau',
      mapTitle: 'Los Angeles — Autogerichte urban sprawl',
      center: [33.98, -118.08],
      zoom: 9,
      intro:
        'Los Angeles is het bekendste voorbeeld van extreme urban sprawl: een enorm tapijt van lage woonwijken en brede snelwegen dat zich uitstrekt tussen de Stille Oceaan en de bergen.',
      bullets: [
        '<strong>Meerkernig:</strong> naast Downtown LA zijn Santa Monica, Century City, Anaheim en Long Beach eigen grote werk- en winkelkernen.',
        '<strong>Autogericht:</strong> brede freeways (zoals I-405 en I-10) verbinden woonwijken die tientallen kilometers uit elkaar liggen.',
        '<strong>Natuurlijke grenzen:</strong> de kust en de bergketens dwingen de sprawl door de dalen richting het oosten (Inland Empire).'
      ],
      tip: '<strong>Let op op satellietbeeld:</strong> in plaats van één duidelijk centrum zie je een gigantisch grijs raster dat de dalen tussen de bergen vult.',
      legend: [
        { color: '#8f2d14', fill: 'rgba(143,45,20,0.34)', label: 'Downtown LA' },
        { color: '#5b3e8c', fill: 'rgba(91,62,140,0.32)', label: 'Suburbane nevenkern' },
        { color: '#1f4539', fill: 'rgba(31,69,57,0.16)', label: 'Aaneengesloten urban sprawl' }
      ],
      overlays: {
        core: [
          [34.085, -118.29], [34.08, -118.21], [34.01, -118.21], [34.01, -118.29]
        ],
        agglo: [
          [34.28, -118.60], [34.29, -118.25], [34.18, -118.02], [34.15, -117.70],
          [33.95, -117.64], [33.70, -117.76], [33.66, -117.98], [33.72, -118.28],
          [33.86, -118.42], [34.04, -118.52], [34.18, -118.64]
        ],
        metro: [
          [34.36, -118.72], [34.34, -117.90], [34.18, -117.28], [33.88, -117.26],
          [33.54, -117.66], [33.64, -118.06], [33.70, -118.36], [34.02, -118.66]
        ],
        secondary: [
          { lat: 34.0195, lng: -118.4912, name: 'Santa Monica' },
          { lat: 33.7701, lng: -118.1937, name: 'Long Beach' },
          { lat: 33.8366, lng: -117.9143, name: 'Anaheim / Orange' }
        ],
        markers: [
          { lat: 34.0522, lng: -118.2437, name: 'Downtown LA' }
        ]
      }
    },
    {
      id: 'boswash',
      label: 'BosWash-corridor',
      region: 'VS · Noordoosten',
      scaleLabel: 'Continentaal schaalniveau',
      mapTitle: 'BosWash — Megalopolis aan de oostkust',
      center: [40.45, -74.05],
      zoom: 6,
      intro:
        'Langs de Amerikaanse noordoostkust liggen vijf enorme metropoolregio’s dicht op elkaar. Samen vormen zij een ruim 700 km lange stedelijke as: de megalopolis BosWash.',
      bullets: [
        '<strong>Ketting van agglomeraties:</strong> Boston, New York, Philadelphia, Baltimore en Washington D.C. zijn via snelwegen en snelle treinen (I-95 / Amtrak) verweven.',
        '<strong>Schaalsprong:</strong> op continentaal schaalniveau zie je geen losse wijken meer, maar hoe stadsgewesten samensmelten tot één corridor.',
        '<strong>Geen aaneengesloten betonmuur:</strong> tussen de agglomeraties liggen nog stukken bos en landbouwgrond, maar functioneel is het één economisch hart.'
      ],
      tip: '<strong>Vergelijk met schaal:</strong> zoom eens twee stappen in bij New York en zie hoe groot alleen al één schakel van BosWash is.',
      legend: [
        { color: '#8f2d14', fill: 'rgba(143,45,20,0.40)', label: 'Grote centrale agglomeratie' },
        { color: '#b45309', fill: 'rgba(217,119,6,0.14)', dash: true, label: 'Megalopolis-corridor (BosWash)' }
      ],
      overlays: {
        corridor: [
          [42.65, -70.65], [42.40, -71.55], [41.55, -73.05], [40.95, -74.65],
          [40.15, -75.85], [39.25, -77.35], [38.65, -77.35], [38.75, -76.55],
          [39.55, -75.20], [40.35, -73.95], [41.15, -72.60], [41.65, -70.85]
        ],
        hubs: [
          { lat: 42.3601, lng: -71.0589, name: 'Boston', r: 34000 },
          { lat: 40.7128, lng: -74.0060, name: 'New York', r: 48000 },
          { lat: 39.9526, lng: -75.1652, name: 'Philadelphia', r: 34000 },
          { lat: 39.2904, lng: -76.6122, name: 'Baltimore', r: 24000 },
          { lat: 38.9072, lng: -77.0369, name: 'Washington D.C.', r: 32000 }
        ],
        markers: []
      }
    },
    {
      id: 'randstad',
      label: 'Amsterdam / Randstad',
      region: 'NL · Transfer dichtbij',
      scaleLabel: 'Vergelijking (NL)',
      mapTitle: 'Amsterdam & Randstad (NL)',
      center: [52.28, 4.78],
      zoom: 10,
      intro:
        'Hetzelfde proces zie je in je eigen land. Rond Amsterdam groeiden buurgemeenten fysiek vast tot één agglomeratie, terwijl verderop gelegen plaatsen via dagelijkse pendel deel uitmaken van de metropoolregio.',
      bullets: [
        '<strong>Centrale stad:</strong> het historische centrum en de wijken binnen de gemeentegrens van Amsterdam.',
        '<strong>Agglomeratie:</strong> Amstelveen, Diemen, Zaandam en Badhoevedorp zijn fysiek vastgegroeid aan de stad, ondanks eigen gemeentegrenzen.',
        '<strong>Stadsgewest / metropoolregio:</strong> Almere, Haarlem, Purmerend en Hilversum liggen door groen of water gescheiden, maar zijn sterk verbonden door trein- en autopendel.'
      ],
      tip: '<strong>Grote verschil met de VS:</strong> Nederland houdt het landschap ertussen (zoals het Groene Hart) strenger open. Daardoor blijft de overgang tussen stad en weiland scherper.',
      legend: [
        { color: '#8f2d14', fill: 'rgba(143,45,20,0.34)', label: 'Centrale stad (Amsterdam)' },
        { color: '#1f4539', fill: 'rgba(31,69,57,0.16)', label: 'Agglomeratie (vastgegroeid)' },
        { color: '#b45309', fill: 'rgba(217,119,6,0.06)', dash: true, label: 'Stadsgewest / metropoolregio' }
      ],
      overlays: {
        core: [
          [52.42, 4.82], [52.41, 4.99], [52.31, 5.01], [52.29, 4.84], [52.35, 4.75]
        ],
        agglo: [
          [52.47, 4.78], [52.47, 4.96], [52.40, 5.03], [52.30, 5.01],
          [52.26, 4.84], [52.30, 4.72], [52.39, 4.72]
        ],
        metro: [
          [52.56, 4.62], [52.55, 5.02], [52.44, 5.36], [52.22, 5.26],
          [52.16, 4.85], [52.25, 4.56], [52.42, 4.52]
        ],
        markers: [
          { lat: 52.3676, lng: 4.9041, name: 'Amsterdam (centrale stad)' },
          { lat: 52.3075, lng: 4.8639, name: 'Amstelveen (vastgegroeid)' },
          { lat: 52.3508, lng: 5.2647, name: 'Almere (pendel / stadsgewest)' }
        ]
      }
    }
  ];

  // 5 Zoek & Klik-opdrachten (labels automatisch verborgen)
  var PRACTICE_FIND_CLICK = [
    {
      id: 'fc-1',
      title: 'Opdracht 1 · Zoek het CBD / Downtown',
      prompt: 'Zet de tijdlijn op Fase 1 (ca. 1880–1920) en klik op het compacte werk- en bestuurscentrum aan de rivier.',
      requiredPhases: [0],
      targetZone: 'cbd',
      hintWrongPhase: 'Zet de tijdlijn eerst naar Fase 1 (knop 1 onderaan de kaart) om de compacte beginfase te zien.',
      okText: 'Goed aangewezen! In het CBD (Downtown) staan de oudste kantoren, winkels en stations dicht bij elkaar bij de haven.',
      wrongText: 'Dat is niet het CBD. Zoek de donkere, compacte kern midden aan de rivier waar de spoorlijn naartoe loopt.'
    },
    {
      id: 'fc-2',
      title: 'Opdracht 2 · Wijs een suburb aan',
      prompt: 'Schakel naar Fase 2 (ca. 1920–1960) en klik op een nieuwe voorstad (suburb) langs een uitvalsweg.',
      requiredPhases: [1],
      targetZone: 'suburb',
      hintWrongPhase: 'Schakel eerst naar Fase 2 (knop 2) zodat de eerste suburbs langs de snelwegen zichtbaar worden.',
      okText: 'Precies! Door de auto en nieuwe snelwegen ontstaan rustigere woonwijken buiten de drukke oude stad.',
      wrongText: 'Probeer het nog eens. Kijk naar de nieuw aangelegde lichtgoudkleurige woongebieden buiten de oude kernstad, langs de uitvalswegen.'
    },
    {
      id: 'fc-3',
      title: 'Opdracht 3 · Grens van de agglomeratie',
      prompt: 'Ga naar Fase 3 of 4 en klik op een plek waar de aaneengesloten bebouwing dwars over de gemeentegrens met een vastgegroeid dorp (Oakdale of Millbrook) loopt.',
      requiredPhases: [2, 3],
      targetZone: 'merged_border',
      hintWrongPhase: 'Zet de tijdlijn naar Fase 3 of 4 (knop 3 of 4) — dan pas zijn de dorpen aan de centrale stad vastgegroeid.',
      okText: 'Scherp gezien! De stippellijn is alleen een bestuurlijke gemeentegrens. De aaneengesloten huizen vormen één agglomeratie.',
      wrongText: 'Let op de gestippelde gemeentegrens tussen Riverton en de vastgegroeide dorpen Oakdale (noordoost) of Millbrook (west). Klik precies op dat overgangsgebied.'
    },
    {
      id: 'fc-4',
      title: 'Opdracht 4 · Vind een edge city',
      prompt: 'Klik in Fase 3 of 4 op een edge city (modern kantoren- en winkelcentrum bij een groot snelwegknooppunt).',
      requiredPhases: [2, 3],
      targetZone: 'edge_city',
      hintWrongPhase: 'Zet de tijdlijn naar Fase 3 of 4 (knop 3 of 4) om de edge cities bij de snelwegknooppunten te zien.',
      okText: 'Helemaal goed! Edge cities zoals Westgate en Northcross ontstaan aan de rand van de agglomeratie bij drukke afritten.',
      wrongText: 'Dat is geen edge city. Zoek de paars-indigo blokken direct naast de grote knooppunten op de ringweg.'
    },
    {
      id: 'fc-5',
      title: 'Opdracht 5 · Wel stadsgewest, geen agglomeratie',
      prompt: 'Zet de tijdlijn op Fase 4 (Heden). Klik op een dorp dat wél bij het stadsgewest hoort (pendelpijlen!), maar níét bij de aaneengesloten agglomeratie.',
      requiredPhases: [3],
      targetZone: 'commuter_town',
      hintWrongPhase: 'Zet de tijdlijn naar Fase 4 (Heden, knop 4) om de volledige pendelring van het stadsgewest te zien.',
      okText: 'Uitstekend! Tussen dit dorp en de agglomeratie ligt nog open groen, dus het is fysiek los. Door de dagelijkse pendel hoort het functioneel wél bij het stadsgewest.',
      wrongText: 'Kijk buiten de stevige bosgroene lijn van de agglomeratie, maar binnen de gestreepte amber lijn van het stadsgewest. Daar liggen de losse forensendorpen.'
    }
  ];

  // 5 Oorzaak -> Gevolg proceskaarten (juiste volgorde = 1 t/m 5)
  var PRACTICE_CAUSE_EFFECT = [
    {
      id: 'ce-1',
      order: 1,
      title: 'Start: compacte stad aan water & spoor',
      text: 'Mensen wonen dicht bij werk in het CBD omdat lopen en tram de enige dagelijkse opties zijn.'
    },
    {
      id: 'ce-2',
      order: 2,
      title: 'Samenloop: auto, snelwegen & woonwensen',
      text: 'Betaalbare auto’s, nieuwe interstates én de wens naar een ruim huis met tuin maken buiten wonen haalbaar.'
    },
    {
      id: 'ce-3',
      order: 3,
      title: 'Suburbanisatie & urban sprawl',
      text: 'Steeds meer gezinnen verhuizen naar uitgestrekte, autogerichte suburbs buiten de centrale stad.'
    },
    {
      id: 'ce-4',
      order: 4,
      title: 'Fysiek vastgroeien tot agglomeratie',
      text: 'Nieuwe wijken vullen de open ruimte op: centrale stad, suburbs en buurdorpen vormen één bebouwd geheel over gemeentegrenzen heen.'
    },
    {
      id: 'ce-5',
      order: 5,
      title: 'Edge cities, files & ruim stadsgewest',
      text: 'Woon-werkafstanden stijgen, files nemen toe, kantoren schuiven naar snelwegknooppunten en ook verdere dorpen raken via pendel verbonden.'
    }
  ];

  // 6 Meerkeuzevragen (2 Kennis, 2 Inzicht, 2 Toepassing/transfer; exact 3 opties per vraag)
  var PRACTICE_QUIZ = [
    {
      id: 'q1',
      level: 'Kennis',
      question: 'Wat wordt bedoeld met een agglomeratie?',
      options: [
        'Het gebied binnen de officiële gemeentegrens van één grote stad.',
        'Een centrale stad met alle voorsteden en dorpen die er fysiek aan vast zijn gegroeid.',
        'Meerdere grote steden die honderden kilometers uit elkaar langs een kustlijn liggen.'
      ],
      correctIndex: 1,
      feedbackGood:
        'Juist! Een agglomeratie is een fysiek aaneengesloten bebouwd gebied, los van de bestuurlijke gemeentegrenzen.',
      feedbackBad:
        'Let op het verschil tussen een bestuurlijke grens en een zichtbare bebouwingsgrens.',
      soloUpgrade:
        'Van enkelvoudig naar samenhangend: een gemeentegrens staat op de bestuurlijke kaart, maar een agglomeratie herken je aan de aaneengesloten huizen (een megalopolis zit een schaalniveau hoger).'
    },
    {
      id: 'q2',
      level: 'Kennis',
      question: 'Waar ontstaat een Amerikaanse edge city meestal?',
      options: [
        'Direct rond de historische haven in het oudste deel van het CBD.',
        'In een dunbevolkt landbouwgebied zonder aansluiting op het wegennet.',
        'Bij een groot snelwegknooppunt aan de buitenrand van de agglomeratie.'
      ],
      correctIndex: 2,
      feedbackGood:
        'Precies! Edge cities bundelen kantoren, hotels en winkelcentra op plekken die met de auto via interstates goed bereikbaar zijn.',
      feedbackBad:
        'Een edge city is juist bedoeld om de drukte van het oude centrum te ontwijken, maar wél goed bereikbaar te blijven.',
      soloUpgrade:
        'Van enkelvoudig naar samenhangend: een edge city volgt de verhuizing van inwoners naar de suburbs (suburbanisatie). Werk en winkels zoeken daarbij kruisingen van grote snelwegen op.'
    },
    {
      id: 'q3',
      level: 'Inzicht',
      question:
        'Tussen het dorp Pinehurst en de agglomeratie ligt nog vijf kilometer open landbouwgrond. Toch reist 40% van de bewoners elke dag per trein of auto naar werk in de stad. Waar hoort Pinehurst bij?',
      options: [
        'Wel bij het stadsgewest, maar niet bij de aaneengesloten agglomeratie.',
        'Wel bij de agglomeratie, maar niet bij het ruimere stadsgewest.',
        'Zowel bij de centrale stad als bij de gemeentegrens van de kernstad.'
      ],
      correctIndex: 0,
      feedbackGood:
        'Helemaal goed! Je past beide begrippen scherp toe: fysiek ligt er groen tussen (dus geen agglomeratie), maar functioneel is er sterke pendel (dus wel stadsgewest).',
      feedbackBad:
        'Kijk goed naar twee losse criteria: raakt de bebouwing elkaar fysiek, én is er dagelijkse pendel?',
      soloUpgrade:
        'Van enkelvoudig naar samenhangend: gebruik de vuistregel "steen = agglomeratie, stroom = stadsgewest". De dagelijkse woon-werkstroom (horizontale relatie) maakt Pinehurst onderdeel van het stadsgewest.'
    },
    {
      id: 'q4',
      level: 'Inzicht',
      question: 'Welke combinatie verklaart het sterkst waarom urban sprawl in de VS zo ver uitwaaierde?',
      options: [
        'Alleen de bouw van nieuwe metrolijnen vanuit het centrum naar het platteland.',
        'De opkomst van autobezit, de aanleg van snelwegen en de voorkeur voor ruim wonen buiten de stad.',
        'De verplaatsing van alle fabrieken naar één smalle strook direct rond het oude station.'
      ],
      correctIndex: 1,
      feedbackGood:
        'Uitstekend! Je vermijdt monocausaal denken: techniek (auto), infrastructuur (interstates) en woonvoorkeuren versterkten elkaar.',
      feedbackBad:
        'Zoek een verklaring die meerdere samenhangende oorzaken noemt in plaats van één losse factor.',
      soloUpgrade:
        'Van enkelvoudig naar samenhangend: ruimtelijke groei zoals urban sprawl heeft meerdere oorzaken tegelijk. Zonder auto’s en snelwegen was een lage woondichtheid op afstand praktisch niet bereikbaar.'
    },
    {
      id: 'q5',
      level: 'Toepassing',
      question:
        'Bekijk op continentaal schaalniveau de oostkust van de VS: Boston, New York, Philadelphia, Baltimore en Washington D.C. zijn via de I-95 en spoorlijnen sterk met elkaar verweven. Hoe heet deze stedelijke as?',
      options: [
        'Een centrale stad met een enkel CBD.',
        'Een suburbane woonwijk met urban sprawl.',
        'Een megalopolis (stedelijke corridor).'
      ],
      correctIndex: 2,
      feedbackGood:
        'Klopt! BosWash is het bekendste voorbeeld van een megalopolis: meerdere grote agglomeraties die langs een corridor samenkomen.',
      feedbackBad:
        'Let op het schaalniveau: het gaat hier niet om één stad of één wijk, maar om een strook van ruim 700 kilometer lang.',
      soloUpgrade:
        'Van enkelvoudig naar samenhangend: wissel mentaal van schaal: lokaal (CBD) → regionaal (agglomeratie & stadsgewest) → continentaal (megalopolis BosWash).'
    },
    {
      id: 'q6',
      level: 'Toepassing',
      question:
        'Amstelveen zit zonder open ruimte vast aan Amsterdam, terwijl tussen Purmerend en Amsterdam nog open polders liggen. Elke ochtend reizen duizenden mensen vanuit Purmerend naar werk in Amsterdam. Welke uitspraak klopt?',
      options: [
        'Amstelveen hoort bij de agglomeratie Amsterdam; Purmerend hoort door de pendel bij het stadsgewest Amsterdam.',
        'Purmerend hoort bij de agglomeratie Amsterdam omdat de treinreis minder dan een half uur duurt.',
        'Geen van beide plaatsen heeft een relatie met Amsterdam omdat ze een eigen burgemeester hebben.'
      ],
      correctIndex: 0,
      feedbackGood:
        'Sterke transfer! Je past een Amerikaans lesmodel direct zuiver toe op de Nederlandse situatie.',
      feedbackBad:
        'Let op: eigen bestuur (gemeentegrens) of snelle reistijd bepaalt nog niet of bebouwing fysiek aan elkaar vastzit.',
      soloUpgrade:
        'Van enkelvoudig naar samenhangend: combineer vorm en functie. Amstelveen deelt de fysieke bebouwing (agglomeratie) en de pendel; Purmerend deelt alleen de dagelijkse pendelrelatie (stadsgewest).'
    }
  ];

  window.AggloData = {
    PHASES: PHASES,
    KPI_KEYFRAMES: KPI_KEYFRAMES,
    CONCEPTS: CONCEPTS,
    CANVAS_LABELS: CANVAS_LABELS,
    MAP_PRESETS: MAP_PRESETS,
    PRACTICE_FIND_CLICK: PRACTICE_FIND_CLICK,
    PRACTICE_CAUSE_EFFECT: PRACTICE_CAUSE_EFFECT,
    PRACTICE_QUIZ: PRACTICE_QUIZ
  };
})();
