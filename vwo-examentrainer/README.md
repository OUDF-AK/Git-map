# VWO Aardrijkskunde Eindexamentrainer

Een 100% statische, schoolvriendelijke web-app (HTML, CSS en vanilla JavaScript) waarmee 5/6-vwo-leerlingen in 4 vaste stappen oefenen met het correct, volledig en examengericht formuleren van eindantwoorden voor het Centraal Examen Aardrijkskunde.

- **Geen build-stap, geen backend, geen API-sleutels**
- **Werkt direct lokaal** (dubbelklik op `index.html`) én op **GitHub Pages**
- **Alle paden zijn relatief** (`./style.css`, `./data/examens.js`, `./app.js`)
- **Leerlingvoortgang** wordt lokaal opgeslagen in `localStorage` (met reset-knop)

## Mappenstructuur

```text
vwo-examentrainer/
├── index.html         # Hoofdpagina met filters, 4-staps trainer, voortgang & spiekkaart
├── style.css          # Rustig, responsive licht thema met hoog contrast
├── app.js             # Formuleerchecks, 4-staps logica, voortgang & modals
├── data/
│   └── examens.js     # Databestand met examenvragen (geladen via <script>-tag)
├── bronnen/           # Bronnenboekje-pagina's & Kaartenkatern-kaarten (2025 TV1, 2026 TV1 & TV2)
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

## Status: Fase 2 (CE 2026 TV1 & TV2 en CE 2025 TV1 geladen)

- **Fase 2 (huidige versie):** Bevat **99 officiële vragen (totaal 201 punten)** uit drie Centraal Examens Aardrijkskunde VWO:
  - **CE 2026 Tijdvak 1 (`VW-0131-a-26-1`)**: 33 vragen, 68 punten (7 opgaven), inclusief de officiële **Aanvulling op het correctievoorschrift 2026-1** (`VW-0131-a-26-1-c-A1`) bij **vraag 21a** (zichtbaar in Stap 4) en letterlijke teksten uit het Bronnenboekje.
  - **CE 2026 Tijdvak 2 (`VW-0131-a-26-2`)**: 34 vragen, 66 punten (8 opgaven), met verwijzingen naar het officiële Bronnenboekje en Kaartenkatern 2026 tijdvak 2.
  - **CE 2025 Tijdvak 1 (`VW-0131-a-25-1`)**: 32 vragen, 67 punten (7 opgaven), inclusief letterlijke teksten en tabellen uit het Bronnenboekje 2025 tijdvak 1.
  - **Automatische bronnen-fallback (lokaal vs. GitHub Pages):**
    - *Lokaal / besloten (met `./bronnen/` aanwezig):* alle **Bronnenboekje-pagina’s** en **Kaartenkatern-kaarten** (2025 TV1, 2026 TV1 & TV2) zijn als geoptimaliseerde lokale JPEGs opgenomen in `./bronnen/` en direct te openen, door te bladeren en in te zoomen (tot 300% + slepen) via de ingebouwde viewer.
    - *Publiek op GitHub Pages (`ak-oudf.nl`):* via de root `.gitignore` blijft `vwo-examentrainer/bronnen/` buiten de openbare repository (i.v.m. auteursrechten van derden zoals Bosatlas en fotobureaus). De app detecteert automatisch dat `./bronnen/` ontbreekt en schakelt dan zonder foutmeldingen over naar directe links naar de officiële **Examenblad.nl**-pagina’s met de juiste documentcodes (bijv. `VW-0131-a-26-1-b` en `VW-0131-a-26-1-k`). Test dit lokaal met `?bronnen=extern` achter de URL.
  - De **Spiekkaart** sluit aan op de **Syllabus CE 2025 Aardrijkskunde VWO (versie 2)** met de 6 gouden formuleerregels, examenwerkwoorden en een 3e tab met de 6 geografische werkwijzen.
- **Verder uitbreiden:**
  - Extra examens (bijv. 2025 TV2 of 2024 TV1/TV2) kunnen op hetzelfde schema worden toegevoegd aan `window.EXAMEN_DATA` en `window.KAARTENKATERN_DATA` in `data/examens.js`, met afbeeldingen in `./bronnen/<jaar>-tv<n>/`.
