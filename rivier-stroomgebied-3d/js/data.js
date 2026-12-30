/* ==========================================================================
   js/data.js — Didactische data voor Stroomgebied van de Rijn 3D
   Voorbeeld: Alpen -> Rijn -> Noordzee (Bovenloop, Middenloop, Benedenloop)
   Bevat 6 onderdelen, 12 interactieve 3D-hotspots, 6 camerapresets,
   20 begrippen (onderbouw & bovenbouw), leerdoelen, seizoensregime en samenvatting.
   ========================================================================== */

(function (global) {
  'use strict';

  const LEARNING_GOALS = [
    'Uitleggen wat een stroomgebied, stroomstelsel en waterscheiding zijn en hoe zijrivieren de Rijn voeden.',
    'Het verschil tussen endogene en exogene krachten en het proces verwering → erosie → sedimentatie uitleggen.',
    'De kenmerken van bovenloop, middenloop en benedenloop van de Rijn onderscheiden op basis van verhang en stroomsnelheid.',
    'Verklaren hoe diepte-erosie (V-dal vs. U-dal) in de Alpen overheerst en sedimentatie (delta) in Nederland.',
    'Beschrijven hoe meanders vanuit een kleine verstoring groeien (stoot- & glij-oever) en een hoefijzermeer ontstaat.',
    'Met de rivierbalans (dynamisch evenwicht) uitleggen waarom kanalisatie of een stuwdam extra erosie veroorzaakt.',
    'Uitleggen waarom de Rijn een gemengde rivier is met een gelijkmatig regime door smelt- en regenwater.'
  ];

  // 6 genummerde onderdelen voor de bovenste navigatiebalk (#section-nav)
  const SECTIONS = [
    {
      index: 0,
      id: 'overzicht',
      badge: 'Onderdeel 1 / 6 · Stroomgebied',
      shortLabel: 'Overzicht',
      title: 'Stroomgebied van de Rijn',
      subtitle: 'Van Zwitserse Alpen tot de Noordzee · 1.233 km',
      targetProgress: 0.0,
      zoneKey: 'all',
      cameraPreset: 'overzicht',
      summary: 'Een stroomgebied is het hele gebied waaruit een rivier en al haar zijrivieren regen- en smeltwater opvangen, begrensd door de waterscheiding.',
      detail: 'De Rijn ontspringt hoog in de Zwitserse Alpen (Gotthardmassief) en stroomt door Zwitserland, Duitsland en Nederland naar de Noordzee. Exogene krachten (verwering → erosie → transport → sedimentatie) breken het gebergte dat door endogene krachten is opgebouwd langzaam weer af.',
      points: [
        'De amberkleurige waterscheiding op de berg- en heuvelkammen bepaalt naar welk stroomgebied regenwater wegstroomt.',
        'Exogene krachten (water, ijs, wind) schuren het landschap af en leggen zand en klei lagerop weer neer.',
        'Grote zijrivieren zoals de Aare, Main en Moezel voeren water aan over een hoogteverschil van ruim 2.300 meter.'
      ],
      terms: ['Stroomgebied', 'Stroomstelsel', 'Waterscheiding', 'Exogene krachten', 'Brongebied', 'Zijrivier']
    },
    {
      index: 1,
      id: 'bovenloop',
      badge: 'Onderdeel 2 / 6 · Bovenloop',
      shortLabel: 'Bovenloop',
      title: 'Bovenloop — Zwitserse Alpen',
      subtitle: 'km 0 – 380 · Hooggebergte & V-dal',
      targetProgress: 0.11,
      zoneKey: 'bovenloop',
      cameraPreset: 'bovenloop',
      summary: 'In de Alpen heeft de Rijn een groot verhang en een hoge stroomsnelheid. Hier overheerst sterke verticale diepte-erosie.',
      detail: 'Eerst breekt verwering (vorst, zon en wortels) het gesteente ter plekke in stukken. Daarna nemen gletsjer- en bergbeken die keien en grof grind mee als schuurpapier, waardoor een smal, steil V-dal ontstaat (anders dan een breed U-dal van een gletsjer).',
      points: [
        'Verwering maakt steen los; erosie neemt het losse materiaal mee en schuurt de bodem uit.',
        'Groot verhang (> 5 m per km) vormt een smal V-dal (rivier), in tegenstelling tot een breed U-dal (gletsjer).',
        'Bij het verlaten van het gebergte blijft het grofste puin achter in een puinwaaier (en in het Bodenmeer).'
      ],
      terms: ['Bovenloop', 'Verwering', 'Brongebied', 'Diepte-erosie & V-dal', 'Waterval & terugschrijdende erosie', 'Verhang', 'Puinwaaier']
    },
    {
      index: 2,
      id: 'middenloop',
      badge: 'Onderdeel 3 / 6 · Middenloop',
      shortLabel: 'Middenloop',
      title: 'Middenloop — Heuvelland & Meanders',
      subtitle: 'km 380 – 900 · Duitsland (Bazel – Bonn)',
      targetProgress: 0.44,
      zoneKey: 'middenloop',
      cameraPreset: 'middenloop',
      summary: 'In het vlakke heuvelland is een rechte rivier onstabiel: één kleine verstoring start een zelfversterkende kettingreactie van steeds grotere meanders.',
      detail: 'Zodra een steen of hol de stroom iets opzij duwt, wordt het water in de buitenbocht dieper en sneller (stootoever → erosie) en in de binnenbocht ondieper en trager (glij-oever → zandbank). Bochten groeien vaak tot ca. 6× de rivierbreedte voordat een meanderhals doorbreekt en een hoefijzermeer overblijft.',
      points: [
        'Zelfversterkende lus: snelle buitenbocht erodeert, trage binnenbocht legt zand neer.',
        'Oevervegetatie (plantenwortels) remt erosie en houdt oevers stabieler.',
        'Bij een smalle meanderhals (bocht ≈ 6× rivierbreedte) breekt hoogwater door → hoefijzermeer.'
      ],
      terms: ['Middenloop', 'Meander', 'Stootoever & glij-oever', 'Hoefijzermeer', 'Rivierbalans (dynamisch evenwicht)', 'Zijrivier']
    },
    {
      index: 3,
      id: 'benedenloop',
      badge: 'Onderdeel 4 / 6 · Benedenloop',
      shortLabel: 'Benedenloop',
      title: 'Benedenloop — Laagland & Delta',
      subtitle: 'km 900 – 1.233 · Nederland & Noordzee',
      targetProgress: 0.82,
      zoneKey: 'benedenloop',
      cameraPreset: 'benedenloop',
      summary: 'In het vlakke Nederlandse laagland is het verhang minimaal. De stroomsnelheid zakt sterk, zodat fijn zand, klei en slib bezinken in een grote delta.',
      detail: 'Bij Lobith komt de Rijn Nederland binnen en splitst zich in grote rivierarmen zoals de Waal, Nederrijn/Lek en IJssel. Bij overstromingen zet grover zand direct langs de geul af (oeverwallen) en fijne klei verderop (komgronden). Dijken en uiterwaarden beschermen het lage polderland tot de monding in de Noordzee.',
      points: [
        'Zeer klein verhang (< 0,1 m/km) en lage stroomsnelheid: sedimentatie overheerst volledig.',
        'De Rijn vertakt zich tot de uitgestrekte Rijn-Maasdelta met vruchtbare rivierklei.',
        'Uiterwaarden en winterdijken vangen hoge waterstanden op in het dichtbevolkte laagland.'
      ],
      terms: ['Benedenloop', 'Delta (riviermonding)', 'Sedimentatie (afzetting)', 'Oeverwal & komgrond', 'Uiterwaard & winterdijk', 'Kanalisatie (rechttrekken)'],
      channelized: {
        badge: 'Onderdeel 4 / 6 · Gekanaliseerde Benedenloop',
        title: 'Benedenloop — Gekanaliseerde Rivier',
        summary: 'Door de rivier recht te trekken, te versmallen en strak in te dijken wint de mens landbouwgrond en scheepvaartruimte — maar ontstaan grote risico’s voor het land.',
        detail: 'In de gekanaliseerde variant zijn zijtakken en moerassen afgedamd en drooggelegd tot strakke polders. Het water stroomt veel sneller door een diepe, met kades en kribben vastgelegde geul richting zee, terwijl het omliggende land inklinkt en droger wordt.',
        points: [
          'Rivierbalans verstoord: kortere route → groter verhang → hogere stroomsnelheid → extra bodemerosie.',
          'Bodemdaling (inklinking) & piekafvoer: zonder brede uiterwaarden stijgt het water sneller tegen de dijken.',
          'Verlies aan riviernatuur, maar meer ruimte voor intensieve landbouw, havenbouw en betrouwbare binnenvaart.'
        ],
        terms: ['Kanalisatie (rechttrekken)', 'Rivierbalans (dynamisch evenwicht)', 'Piekafvoer & overstromingsrisico', 'Bodemdaling (inklinking)', 'Ruimte voor de Rivier', 'Benedenloop']
      }
    },
    {
      index: 4,
      id: 'profiel',
      badge: 'Onderdeel 5 / 6 · Lengteprofiel',
      shortLabel: 'Profiel',
      title: 'Verhang, Snelheid & Sortering',
      subtitle: 'Dwars- en lengteprofiel van Alpen tot zee',
      targetProgress: 0.46,
      zoneKey: 'all',
      cameraPreset: 'lengteprofiel',
      summary: 'Langs het holle lengteprofiel van de Rijn nemen hoogte, verhang en korrelgrootte van het sediment systematisch af richting zee.',
      detail: 'Gebruik de rivierschuif onderin om langs de 1.233 kilometer van de Rijn te reizen. Kijk naar de geologische zijkant van het model: in de Alpen rust het water op harde rots, terwijl in Nederland metersdikke lagen afgezet rivierzand en zeeklei zijn opgebouwd.',
      points: [
        'Verval: het totale hoogteverschil van bron (~2.345 m) tot zeeniveau (0 m).',
        'Rivierbalans: afvoer × verhang houdt evenwicht met sediment × korrelgrootte.',
        'Korrelsortering: keien blijven in de bovenloop; zand in de middenloop; fijne klei en slib bereiken de delta.'
      ],
      terms: ['Verhang', 'Verval', 'Rivierbalans (dynamisch evenwicht)', 'Sedimentatie (afzetting)', 'Puinwaaier', 'Bovenloop', 'Benedenloop']
    },
    {
      index: 5,
      id: 'regime',
      badge: 'Onderdeel 6 / 6 · Rivierregime',
      shortLabel: 'Regime',
      title: 'Gemengde Rivier & Seizoenen',
      subtitle: 'Smeltwater uit de Alpen + regenwater uit het laagland',
      targetProgress: 0.36,
      zoneKey: 'all',
      cameraPreset: 'overzicht',
      summary: 'De Rijn is een gemengde rivier: in de winter zorgt regenwater voor hoge afvoer, terwijl in de zomer Alpiene sneeuw- en gletsjersmelt de rivier voedt.',
      detail: 'Verplaats de seizoensschuif hieronder om te zien hoe de Rijn verandert door het jaar heen. In de winter ligt de sneeuwgrens laag in de Alpen en zorgen regenbuien in Duitsland voor volle uiterwaarden. In de zomer trekt de sneeuw terug en houdt smeltwater het waterpeil op peil voor scheepvaart en drinkwater.',
      points: [
        'Winter / voorjaar: veel regen en lagere verdamping in het heuvelland → hoogwater in de uiterwaarden.',
        'Zomer: minder neerslag in het laagland, maar extra smeltwater uit de Alpen voorkomt droogvallen.',
        'Gemiddelde afvoer bij Lobith: ca. 2.200 m³/s (piek bij extreem hoogwater > 12.000 m³/s).'
      ],
      terms: ['Gemengde rivier & regime', 'Uiterwaard & winterdijk', 'Brongebied', 'Stroomgebied']
    }
  ];

  // Interactieve 3D-hotspots (bovenloop, middenloop en natuurlijke + gekanaliseerde benedenloop)
  const HOTSPOTS = [
    {
      id: 'waterscheiding',
      title: 'Waterscheiding',
      zone: 'stroomgebied',
      sectionIdx: 0,
      locationLabel: 'Hoge berg- & heuvelkam · Grens van het stroomgebied',
      explanation: 'De waterscheiding is de hoogste lijn tussen twee stroomgebieden: regenwater dat links valt stroomt naar de Rijn, rechts naar een andere rivier.',
      detail: 'In het 3D-model zie je deze grens als de warm-amber lijn over de noordelijke, zuidelijke en Alpiene kammen. Alles binnen die lijn hoort bij het stroomgebied van de Rijn.',
      termKey: 'Waterscheiding',
      camera: { azimuth: 0.25, elevation: 0.72, distance: 215, target: { x: -46, y: 14, z: -64 } }
    },
    {
      id: 'brongebied',
      title: 'Brongebied (Alpen)',
      zone: 'bovenloop',
      sectionIdx: 1,
      locationLabel: 'Zwitserse Alpen · ca. 2.345 m',
      explanation: 'Hoog in het Gotthardmassief ontspringt de Rijn uit smeltende gletsjers, sneeuwvelden en bergmeren.',
      detail: 'De Voorrijn (Tomasee) en Achterrijn vormen samen de Alpenrijn. In dit brongebied begint het water zijn 1.233 kilometer lange reis richting de Noordzee.',
      termKey: 'Brongebied',
      camera: { azimuth: 1.50, elevation: 0.34, distance: 102, target: { x: -176, y: 29, z: 4 } }
    },
    {
      id: 'vdal',
      title: 'Bovenloop & V-dal',
      zone: 'bovenloop',
      sectionIdx: 1,
      locationLabel: 'Alpen · Steil insnijdingsdal',
      explanation: 'Door het grote verhang schuurt het snelstromende bergwater een smal, steil V-vormig dal uit.',
      detail: 'Stenen en grof grind rollen over de rivierbodem en schuren deze verticaal uit (diepte-erosie). Tegelijk verweren de hellingen, waardoor de karakteristieke V-vorm ontstaat.',
      termKey: 'Diepte-erosie & V-dal',
      camera: { azimuth: 1.50, elevation: 0.36, distance: 112, target: { x: -156, y: 23, z: 4 } }
    },
    {
      id: 'puinwaaier',
      title: 'Puinwaaier',
      zone: 'bovenloop',
      sectionIdx: 1,
      locationLabel: 'Overgang Alpen → Voorland',
      explanation: 'Aan de voet van het gebergte neemt het verhang abrupt af, waardoor grof grind en keien waaiervormig bezinken.',
      detail: 'Zodra de snelstromende bergrivier een breder, vlakker dal bereikt, verliest het water transportkracht. Het zwaarste gesteente blijft als eerste liggen.',
      termKey: 'Puinwaaier',
      camera: { azimuth: -0.22, elevation: 0.38, distance: 92, target: { x: -132, y: 14, z: -2 } }
    },
    {
      id: 'bodensee',
      title: 'Bodenmeer (Bodensee)',
      zone: 'bovenloop',
      sectionIdx: 1,
      locationLabel: 'Grens CH / D / A · Natuurlijke sedimentval',
      explanation: 'In dit grote Alpenmeer valt de stroomsnelheid van de jonge Rijn tijdelijk sterk terug, waardoor grof grind en zand direct bezinken.',
      detail: 'Het Bodenmeer werkt als een filter: het water stroomt er helder weer uit richting de waterval bij Schaffhausen en de Rijnknie bij Bazel.',
      termKey: 'Sedimentatie (afzetting)',
      camera: { azimuth: 0.18, elevation: 0.48, distance: 84, target: { x: -116, y: 14, z: -4 } }
    },
    {
      id: 'waterval',
      title: 'Waterval (Schaffhausen)',
      zone: 'bovenloop',
      sectionIdx: 1,
      locationLabel: 'Rheinfall · Harde kalklaag boven zachter gesteente',
      explanation: 'Waar de rivier van een harde gesteentelaag over een zachtere laag stroomt, slijt het zachte gesteente sneller uit en ontstaat een steile waterval.',
      detail: 'Het vallende water graaft een diep kolkgat en holt het zachte gesteente onder de rand uit (ondermijning). De overhangende harde rots breekt af, waardoor de waterval langzaam stroomopwaarts terugtrekt.',
      termKey: 'Waterval & terugschrijdende erosie',
      camera: { azimuth: 0.46, elevation: 0.32, distance: 48, target: { x: -94, y: 14, z: 0 } }
    },
    {
      id: 'zijrivier-moezel',
      title: 'Zijrivier (Moezel)',
      zone: 'middenloop',
      sectionIdx: 2,
      locationLabel: 'Middenloop · Samenvloeiing (Koblenz)',
      explanation: 'Grote zijrivieren zoals de Moezel en Main voeren regenwater uit naburige heuvelgebieden aan naar de Rijn.',
      detail: 'Bij elke samenvloeiing neemt het debiet (de waterafvoer in m³/s) van de hoofdrivier toe en wordt de riviergeul breder en dieper.',
      termKey: 'Zijrivier',
      camera: { azimuth: 0.44, elevation: 0.46, distance: 102, target: { x: -50, y: 9, z: -40 } }
    },
    {
      id: 'zijrivier-main',
      title: 'Zijrivier (Main)',
      zone: 'middenloop',
      sectionIdx: 2,
      locationLabel: 'Middenloop · Oostelijke zijtak',
      explanation: 'Vanuit het Duitse middelgebergte stroomt de Main naar de Rijn en maakt onderdeel uit van het stroomstelsel.',
      detail: 'Omdat zijrivieren in Duitsland en Frankrijk vooral door regenwater worden gevoed, krijgt de Rijn vanaf de middenloop zijn gemengde karakter.',
      termKey: 'Stroomstelsel',
      camera: { azimuth: -0.48, elevation: 0.46, distance: 102, target: { x: -60, y: 9, z: 40 } }
    },
    {
      id: 'meander',
      title: 'Meander (Middenloop)',
      zone: 'middenloop',
      sectionIdx: 2,
      locationLabel: 'Middenloop · Buiten- & binnenbocht',
      explanation: 'In de buitenbocht schuurt snel water de oever weg (stootoever); in de luwe binnenbocht bezinkt zand (glij-oever).',
      detail: 'Door dit verschil tussen zijdelingse erosie en sedimentatie worden rivierbochten steeds ruimer en kronkeliger — dit noemen we meanderen.',
      termKey: 'Stootoever & glij-oever',
      camera: { azimuth: 0.14, elevation: 0.50, distance: 96, target: { x: -16, y: 6, z: 16 } }
    },
    {
      id: 'hoefijzermeer',
      title: 'Hoefijzermeer (3D)',
      zone: 'middenloop',
      sectionIdx: 2,
      locationLabel: 'Middenloop · Afgesneden rivierlus',
      explanation: 'Wanneer de rivier bij hoogwater een smalle meanderhals doorbreekt, blijft de oude bocht achter als stilstaand meer.',
      detail: 'Gebruik de knop hieronder om de 3 fasen (Meander → Doorbraak → Hoefijzermeer) direct in het 3D-landschap af te spelen!',
      termKey: 'Hoefijzermeer',
      camera: { azimuth: 0.18, elevation: 0.62, distance: 98, target: { x: 26, y: 4.5, z: -26 } }
    },
    {
      id: 'splitsing',
      title: 'Benedenloop & Splitsing',
      zone: 'benedenloop',
      mode: 'natural',
      sectionIdx: 3,
      locationLabel: 'Nederland · Waal, Nederrijn & IJssel',
      explanation: 'In het vlakke Nederlandse laagland vertraagt de Rijn sterk en splitst zich in meerdere grote rivierarmen.',
      detail: 'Het verhang is hier kleiner dan 10 cm per kilometer. De rivier vervoert vrijwel alleen nog fijn zand, klei en slib en zet dit geleidelijk af.',
      termKey: 'Benedenloop',
      camera: { azimuth: 0.25, elevation: 0.46, distance: 110, target: { x: 124, y: 3, z: 2 } }
    },
    {
      id: 'uiterwaard',
      title: 'Uiterwaard & Oeverwal',
      zone: 'benedenloop',
      mode: 'natural',
      sectionIdx: 3,
      locationLabel: 'Benedenloop · Dijk- & polderlandschap',
      explanation: 'Tussen de rivier en de winterdijk ligt de uiterwaard. Bij hoogwater mag dit gebied onderlopen om het achterland te beschermen.',
      detail: 'Vroeger zette de rivier bij overstromingen grover zand direct langs de oevers af (oeverwallen) en fijnere klei verder weg in de lagere komgronden.',
      termKey: 'Uiterwaard & winterdijk',
      camera: { azimuth: -0.26, elevation: 0.36, distance: 90, target: { x: 152, y: 2.5, z: 18 } }
    },
    {
      id: 'delta',
      title: 'Rijn-Maasdelta',
      zone: 'benedenloop',
      mode: 'natural',
      sectionIdx: 3,
      locationLabel: 'Monding · Overgang naar Noordzee',
      explanation: 'Waar de rivier in de rustige zee uitmondt valt de stroming stil en vormt bezinkend slib een waaier van eilanden en geulen.',
      detail: 'Gedurende duizenden jaren hebben de Rijn en Maas miljarden tonnen zand en klei aangevoerd, waardoor een groot deel van West-Nederland is opgebouwd.',
      termKey: 'Delta (riviermonding)',
      camera: { azimuth: 0.48, elevation: 0.46, distance: 112, target: { x: 196, y: 2, z: 2 } }
    },
    {
      id: 'sedimentpluim',
      title: 'Sedimentatie in zee',
      zone: 'benedenloop',
      mode: 'natural',
      sectionIdx: 4,
      locationLabel: 'Noordzee · Kustzone',
      explanation: 'Het allerfijnste slib zweeft het verst mee en bezinkt pas op de ondiepe bodem van de Noordzee.',
      detail: 'Zo zie je langs de hele rivier een perfecte sortering van groot naar klein: keien in de Alpen → grind/zand in Duitsland → klei en slib bij de Noordzee.',
      termKey: 'Sedimentatie (afzetting)',
      camera: { azimuth: 0.78, elevation: 0.40, distance: 112, target: { x: 222, y: 1.5, z: 0 } }
    },
    {
      id: 'ijsselmeer',
      title: 'IJsselmeer',
      zone: 'benedenloop',
      mode: 'natural',
      sectionIdx: 3,
      locationLabel: 'Noordelijke delta · Voormalige Zuiderzee',
      explanation: 'De IJssel voert een deel van het Rijnwater noordwaarts naar het IJsselmeer, een grote afgesloten binnenzee achter de Afsluitdijk.',
      detail: 'Dit zoetwatermeer fungeert als belangrijke zoetwaterbuffer voor Nederland in droge zomers.',
      termKey: 'Benedenloop',
      camera: { azimuth: 0.44, elevation: 0.50, distance: 96, target: { x: 194, y: 2.0, z: -58 } }
    },
    // Gekanaliseerde benedenloop hotspots (alleen zichtbaar in Gekanaliseerd-modus)
    {
      id: 'kanalisatie-geul',
      title: 'Gekanaliseerde geul & stuw',
      zone: 'benedenloop',
      mode: 'channelized',
      sectionIdx: 3,
      locationLabel: 'Gekanaliseerde benedenloop · Kades & kribben',
      explanation: 'De rivier is rechtgetrokken, versmald en vastgelegd met betonnen kades, kribben en een stuw voor snelle, betrouwbare binnenvaart.',
      detail: 'Omdat bochten zijn afgesneden is de rivier korter en steiler geworden. Het water stroomt veel sneller en schuurt de eigen rivierbodem dieper uit (bodemerosie).',
      termKey: 'Kanalisatie (rechttrekken)',
      camera: { azimuth: 0.36, elevation: 0.46, distance: 120, target: { x: 148, y: 2.5, z: 2 } }
    },
    {
      id: 'kanalisatie-dijk',
      title: 'Smalle dijk & piekafvoer',
      zone: 'benedenloop',
      mode: 'channelized',
      sectionIdx: 3,
      locationLabel: 'Hoogwaterrisico · Geen brede uiterwaard',
      explanation: 'Door hoge dijken strak naast de rivier te bouwen is er geen bergingsruimte meer: bij veel regen of smeltwater stijgt het water razendsnel.',
      detail: 'Bij een piekafvoer (probeer februari op de seizoensschuif!) komt het water gevaarlijk hoog tegen de kruin van de dijk te staan, wat de kans op dijkdoorbraken vergroot.',
      termKey: 'Piekafvoer & overstromingsrisico',
      camera: { azimuth: -0.25, elevation: 0.36, distance: 92, target: { x: 170, y: 2.8, z: 8 } }
    },
    {
      id: 'kanalisatie-bodem',
      title: 'Bodemdaling & polderland',
      zone: 'benedenloop',
      mode: 'channelized',
      sectionIdx: 3,
      locationLabel: 'Ontwaterde polders · Inklinking & verdroging',
      explanation: 'De afgedamde zijtakken zijn drooggelegd voor rechte landbouwpercelen en bebouwing. Door ontwatering klinkt de bodem in en zakt het land onder rivierniveau.',
      detail: 'De gekanaliseerde rivier ligt nu letterlijk hoger dan het achterland. Bovendien verdwijnen natte natuurgebieden en krijgt het land geen vruchtbare laag rivierklei meer.',
      termKey: 'Bodemdaling (inklinking)',
      camera: { azimuth: 0.42, elevation: 0.42, distance: 104, target: { x: 152, y: 2.0, z: -26 } }
    },
    {
      id: 'kanalisatie-monding',
      title: 'Slib direct de Noordzee in',
      zone: 'benedenloop',
      mode: 'channelized',
      sectionIdx: 3,
      locationLabel: 'Rechtgetrokken monding · Geen delta-opbouw',
      explanation: 'Door de hoge stroomsnelheid in het rechte kanaal bezinkt slib nauwelijks nog in de delta, maar wordt het rechtstreeks ver de Noordzee in gespoeld.',
      detail: 'Hierdoor groeit de natuurlijke kustdelta niet meer mee met de zeespiegelstijging en moet de havenmonding voortdurend worden gebaggerd.',
      termKey: 'Ruimte voor de Rivier',
      camera: { azimuth: 0.68, elevation: 0.42, distance: 110, target: { x: 212, y: 2.0, z: 2 } }
    }
  ];

  // 6 camerapresets voor de onderste camerabalk (#camera-bar)
  const CAMERA_PRESETS = {
    overzicht: {
      label: 'Overzicht',
      hint: 'Volledig 3D-stroomgebied van Alpen tot Noordzee (1)',
      azimuth: 0.14,
      elevation: 0.56,
      distance: 525,
      target: { x: -44, y: 8, z: 6 }
    },
    bovenloop: {
      label: 'Bovenloop',
      hint: 'Zicht op de Zwitserse Alpen, V-dal, Bodensee en waterval bij Schaffhausen (2)',
      azimuth: 1.48,
      elevation: 0.36,
      distance: 118,
      target: { x: -128, y: 20, z: 2 }
    },
    middenloop: {
      label: 'Middenloop',
      hint: 'Ruime vallei met meanders, zijrivieren en dynamische Ω-meander (3)',
      azimuth: 0.14,
      elevation: 0.56,
      distance: 175,
      target: { x: 12, y: 5, z: -6 }
    },
    benedenloop: {
      label: 'Benedenloop',
      hint: 'Ruim Nederlands laagland, meanderende Waal, delta of gekanaliseerd (4)',
      azimuth: 0.36,
      elevation: 0.50,
      distance: 168,
      target: { x: 158, y: 2.5, z: 2 }
    },
    waterscheiding: {
      label: 'Stroomgebied',
      hint: 'Hoog overzicht van het hele stroomgebied en alle zijrivieren (5)',
      azimuth: -0.04,
      elevation: 0.94,
      distance: 445,
      target: { x: 18, y: 8, z: 0 }
    },
    lengteprofiel: {
      label: 'Lengteprofiel',
      hint: 'Zijaanzicht van het hoogteverloop van Alpen (links) tot zee (rechts) (6)',
      azimuth: 0.02,
      elevation: 0.20,
      distance: 465,
      target: { x: 18, y: 10, z: 4 }
    }
  };

  // 12 maanden / seizoensregime van de Rijn (0 = Jan .. 11 = Dec)
  // Voor realistische seizoenssimulatie (sneeuwgrens in Alpen + waterpeil & debiet)
  const MONTHS = [
    { name: 'Januari',   season: 'Winter',   discharge: 2750, rainFactor: 0.92, meltFactor: 0.08, snowLine: 23, waterLevel: 0.78, note: 'Veel winterregen en weinig verdamping in Duitsland zorgen voor hoogwater in de uiterwaarden.' },
    { name: 'Februari',  season: 'Winter',   discharge: 2900, rainFactor: 0.95, meltFactor: 0.12, snowLine: 24, waterLevel: 0.86, note: 'Hoogste winterafvoer door verzadigde bodems en regenwater uit zijrivieren als Moezel en Main.' },
    { name: 'Maart',     season: 'Voorjaar', discharge: 2680, rainFactor: 0.78, meltFactor: 0.28, snowLine: 27, waterLevel: 0.72, note: 'Eerste voorjaarsdooi in het middelgebergte vult de voorjaarsregen aan.' },
    { name: 'April',     season: 'Voorjaar', discharge: 2420, rainFactor: 0.62, meltFactor: 0.48, snowLine: 32, waterLevel: 0.56, note: 'Sneeuw op lagere Alpenhellingen begint te smelten terwijl regen in het laagland iets afneemt.' },
    { name: 'Mei',       season: 'Voorjaar', discharge: 2310, rainFactor: 0.50, meltFactor: 0.72, snowLine: 37, waterLevel: 0.48, note: 'Sterke sneeuwsmelt in de Alpen compenseert hogere verdamping in het heuvelland.' },
    { name: 'Juni',      season: 'Zomer',    discharge: 2380, rainFactor: 0.46, meltFactor: 0.94, snowLine: 42, waterLevel: 0.52, note: 'Zomerpiek van Alpiene sneeuw- en gletsjersmelt houdt de Rijn goed bevaarbaar.' },
    { name: 'Juli',      season: 'Zomer',    discharge: 2180, rainFactor: 0.40, meltFactor: 1.00, snowLine: 46, waterLevel: 0.38, note: 'Maximale gletsjersmelt in de Zwitserse Alpen voedt de Rijn midden in de warme zomer.' },
    { name: 'Augustus',  season: 'Zomer',    discharge: 1860, rainFactor: 0.34, meltFactor: 0.84, snowLine: 48, waterLevel: 0.20, note: 'Hoge verdamping en minder regen: smeltwater voorkomt dat de Rijn extreem laag zakt.' },
    { name: 'September', season: 'Herfst',   discharge: 1680, rainFactor: 0.38, meltFactor: 0.52, snowLine: 44, waterLevel: 0.12, note: 'Meestal de laagste waterstand van het jaar (laagwater): zandbanken in binnenbochten vallen droog.' },
    { name: 'Oktober',   season: 'Herfst',   discharge: 1740, rainFactor: 0.52, meltFactor: 0.25, snowLine: 36, waterLevel: 0.18, note: 'Herfstbuien keren terug terwijl in de hoogste Alpen de eerste verse sneeuw valt.' },
    { name: 'November',  season: 'Herfst',   discharge: 2120, rainFactor: 0.74, meltFactor: 0.12, snowLine: 29, waterLevel: 0.42, note: 'Verdamping neemt sterk af en herfstregen laat het waterpeil merkbaar stijgen.' },
    { name: 'December',  season: 'Winter',   discharge: 2540, rainFactor: 0.88, meltFactor: 0.08, snowLine: 25, waterLevel: 0.66, note: 'Neerslag in de Alpen valt als sneeuw (opslag), terwijl regen in Duitsland de Rijn doet zwellen.' }
  ];

  // Volledige Begrippenlijst (23 begrippen, identieke opbouw aan GletsjerSim 3D & Aanslibbingskust 3D)
  const TERMS = {
    'Stroomgebied': {
      section: 0,
      level: 'onderbouw',
      hotspotId: 'zijrivier-moezel',
      def: 'Het hele gebied waaruit een hoofdrivier en al haar zijrivieren regen- en smeltwater opvangen.',
      extra: 'Het stroomgebied van de Rijn beslaat circa 185.000 km² verspreid over negen Europese landen, van Zwitserland tot Nederland.'
    },
    'Waterscheiding': {
      section: 0,
      level: 'onderbouw',
      hotspotId: 'waterscheiding',
      def: 'De hoge berg- of heuvelkam die twee stroomgebieden van elkaar scheidt.',
      extra: 'Neerslag aan de ene kant van de waterscheiding stroomt naar de Rijn; neerslag aan de andere kant vloeit af naar bijvoorbeeld de Donau, Rhône of Elbe.'
    },
    'Exogene krachten': {
      section: 0,
      level: 'onderbouw',
      hotspotId: 'vdal',
      def: 'Krachten die van buitenaf het landschap afbreken en opnieuw opbouwen (water, ijs, wind en zwaartekracht).',
      extra: 'Exogene krachten werken via verwering, erosie en sedimentatie en slijten gebergten af die door endogene krachten (platentektoniek, vulkanisme) zijn gevormd.'
    },
    'Verwering': {
      section: 1,
      level: 'onderbouw',
      hotspotId: 'vdal',
      def: 'Het ter plekke afbrokkelen en losmaken van gesteente door weer, temperatuurwisselingen, vorst en plantenwortels.',
      extra: 'Belangrijk verschil: bij verwering blijft het gesteente nog liggen; pas zodra water, ijs of wind het meeneemt noemen we het erosie.'
    },
    'Rivierbalans (dynamisch evenwicht)': {
      section: 4,
      level: 'bovenbouw',
      hotspotId: 'meander',
      def: 'Het samenspel tussen waterenergie (afvoer × verhang) en lading (sedimentaanvoer × korrelgrootte) dat bepaalt of een rivier erodeert of opvult.',
      extra: 'Verandert één factor — bijvoorbeeld een steilere geul door rechttrekken of minder sediment door een stuwdam/meer — dan zoekt de rivier via erosie of sedimentatie een nieuw evenwicht.'
    },
    'Stroomstelsel': {
      section: 0,
      level: 'onderbouw',
      hotspotId: 'zijrivier-main',
      def: 'De hoofdrivier samen met alle zijrivieren, beken en vertakkingen binnen één stroomgebied.',
      extra: 'Het stroomstelsel van de Rijn heeft de vorm van een boom met takken: hoog in de bergen veel kleine beken, in Duitsland grote zijrivieren en in Nederland vertakkingen.'
    },
    'Brongebied': {
      section: 1,
      level: 'onderbouw',
      hotspotId: 'brongebied',
      def: 'Het hooggelegen startpunt waar een rivier ontstaat uit smeltwater, bronnen en bergneerslag.',
      extra: 'De Rijn begint in het Zwitserse Gotthardmassief rond 2.345 meter hoogte (Tomasee bij de Voorrijn en gletsjerbeken bij de Achterrijn).'
    },
    'Bovenloop': {
      section: 1,
      level: 'onderbouw',
      hotspotId: 'vdal',
      def: 'Het eerste, steile gedeelte van een rivier in het gebergte waar het water zeer snel stroomt en diepte-erosie overheerst.',
      extra: 'Kenmerken van de bovenloop zijn een groot verhang, smalle V-dalen, stroomversnellingen en grof sediment (keien en grind).'
    },
    'Diepte-erosie & V-dal': {
      section: 1,
      level: 'onderbouw',
      hotspotId: 'vdal',
      def: 'Het verticaal uitschuren van de rivierbodem door snelstromend water en stenen, waardoor een scherp V-vormig dal ontstaat.',
      extra: 'In tegenstelling tot een breed U-dal van een gletsjer snijdt een bergrivier zich smal en diep in het gesteente in.'
    },
    'Waterval & terugschrijdende erosie': {
      section: 1,
      level: 'onderbouw',
      hotspotId: 'waterval',
      def: 'Een steile sprong in de rivier waar hard gesteente boven zacht gesteente ligt; doordat het zachte gesteente sneller wegslijt, schuift de waterval langzaam stroomopwaarts op.',
      extra: 'Bij de waterval van Schaffhausen (Rheinfall) holt vallend water in het kolkgat het zachte gesteente uit (ondermijning), waarna de overhangende kalklaag afbreekt.'
    },
    'Verhang': {
      section: 4,
      level: 'bovenbouw',
      hotspotId: 'vdal',
      def: 'Het gemiddelde hoogteverschil van een rivier per kilometer lengte (uitgedrukt in meter of centimeter per km).',
      extra: 'In de Zwitserse Alpen bedraagt het verhang van de Rijn meerdere meters per km; in Nederland is dit minder dan 10 cm per km.'
    },
    'Verval': {
      section: 4,
      level: 'bovenbouw',
      hotspotId: 'brongebied',
      def: 'Het totale hoogteverschil tussen twee punten langs een rivier, bijvoorbeeld tussen de bron en de monding.',
      extra: 'Het totale verval van de Rijn tussen de bron in Zwitserland (ca. 2.345 m) en de Noordzee (0 m) is ongeveer 2.345 meter.'
    },
    'Puinwaaier': {
      section: 1,
      level: 'bovenbouw',
      hotspotId: 'puinwaaier',
      def: 'Een waaiervormige ophoping van grof grind en keien aan de voet van een gebergte waar het verhang plotseling kleiner wordt.',
      extra: 'Door het abrupte verlies aan stroomsnelheid kan de rivier het zwaarste bergpuin niet verder meenemen.'
    },
    'Zijrivier': {
      section: 2,
      level: 'onderbouw',
      hotspotId: 'zijrivier-moezel',
      def: 'Een kleinere rivier die uitmondt in een grotere hoofdrivier en extra water en sediment aanvoert.',
      extra: 'Belangrijke zijrivieren van de Rijn zijn de Aare (Zwitserland), de Neckar, de Main en de Moezel (Duitsland).'
    },
    'Middenloop': {
      section: 2,
      level: 'onderbouw',
      hotspotId: 'meander',
      def: 'Het middengedeelte van een rivier in het heuvelland met een matig verhang, waarin erosie en sedimentatie elkaar afwisselen.',
      extra: 'In de middenloop wordt het dal breder, groeit de rivier door zijrivieren en ontstaan grote rivierbochten (meanders).'
    },
    'Meander': {
      section: 2,
      level: 'onderbouw',
      hotspotId: 'meander',
      def: 'Een natuurlijke, steeds sterker gekromde lus in een rivier in een breder, vlakker dal.',
      extra: 'Meanders ontstaan doordat het water in de buitenbocht sneller stroomt en grond wegschuurt, terwijl het in de binnenbocht juist zand afzet.'
    },
    'Stootoever & glij-oever': {
      section: 2,
      level: 'bovenbouw',
      hotspotId: 'meander',
      def: 'De steile buitenbocht waar erosie plaatsvindt (stootoever) tegenover de flauwe binnenbocht waar zand bezinkt (glij-oever).',
      extra: 'Door het voortdurend opschuiven van stoot- en glij-oever wandelt een meander langzaam door het rivierdal.'
    },
    'Hoefijzermeer': {
      section: 2,
      level: 'onderbouw',
      hotspotId: 'hoefijzermeer',
      def: 'Een boogvormig stilstaand meer dat achterblijft nadat een rivier bij hoogwater een smalle meanderhals heeft afgesneden.',
      extra: 'De rivier kiest de kortere, steilere route; beide uiteinden van de oude lus slibben dicht en vormen waardevolle riviernatuur.'
    },
    'Benedenloop': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'splitsing',
      def: 'Het laatste, vrijwel vlakke traject van een rivier richting zee, waar het verhang minimaal is en sedimentatie overheerst.',
      extra: 'In Nederland splitst de Rijn zich in de benedenloop in de Waal, Nederrijn/Lek en IJssel voordat het water de Noordzee bereikt.'
    },
    'Sedimentatie (afzetting)': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'sedimentpluim',
      def: 'Het bezinken en achterblijven van meegevoerd verweringsmateriaal (grind, zand, klei, slib) wanneer de stroomsnelheid afneemt.',
      extra: 'Rivierwater sorteert materiaal op zwaarte: zware keien bezinken eerst (bovenloop), fijne klei en slib pas helemaal onderaan in de delta.'
    },
    'Oeverwal & komgrond': {
      section: 3,
      level: 'bovenbouw',
      hotspotId: 'uiterwaard',
      def: 'Hoger gelegen zandrug direct naast de riviergeul (oeverwal) en lager gelegen gebied met fijne rivierklei verder weg (komgrond).',
      extra: 'Bij een overstroming verliest het water direct buiten de geul snelheid zodat grover zand bezinkt; de fijnste kleideeltjes zakken verderop in de kommen.'
    },
    'Uiterwaard & winterdijk': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'uiterwaard',
      def: 'De strook land langs de rivier die bij hoogwater mag overstromen (uiterwaard), begrensd door de hoge winterdijk die het achterland beschermt.',
      extra: 'Met projecten zoals Ruimte voor de Rivier krijgen uiterwaarden meer capaciteit om piekafvoeren van de Rijn veilig op te vangen.'
    },
    'Delta (riviermonding)': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'delta',
      def: 'Een waaiervormig afzettingsgebied bij de monding van een rivier in zee, waar de stroom zich in meerdere armen splitst.',
      extra: 'De Rijn-Maasdelta vormt een groot deel van West- en Midden-Nederland en behoort tot de vruchtbaarste en dichtstbevolkte delta’s ter wereld.'
    },
    'Gemengde rivier & regime': {
      section: 5,
      level: 'bovenbouw',
      hotspotId: 'brongebied',
      def: 'Een rivier die wordt gevoed door zowel smeltwater als regenwater (gemengde rivier), met een jaarlijkse schommeling in afvoer (regime).',
      extra: 'Dankzij Alpiene sneeuw- en gletsjersmelt in de zomer en regenwater in de winter heeft de Rijn het hele jaar door voldoende water.'
    },
    'Kanalisatie (rechttrekken)': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'kanalisatie-geul',
      requiresChannelized: true,
      def: 'Het kunstmatig rechtmaken, versmallen, uitdiepen en met kades/stuwen vastleggen van een natuurlijke rivier.',
      extra: 'Kanalisatie maakt de rivier beter bevaarbaar en levert landbouwgrond op, maar verhoogt de stroomsnelheid en het overstromingsrisico stroomafwaarts.'
    },
    'Piekafvoer & overstromingsrisico': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'kanalisatie-dijk',
      requiresChannelized: true,
      def: 'Een plotselinge, zeer hoge waterafvoer na zware regen of snelle dooi; in een gekanaliseerde rivier stijgt het waterpeil hierdoor gevaarlijk snel.',
      extra: 'Doordat bochten en brede uiterwaarden verdwijnen, kan de rivier overtollig water niet tijdelijk bergen en neemt de druk op de dijken sterk toe.'
    },
    'Bodemdaling (inklinking)': {
      section: 3,
      level: 'bovenbouw',
      hotspotId: 'kanalisatie-bodem',
      requiresChannelized: true,
      def: 'Het geleidelijk zakken van veen- en kleigrond in drooggelegde polders doordat grondwater wordt weggepompt en er geen vers rivierslib meer bezinkt.',
      extra: 'In gekanaliseerde riviergebieden komt de bodem vaak lager te liggen dan de rivier zelf, wat verdroging én kwetsbaarheid bij dijkdoorbraken vergroot.'
    },
    'Ruimte voor de Rivier': {
      section: 3,
      level: 'onderbouw',
      hotspotId: 'kanalisatie-monding',
      requiresChannelized: true,
      def: 'Moderne waterbeheer-aanpak waarbij dijken worden verlegd, uiterwaarden verlaagd en nevengeulen gegraven om de nadelen van kanalisatie op te vangen.',
      extra: 'Door de rivier weer meer ruimte te geven daalt de hoogwaterstand en keert natuurlijke riviernatuur deels terug.'
    }
  };

  // Samenvattende vergelijking voor het Samenvatting-modal
  const SUMMARY = {
    zones: [
      {
        title: 'Bovenloop (Zwitserse Alpen)',
        km: 'km 0 – 380',
        slope: 'Groot verhang (> 5 m/km)',
        speed: 'Hoge stroomsnelheid',
        process: 'Diepte-erosie overheerst',
        forms: 'Smal V-dal, stroomversnellingen, puinwaaier',
        sediment: 'Keien & grof grind'
      },
      {
        title: 'Middenloop (Duitsland)',
        km: 'km 380 – 900',
        slope: 'Matig verhang (0,2 – 0,8 m/km)',
        speed: 'Matige stroomsnelheid',
        process: 'Erosie én sedimentatie',
        forms: 'Zijrivieren (Main, Moezel), meanders, hoefijzermeer',
        sediment: 'Grind & rivierzand'
      },
      {
        title: 'Benedenloop (Nederland)',
        km: 'km 900 – 1.233',
        slope: 'Zeer klein verhang (< 0,1 m/km)',
        speed: 'Lage stroomsnelheid',
        process: 'Sedimentatie overheerst',
        forms: 'Splitsingen (Waal/Lek/IJssel), uiterwaarden, Rijn-Maasdelta',
        sediment: 'Fijn zand, klei & slib'
      }
    ],
    text: 'Van de Zwitserse Alpen tot de Noordzee verandert de Rijn stap voor stap van een woeste, insnijdende bergrivier (bovenloop) via een slingerende rivier met grote zijrivieren (middenloop) in een brede, sediment-afzettende deltarivier (benedenloop). Omdat de Rijn gevoed wordt door zowel Alpiene smeltwater als regenwater, is het een gemengde rivier.'
  };

  global.RHINE_DATA = {
    LEARNING_GOALS: LEARNING_GOALS,
    SECTIONS: SECTIONS,
    HOTSPOTS: HOTSPOTS,
    CAMERA_PRESETS: CAMERA_PRESETS,
    MONTHS: MONTHS,
    TERMS: TERMS,
    SUMMARY: SUMMARY
  };
})(window);
