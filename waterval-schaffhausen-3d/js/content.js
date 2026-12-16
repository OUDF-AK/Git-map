/* Dutch Educational Content: 3 Phases of the Schaffhausen Waterfall (Rheinfall), Hotspots & Glossary */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  const P = RS.Profile;

  const RHEINFALL_PHOTO = {
    src: 'img/rheinfall-schaffhausen.jpg',
    alt: 'De Rheinfall bij Schaffhausen, op de grens van Zwitserland en Duitsland',
    title: 'Bron 12 · De Rheinfall bij Schaffhausen',
    caption: 'De Rheinfall bij Schaffhausen (150 m breed, 23 m hoog) is de grootste waterval van Europa. De Rijn stort hier over harde Jura-kalksteen (Malmkalk) naar beneden in zachtere lagen grind en sediment uit de laatste ijstijd.'
  };

  const PHASES = [
    {
      index: 0,
      phaseT: 0.0,
      shortTitle: 'Fase 1: Ontstaan',
      badge: 'Fase 1 / 3',
      title: 'Ontstaan van de waterval & uitholling',
      desc:
        'De Rijn stroomt bij Schaffhausen over een laag hard gesteente (laag A, kalksteen) die bovenop zacht gesteente (laag B) ligt. Waar het water over de rand stort, schuurt het krachtige, wervelende water het zachte gesteente veel sneller weg dan het harde gesteente. Zo ontstaat een steile waterval en een diep kolkgat.',
      question: {
        q: 'Waarom ontstaat een waterval juist op de plek waar hard gesteente bovenop zacht gesteente ligt?',
        a: 'Het zachte gesteente (laag B) slijt door erosie veel sneller weg dan het harde gesteente (laag A). Hierdoor blijft er een steile drempel van hard gesteente staan waar het water recht naar beneden stort.'
      },
      cameraPreset: 'diagram',
      metrics: [
        { label: 'Laag A (boven)', value: 'Hard gesteente' },
        { label: 'Laag B (onder)', value: 'Zacht gesteente' },
        { label: 'Verval (Rheinfall)', value: 'ca. 23 meter' },
        { label: 'Breedte Rheinfall', value: 'ca. 150 meter' }
      ],
      hotspots: [
        {
          id: 'hard-rock',
          label: 'Laag A · Hard gesteente',
          getPos: (st) => new THREE.Vector3(-12.5, P.yInterfaceAB(-12.5) + 1.7, P.Z_MAX + 0.4),
          focusCam: { pos: [-8, 12, 30], target: [-10, 9.2, 4] },
          popup: 'Laag A bestaat uit hard gesteente (bij Schaffhausen: harde Jura-kalksteen / Malmkalk). Het rivierwater kan deze stevige laag maar heel langzaam uitslijten, waardoor er een steile rand blijft bestaan.',
          details: 'Kenmerk: hoge weerstand tegen erosie · vormt de rand van de waterval en de rotspilaren (Rheinfallfelsen).',
          photo: RHEINFALL_PHOTO
        },
        {
          id: 'soft-rock',
          label: 'Laag B · Zacht gesteente',
          getPos: (st) => new THREE.Vector3(-12.5, P.yInterfaceAB(-12.5) * 0.48, P.Z_MAX + 0.4),
          focusCam: { pos: [-7, 7, 30], target: [-8, 4.8, 4] },
          popup: 'Laag B bestaat uit zachter gesteente (zoals zandsteen, mergel of losser ijstijdgrind). Dit materiaal wordt door stromend en wervelend water veel makkelijker en sneller weggeschuurd.',
          details: 'Proces: differentiële erosie (verschil in erosiesnelheid tussen hard en zacht gesteente).'
        },
        {
          id: 'plunge-pool',
          label: 'Kolkgat & uitholling',
          getPos: (st) => new THREE.Vector3(st.poolCenterX + 0.6, 3.2, P.Z_MAX + 0.2),
          focusCam: { pos: [12, 8.5, 25], target: [4.5, 4.2, 4] },
          popup: 'Onderaan de waterval slaat het vallende water met enorme kracht neer. De draaiende waterwervelingen schuren een diepe kom uit in het zachte gesteente (een kolkgat) en beginnen laag B onder laag A weg te slijten.',
          details: 'Kijk door de transparante doorsnede naar de wervelende deeltjes die tegen laag B aan botsen.'
        },
        {
          id: 'fracture-line',
          label: 'Toekomstige breuklijn',
          getPos: (st) => new THREE.Vector3(st.xLip - 2.35, P.yTopA(st.xLip - 2.35) + 0.7, P.Z_MAX - 1.0),
          focusCam: { pos: [10, 15, 24], target: [0.5, 9.5, 4] },
          popup: 'De stippellijn geeft aan waar het harde gesteente (laag A) uiteindelijk zal scheuren zodra het zachte gesteente eronder te ver is weggesleten.',
          details: 'Ga naar Fase 2 om te zien wat er gebeurt als de ondersteuning wegvalt!'
        }
      ]
    },
    {
      index: 1,
      phaseT: 1.0,
      shortTitle: 'Fase 2: Ondermijning',
      badge: 'Fase 2 / 3',
      title: 'Ondermijning & terugschrijdende erosie',
      desc:
        'Het wervelende water en losse stenen hollen het zachte gesteente (laag B) steeds verder uit tot een diepe nis onder laag A. Omdat het overhangende harde gesteente geen steun meer heeft, scheurt het en breken zware rotsblokken af. De blokken vallen in het kolkgat en de waterval verplaatst zich stap voor stap stroomopwaarts.',
      question: {
        q: 'In welke richting verplaatst een waterval zich in de loop van duizenden jaren: stroomopwaarts of stroomafwaarts?',
        a: 'Stroomopwaarts (tegen de stroomrichting in)! Doordat de overhangende rand steeds afbrokkelt, schuift de waterval langzaam achteruit. Dit heet terugschrijdende erosie.'
      },
      cameraPreset: 'undercut',
      metrics: [
        { label: 'Hoofdproces', value: 'Ondermijning' },
        { label: 'Verplaatsing', value: 'Stroomopwaarts' },
        { label: 'Terugschrijding', value: 'ca. 135 meter' },
        { label: 'Kolkgat', value: 'Diep + puinblokken' }
      ],
      hotspots: [
        {
          id: 'undercut-cave',
          label: 'Ondermijning (nis in laag B)',
          getPos: (st) => new THREE.Vector3(st.xLip - 3.6, 5.4, P.Z_MAX + 0.2),
          focusCam: { pos: [8, 7.2, 22], target: [-3.8, 5.8, 4] },
          popup: 'Door spatwater en wervelingen wordt het zachte gesteente (laag B) ver onder de harde laag uitgehold. Er ontstaat een holle nis achter de waterval: dit proces heet ondermijning.',
          details: 'Hoe dieper de nis, hoe zwaarder de overhangende rand van laag A wordt.'
        },
        {
          id: 'falling-block',
          label: 'Afbrokkelend hard gesteente',
          getPos: (st) => new THREE.Vector3(st.xLip + 0.9, P.yTopA(st.xLip) - 0.8, 6.2),
          focusCam: { pos: [11, 11.5, 22], target: [0.0, 8.0, 4] },
          popup: 'Zodra het overhangende harde gesteente (laag A) te weinig steun heeft, ontstaan er scheuren en breekt een groot rotsblok af. Het blok stort naar beneden in het kolkgat.',
          details: 'Elke keer dat een blok afbreekt, schuift de rand van de waterval een stukje achteruit.'
        },
        {
          id: 'retreat-arrow',
          label: 'Terugschrijdende erosie',
          getPos: (st) => new THREE.Vector3(0.6, P.yTopA(0.6) + 1.8, P.Z_MAX - 0.5),
          focusCam: { pos: [14, 17, 30], target: [0.5, 10.0, 2] },
          popup: 'De rode stippellijn toont waar de waterval in Fase 1 lag. Door het steeds opnieuw uithollen en afbrokkelen verplaatst de waterval zich stroomopwaarts. Dat noem je terugschrijdende erosie.',
          details: 'Sinds de laatste ijstijd (ca. 15.000 jaar geleden) heeft ook de Rijn bij Schaffhausen zijn loop diep ingesneden.',
          photo: RHEINFALL_PHOTO
        },
        {
          id: 'boulders-pool',
          label: 'Puinblokken in kolkgat',
          getPos: (st) => new THREE.Vector3(st.poolCenterX + 1.1, 2.2, 6.8),
          focusCam: { pos: [11, 6.5, 21], target: [0.8, 2.8, 5] },
          popup: 'De afgebroken stukken hard gesteente blijven ronddraaien op de bodem van het kolkgat. Ze werken als een soort schuurpapier (abrasie) waardoor het zachte gesteente nóg sneller uitholt!',
          details: 'Zichtbaar door de doorsnede op de bodem van het kolkgat.'
        }
      ]
    },
    {
      index: 2,
      phaseT: 2.0,
      shortTitle: 'Fase 3: Stroomversnelling',
      badge: 'Fase 3 / 3',
      title: 'Verdwijnen van de waterval: stroomversnelling',
      desc:
        'Na zeer lange tijd (tienduizenden jaren) is de steile drempel zover afgesleten en teruggeschreden dat de verticale val verdwijnt. Zowel het harde gesteente (laag A) als het zachte gesteente (laag B) vormen nu een schuine, afgeronde helling. De waterval is veranderd in een snelle stroomversnelling met een geleidelijker verhang.',
      question: {
        q: 'Blijft de waterval bij Schaffhausen voor altijd bestaan? Leg uit met behulp van Fase 3.',
        a: 'Nee! Op geologische tijdschaal (tienduizenden jaren) slijt de rivier het hoogteverschil steeds verder weg, totdat de steile waterval verandert in een stroomversnelling en uiteindelijk een gewone, gelijkmatig hellende rivier.'
      },
      cameraPreset: 'diagram',
      metrics: [
        { label: 'Eindvorm', value: 'Stroomversnelling' },
        { label: 'Gesteentelagen', value: 'Schuin afgesleten' },
        { label: 'Overhang / kolkgat', value: 'Verdwenen' },
        { label: 'Verhang', value: 'Geleidelijke helling' }
      ],
      hotspots: [
        {
          id: 'rapids-slope',
          label: 'Stroomversnelling (helling)',
          getPos: (st) => new THREE.Vector3(3.6, 7.2, 0.0),
          focusCam: { pos: [18, 17, 29], target: [2.5, 6.5, 0] },
          popup: 'De verticale waterval is verdwenen. In plaats van recht omlaag te vallen, stroomt de rivier nu met hoge snelheid en wit schuim over een schuine helling: een stroomversnelling.',
          details: 'De rivier streeft altijd naar een zo gelijkmatig mogelijk lengteprofiel (evenwichtsprofiel).'
        },
        {
          id: 'beveled-a',
          label: 'Afgesleten laag A (hard)',
          getPos: (st) => new THREE.Vector3(-2.2, 9.2, P.Z_MAX + 0.3),
          focusCam: { pos: [4, 11, 29], target: [-2.0, 8.2, 4] },
          popup: 'Het harde gesteente (laag A) heeft geen scherpe, overhangende rand meer, maar loopt schuin af. De erosie heeft het hoogteverschil geleidelijk afgevlakt.',
          details: 'Vergelijk deze schuine lijn op de doorsnede met de steile rand in Fase 1 en 2!'
        },
        {
          id: 'smoothed-b',
          label: 'Geëgaliseerde laag B (zacht)',
          getPos: (st) => new THREE.Vector3(5.2, 4.4, P.Z_MAX + 0.3),
          focusCam: { pos: [13, 8.5, 29], target: [4.5, 4.5, 4] },
          popup: 'Ook de diepe uitholling (nis) en het kolkgat in het zachte gesteente (laag B) zijn verdwenen. De rivierbodem sluit nu vloeiend aan op het lagere dal.',
          details: 'Uiteindelijk ontstaat op zeer lange termijn een rustig stromende rivier zonder grote trappen.'
        }
      ]
    }
  ];

  const GLOSSARY = [
    {
      term: 'Hard gesteente (Laag A)',
      level: 'onderbouw',
      phase: 'Alle fases',
      def: 'Stevig, compact gesteente (zoals kalksteen bij Schaffhausen) dat door rivierwater slechts heel langzaam wordt weggeschuurd.'
    },
    {
      term: 'Zacht gesteente (Laag B)',
      level: 'onderbouw',
      phase: 'Alle fases',
      def: 'Minder stevig gesteente (zoals zandsteen, mergel of los grind) dat veel sneller slijt door erosie dan hard gesteente.'
    },
    {
      term: 'Erosie',
      level: 'onderbouw',
      phase: 'Alle fases',
      def: 'Het uitschuren en meenemen van gesteente en bodemmateriaal door stromend water, ijs of wind.'
    },
    {
      term: 'Ondermijning',
      level: 'onderbouw',
      phase: 'Fase 1 & 2',
      def: 'Het uithollen van de zachte gesteentelaag recht onder een harde laag, waardoor de harde laag gaat overhangen en uiteindelijk afbreekt.'
    },
    {
      term: 'Kolkgat',
      level: 'onderbouw',
      phase: 'Fase 1 & 2',
      def: 'Een diepe, komvormige kuil onderaan een waterval, uitgeschuurd door neerstortend water en ronddraaiende stenen.'
    },
    {
      term: 'Terugschrijdende erosie',
      level: 'onderbouw',
      phase: 'Fase 2',
      def: 'Het langzaam stroomopwaarts (achteruit) verplaatsen van een waterval doordat de rand steeds wordt ondermijnd en afbrokkelt.'
    },
    {
      term: 'Stroomversnelling',
      level: 'onderbouw',
      phase: 'Fase 3',
      def: 'Een steiler stuk in een rivier waar het water snel en onrustig over een schuine bodem stroomt, zonder dat er (nog) een verticale waterval is.'
    },
    {
      term: 'Rheinfall (Schaffhausen)',
      level: 'onderbouw',
      phase: 'Praktijkvoorbeeld',
      def: 'De grootste waterval van Europa (ca. 150 m breed, 23 m hoog), gelegen in de Rijn bij Schaffhausen op de grens van Zwitserland en Duitsland.'
    },
    {
      term: 'Differentiële erosie',
      level: 'bovenbouw',
      phase: 'Fase 1 & 2',
      def: 'Het verschijnsel dat verschillende gesteentelagen ongelijk snel worden afgebroken door verschillen in hardheid, waardoor reliëf (zoals een waterval) ontstaat.'
    },
    {
      term: 'Abrasie (schurende werking)',
      level: 'bovenbouw',
      phase: 'Fase 2',
      def: 'Het mechanisch afschuren van de rivierbodem en wanden door meegevoerde stenen, grind en zand die in het kolkgat rondwervelen.'
    },
    {
      term: 'Verhang & Evenwichtsprofiel',
      level: 'bovenbouw',
      phase: 'Fase 3',
      def: 'Het verhang is het hoogteverschil per kilometer rivier. Over lange tijd slijt een rivier steile knikken (watervallen) weg richting een vloeiend evenwichtsprofiel.'
    },
    {
      term: 'Malmkalk (Jura-kalksteen)',
      level: 'bovenbouw',
      phase: 'Praktijkvoorbeeld',
      def: 'De harde kalksteenlaag uit het Jura-tijdperk waar de Rijn bij Schaffhausen overheen stort, inclusief de karakteristieke rotspilaren (Rheinfallfelsen) midden in de waterval.'
    }
  ];

  RS.Content = {
    RHEINFALL_PHOTO,
    PHASES,
    GLOSSARY
  };
})(window.RheinfallSim);
