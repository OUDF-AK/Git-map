# VWO Aardrijkskunde Eindexamentrainer

Een 100% statische, schoolvriendelijke web-app (HTML, CSS en vanilla JavaScript) waarmee 5/6-vwo-leerlingen in 2 snelle stappen (`Antwoorden & verbeteren` → `Nakijken`) oefenen met het correct, volledig en examengericht formuleren van eindantwoorden voor het Centraal Examen Aardrijkskunde.

- **Geen build-stap, geen backend, geen API-sleutels**
- **Werkt direct lokaal** (dubbelklik op `index.html`) én op **GitHub Pages**
- **Alle paden zijn relatief** (`./style.css`, `./data/examens.js`, `./app.js`)
- **Leerlingvoortgang** wordt lokaal opgeslagen in `localStorage` (met reset-knop)

## Mappenstructuur

```text
vwo-examentrainer/
├── index.html         # Hoofdpagina met filters, 2-staps trainer, voortgang & spiekkaart
├── style.css          # Rustig, responsive licht thema met hoog contrast
├── app.js             # Formuleerchecks, 2-staps logica, voortgang & modals
├── data/
│   └── examens.js     # Databestand met examenvragen (geladen via <script>-tag)
├── cloudflare-worker/ # Optionele AI-coach & AI-nakijkhulp (Cloudflare Worker + Gemini API)
│   ├── worker.js
│   ├── wrangler.toml
│   └── README-AI-SETUP.md
├── bronnen/           # Bronnenboekje-pagina's & Kaartenkatern-kaarten (2025 TV1 & TV2, 2026 TV1 & TV2)
└── README.md          # Deze handleiding
```

## Lokaal testen

Open `index.html` direct in een moderne browser (Chrome, Edge, Firefox of Safari). Omdat `data/examens.js` via een normale `<script src="./data/examens.js">` wordt geladen, zijn er geen CORS-fouten.

## Publiceren op GitHub Pages

### Optie A — Als submap in een bestaande GitHub Pages-repository
1. Commit en push de map `vwo-examentrainer/` naar je repository.
2. De trainer is daarna direct bereikbaar op:
   `https://<gebruikersnaam>.github.io/<repository>/vwo-examentrainer/`
3. Optioneel: voeg op je hoofdpagina een link toe naar `vwo-examentrainer/index.html`.

### Optie B — Als losse repository
1. Maak een nieuwe repository op GitHub aan en upload de inhoud van `vwo-examentrainer/` naar de hoofdmap (`index.html` direct in de root).
2. Ga op GitHub naar **Settings → Pages**.
3. Kies bij **Source**: `Deploy from a branch`, selecteer branch `main` en map `/ (root)`, en klik op **Save**.
4. Na ongeveer een minuut staat de site live op:
   `https://<gebruikersnaam>.github.io/<repository>/`

## Status: Fase 2 (CE 2025 TV1 & TV2 en CE 2026 TV1 & TV2 geladen)

- **Fase 2 (huidige versie):** Bevat **134 officiële vragen (totaal 270 punten)** uit vier Centraal Examens Aardrijkskunde VWO:
  - **CE 2026 Tijdvak 1 (`VW-0131-a-26-1`)**: 33 vragen, 68 punten (7 opgaven), inclusief de officiële **Aanvulling op het correctievoorschrift 2026-1** (`VW-0131-a-26-1-c-A1`) bij **vraag 21a** (zichtbaar bij het nakijken in Stap 2) en letterlijke teksten uit het Bronnenboekje.
  - **CE 2026 Tijdvak 2 (`VW-0131-a-26-2`)**: 34 vragen, 66 punten (8 opgaven), met verwijzingen naar het officiële Bronnenboekje en Kaartenkatern 2026 tijdvak 2.
  - **CE 2025 Tijdvak 1 (`VW-0131-a-25-1`)**: 32 vragen, 67 punten (7 opgaven), inclusief letterlijke teksten en tabellen uit het Bronnenboekje 2025 tijdvak 1.
  - **CE 2025 Tijdvak 2 (`VW-0131-a-25-2`)**: 35 vragen, 69 punten (8 opgaven), inclusief het officiële **CvTE-erratumblad** (`VW-0131-a-25-2-b-E`) bij **bron 12 / vraag 18** en alle 16 bronnenboekje-pagina’s + 13 kaartenkatern-pagina’s in `./bronnen/2025-tv2/`.
  - **Directe bronnen- en kaartenweergave op de pagina:**
    - Alle **115 Bronnenboekje-pagina’s en Kaartenkatern-kaarten** (2025 TV1 & TV2, 2026 TV1 & TV2) staan als geoptimaliseerde JPEGs in `./bronnen/` en worden **direct naast het antwoordveld (desktop) of eronder (mobiel)** weergegeven (met bron-wissel-pills, directe kaartselectie en klik-om-in-te-zoomen tot 300%).
    - De automatische **Examenblad.nl-fallback** blijft als vangnet actief wanneer afbeeldingen ontbreken of wanneer je `?bronnen=extern` achter de URL zet.
  - De **Spiekkaart** sluit aan op de **Syllabus CE 2025 Aardrijkskunde VWO (versie 2)** met de 6 gouden formuleerregels, examenwerkwoorden en een 3e tab met de 6 geografische werkwijzen.
- **Verder uitbreiden:**
  - Extra examens (bijv. 2024 TV1/TV2) kunnen op hetzelfde schema worden toegevoegd aan `window.EXAMEN_DATA` en `window.KAARTENKATERN_DATA` in `data/examens.js`, met afbeeldingen in `./bronnen/<jaar>-tv<n>/`.
