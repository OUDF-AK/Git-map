# Back-up van externe Aardrijkskunde-modellen

**Datum back-up:** 16 december 2026

Deze map bevat lokale kopieën van de GitHub-repositories achter de twee opgegeven GitHub Pages-websites, inclusief de 3 aparte repositories waarnaar GeoStudio extern doorverwijst. De `.git`-mappen van de gekloonde repositories zijn verwijderd zodat alle bestanden veilig binnen deze werkmap/OneDrive-map bewaard (en eventueel in Git meegenomen) kunnen worden.

## 1. GeoStudio (`vdlubben.github.io/geo-studio`)

- **Hoofdmap:** `vdlubben-geo-studio/` (`index.html`)
- **Bron-repository:** https://github.com/vdlubben/geo-studio (`fcbc09de146fc4da3022a2d2b080f2094cc53f4f`, 2026-12-06)
- **Modellen direct in `vdlubben-geo-studio/`:**
  - `seizoenen-3d.html` — Seizoenen 3D
  - `itcz_moesson_3d.html` — ITCZ & Moesson 3D
  - `waterkringloop-3d.html` — Waterkringloop 3D
  - `vulkaantypes-3d.html` — Vulkaantypes 3D
  - `gletsjer-3d.html` — Gletsjer 3D
  - `cbs-vruchtbaarheid.html` — CBS Vruchtbaarheid
  - `kaart6_vergrijzing.html` — Vergrijzing
  - `cbs-handel.html` — CBS Handel
- **Extern gekoppelde GeoStudio-modellen (ook meegekopieerd, links in `vdlubben-geo-studio/index.html` lokaal aangepast):**
  - `vdlubben-klas1kaartmeester/` — KaartMeester (`https://github.com/vdlubben/klas1kaartmeester`, commit `42a5864e333f0a3c2a1205d44237d24cea4a727c`)
  - `vdlubben-klas1kern-mindmap/` — Kernzinnen & Woordspin: Vulkanen (`https://github.com/vdlubben/klas1kern-mindmap`, commit `863849398601e2edefd5559b15d2d0f8e5757728`)
  - `vdlubben-plaattektoniek/` — Plaattektoniek (`https://github.com/vdlubben/plaattektoniek`, commit `2f722d2db111b8af58f02af70ac847ae51809b1c`)

## 2. GeoAtlas / Gletsjer-model (`tobinhorsefighter.github.io/Gletsjer-model/#collectie`)

- **Hoofdmap:** `tobinhorsefighter-Gletsjer-model/` (`index.html`, `bevolking.html`)
- **Bron-repository:** https://github.com/tobinhorsefighter/Gletsjer-model (`f2d7b7de80ff809be68223b3e2a947f08f570e7a`, 2026-12-16)
- **Losse 3D-simulaties in submappen:**
  - `subduction-zone-3d/` — Subductiezones
  - `rivier-stroomgebied-3d/` — Stroomgebied Rijn
  - `gletsjer-simulatie-3d/` — Gletsjers (inclusief `standalone/index.html`)
  - `afbraakkust-3d/` — Klifkust (Afbraakkust)
  - `aanslibbingskust-3d/` — Aanslibbingskust
  - `moesson-itcz-3d/` — ITCZ & Moesson in India
- **Overige modellen in de hoofdapp (`js/three/models-builder.js`):**
  - Vulkanen, Platentektoniek, Klimaatzones, en de pagina `bevolking.html`.

## Lokaal openen

- **GeoStudio:** open `vdlubben-geo-studio/index.html` in een browser.
- **Gletsjer-model / Collectie:** open `tobinhorsefighter-Gletsjer-model/index.html` (of start `tobinhorsefighter-Gletsjer-model/start-server.ps1` als een simulatie een lokale webserver nodig heeft).
