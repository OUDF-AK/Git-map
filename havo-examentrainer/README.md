# HAVO Aardrijkskunde Eindexamentrainer

Een 100% statische, schoolvriendelijke web-app (HTML, CSS en vanilla JavaScript) waarmee 4/5-havo-leerlingen in 2 snelle stappen (`Antwoorden & verbeteren` → `Nakijken`) oefenen met het correct, volledig en examengericht formuleren van eindantwoorden voor het Centraal Examen Aardrijkskunde.

- **Geen build-stap, geen backend, geen API-sleutels in de frontend**
- **Werkt direct lokaal** (dubbelklik op `index.html`) én op **GitHub Pages**
- **Alle paden zijn relatief** (`./style.css`, `./data/examens.js`, `./app.js`)
- **Eigen leerlingvoortgang** in `localStorage` (`havo_ak_examentrainer_progress_v1`), volledig gescheiden van de VWO-examentrainer
- **AI-coach & AI-nakijken:** direct gekoppeld aan dezelfde Cloudflare Worker als de VWO-trainer (`vwo-examentrainer/cloudflare-worker/`)

## Mappenstructuur

```text
havo-examentrainer/
├── index.html         # Hoofdpagina met filters, 2-staps trainer, voortgang & spiekkaart
├── style.css          # Rustig, responsive licht thema in ak-oudf.nl huisstijl
├── app.js             # Formuleerchecks, 2-staps logica, AI-koppeling & voortgang
├── data/
│   └── examens.js     # Databestand met examenvragen (geladen via <script>-tag)
└── README.md          # Deze handleiding
```

## Status: Fase 2 (CE HAVO 2025 TV1 & TV2, 2026 TV1 & TV2 geladen)

- Bevat alle **132 officiële vragen (totaal 265 punten)** uit vier Centraal Examens Aardrijkskunde HAVO:
  - **CE HAVO 2026 Tijdvak 1 (`HA-0131-a-26-1`)**: 33 vragen, 67 punten (7 opgaven), incl. alle 18 bronnen en 13 kaartenkatern-pagina’s in `./bronnen/2026-tv1/`.
  - **CE HAVO 2026 Tijdvak 2 (`HA-0131-a-26-2`)**: 32 vragen, 66 punten (8 opgaven), incl. de officiële **Aanvulling op het correctievoorschrift 2026-2** (`HA-0131-a-26-2-c-A1`) bij **vraag 14**, plus alle 23 bronnen en kaartenkatern-pagina’s in `./bronnen/2026-tv2/`.
  - **CE HAVO 2025 Tijdvak 1 (`HA-0131-a-25-1`)**: 35 vragen, 67 punten (7 opgaven), incl. beide officiële CvTE-aanvullingen (`HA-0131-a-25-1-c-A1` bij **vragen 15 & 31** en `HA-0131-a-25-1-c-A2` bij **vraag 26**), plus alle 19 bronnen en 12 kaartenkatern-pagina’s in `./bronnen/2025-tv1/`.
  - **CE HAVO 2025 Tijdvak 2 (`HA-0131-a-25-2`)**: 32 vragen, 65 punten (8 opgaven), plus alle 23 bronnen en 14 kaartenkatern-pagina’s in `./bronnen/2025-tv2/`.
- **Bronnen & kaarten:** alle pagina’s uit de Bronnenboekjes en Kaartenkaterns staan als geoptimaliseerde JPEGs in `./bronnen/` en worden direct groot onder het antwoordveld getoond (met klik-om-in-te-zoomen tot 300% en automatische Examenblad.nl-fallback als vangnet / via `?bronnen=extern`).
- **Verder uitbreiden:** extra officiële HAVO-examens (bijv. 2024 TV1/TV2) kunnen op hetzelfde schema worden toegevoegd aan `window.EXAMEN_DATA`, `window.KAARTENKATERN_DATA` en `window.EXAMENBLAD_LINKS` in `data/examens.js`, met afbeeldingen in `./bronnen/<jaar>-tv<n>/`.

## Lokaal testen

Open `index.html` direct in een moderne browser (Chrome, Edge, Firefox of Safari). Zet `?ai=demo` achter de URL om de AI-coach en AI-nakijkhulp zonder live Worker-aanroep in voorbeeldmodus te testen.
