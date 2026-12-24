# AI-nakijkhulp & Socratische coach instellen (Optie 1)

Met deze gratis **Cloudflare Worker** koppel je de **VWO Aardrijkskunde Eindexamentrainer** veilig aan de **Google Gemini API**, zonder dat jouw API-sleutel ooit zichtbaar wordt op GitHub Pages / `ak-oudf.nl`.

> **Duur:** eenmalig ca. 5–10 minuten, helemaal via de browser (geen terminal nodig).

## Stap 1 — Gratis Gemini API-sleutel aanmaken
1. Ga naar [Google AI Studio](https://aistudio.google.com) en log in met je Google-account.
2. Klik op **Get API key** → **Create API key**.
3. Kopieer de sleutel en bewaar hem even (zet hem **nooit** in `app.js` of GitHub!).

## Stap 2 — Gratis Cloudflare Worker aanmaken
1. Maak een gratis account aan op [dash.cloudflare.com](https://dash.cloudflare.com) (geen creditcard nodig).
2. Ga links naar **Workers & Pages** → **Create** → **Create Worker**.
3. Geef de Worker een naam, bijv. `ak-oudf-examentrainer-ai`, en klik op **Deploy**.
4. Klik op **Edit code**, vervang alle voorbeeldcode door de volledige inhoud van [`worker.js`](./worker.js) en klik rechtsboven op **Deploy**.

## Stap 3 — Sleutel en optionele klascode instellen
Ga in Cloudflare naar je Worker → **Settings** → **Variables and Secrets**:
1. Voeg een **Secret** toe:
   - Naam: `GEMINI_API_KEY`
   - Waarde: jouw API-sleutel uit Stap 1
2. *(Aanbevolen voor schoolgebruik)* Voeg een **Secret** toe voor een klascode:
   - Naam: `CLASS_CODE`
   - Waarde: bijvoorbeeld `ak-vwo-2026` (je zet deze op het bord; alleen leerlingen met de code kunnen AI gebruiken).
3. *(Optioneel)* Pas variabelen aan als **Text**:
   - `ALLOWED_ORIGINS`: standaard `https://www.ak-oudf.nl,https://ak-oudf.nl` (voeg eventueel je `github.io`-adres toe als je dat gebruikt).
   - `GEMINI_MODEL`: standaard `gemini-2.5-flash`.
   - `ALLOW_LOCAL_DEV`: zet alleen op `true` als je de live Worker ook vanaf `file://` of `localhost` wilt testen.

## Stap 4 — Worker-URL invullen in `vwo-examentrainer/app.js`
1. Kopieer de publieke URL van jouw Worker (bijv. `https://ak-oudf-examentrainer-ai.jouwnaam.workers.dev`).
2. Open `vwo-examentrainer/app.js` en vul bovenaan `AI_CONFIG` in:
   ```js
   const AI_CONFIG = {
     endpoint: "https://ak-oudf-examentrainer-ai.jouwnaam.workers.dev",
     requireClassCode: false // zet op true als je CLASS_CODE hebt ingesteld
   };
   ```
3. Commit en push naar GitHub Pages.

## Testen (ook vóórdat de Worker live staat)
- Lokaal (via `file://` of `localhost`) of door `?ai=demo` achter de URL te zetten draait de trainer automatisch een **lokale voorbeeldmodus** (met label `DEMO`), zodat je precies kunt zien hoe de hulpvragen in Stap 2, de herinnering in Stap 3 en het AI-nakijkvoorstel in Stap 4 werken.
- Zolang `AI_CONFIG.endpoint` leeg is, blijven de AI-blokken op een live `https://`-website **netjes verborgen**, zodat leerlingen geen onafgewerkte knoppen zien.

## Kosten & Privacy
- **Cloudflare Workers gratis tier:** tot 100.000 verzoeken per dag (€0).
- **Gemini API gratis tier:** €0 (geen creditcard nodig) met een dag-/minuutlimiet. Is de limiet bereikt, dan geeft de app netjes een melding en werken de lokale formuleercheck en zelf nakijken gewoon door.
- **Privacy:** de app stuurt **geen** namen, e-mailadressen, klassen of voortgang naar de Worker — uitsluitend de examenvraag, het correctievoorschrift en het anonieme antwoord van de leerling. (Op de gratis Gemini-laag mag Google ingestuurde teksten gebruiken voor modelverbetering; op de betaalde laag niet.)
