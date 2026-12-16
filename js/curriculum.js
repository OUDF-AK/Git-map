/**
 * ============================================================================
 * INHOUD VAN DE WEBSITE — Aardrijkskunde (Methode De Geo)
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
        links: []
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
        links: []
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
            title: 'Gletsjer 3D',
            url: 'gletsjer-3d/index.html',
            type: '3D-model',
            note: 'Van V-dal naar U-dal, firnbekken, morenen en terugtrekking'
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
        links: []
      },
      {
        id: 'k3-h3',
        title: 'H3 Chili: het land waar de aarde ophoudt',
        description: '',
        links: []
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
    emptyText: 'Binnenkort nieuwe links en modellen',
    chapters: [
      {
        id: 'alg-kaarten-gis',
        title: 'Interactieve kaarten & GIS',
        description: '',
        links: []
      },
      {
        id: 'alg-3d-animaties',
        title: '3D-modellen & animaties',
        description: '',
        links: []
      },
      {
        id: 'alg-links',
        title: 'Handige aardrijkskunde-links',
        description: '',
        links: []
      }
    ]
  }
];
