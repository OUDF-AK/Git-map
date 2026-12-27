/**
 * ============================================================================
 * HAVO Aardrijkskunde Eindexamentrainer — Databestand (data/examens.js)
 * ============================================================================
 *
 * FASE 2 (huidige staat):
 * Bevat alle officiële vragen van vier Centraal Examens Aardrijkskunde HAVO:
 * - 2026 Tijdvak 1 (HA-0131-a-26-1): 33 vragen, 67 punten (7 opgaven, 18 bronnen,
 *   13 kaartenkatern-pagina's in ./bronnen/2026-tv1/).
 * - 2026 Tijdvak 2 (HA-0131-a-26-2): 32 vragen, 66 punten (8 opgaven, 23 bronnen,
 *   12 kaartenkatern-pagina's in ./bronnen/2026-tv2/, incl. CvTE-aanvulling
 *   HA-0131-a-26-2-c-A1 bij vraag 14).
 * - 2025 Tijdvak 1 (HA-0131-a-25-1): 35 vragen, 67 punten (7 opgaven, 19 bronnen,
 *   12 kaartenkatern-pagina's in ./bronnen/2025-tv1/, incl. CvTE-aanvullingen
 *   HA-0131-a-25-1-c-A1 bij vragen 15 & 31 en HA-0131-a-25-1-c-A2 bij vraag 26).
 * - 2025 Tijdvak 2 (HA-0131-a-25-2): 32 vragen, 65 punten (8 opgaven, 23 bronnen,
 *   14 kaartenkatern-pagina's in ./bronnen/2025-tv2/).
 * Totaal: 132 officiële vragen, 265 punten.
 *
 * Markup in `modelantwoord`:
 * - [[vakbegrip]]    -> wordt visueel uitgelicht als vakbegrip (groen/teal)
 * - {{signaalwoord}} -> wordt visueel uitgelicht als structuur-/signaalwoord (amber)
 */
(function () {
  "use strict";

  const BRONNEN_2026_TV1 = {
    bron1: {
      titel: "Bron 1 · Nutella",
      afbeelding: "./bronnen/2026-tv1/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 3) — tekst over het ontstaan van Nutella, multinational Ferrero en herkomst van ingrediënten, met foto 'Een Nutella-café in Canada'.",
      tekstLabel: "Lees brontekst (Bron 1)",
      tekst:
        "Nutella is een zoet broodbeleg op basis van hazelnoten en cacaopoeder. De chocolatier Pietro Ferrero bedacht het mengsel vlak na de Tweede Wereldoorlog als alternatief voor chocolade als broodbeleg. Cacao was op dat moment zeer schaars en dus werden hazelnoten gebruikt. Die groeiden op grote schaal in het deel van Italië waar Pietro Ferrero woonde.\n" +
        "Inmiddels is Ferrero een multinational met het hoofdkantoor in het noorden van Italië en wordt het broodbeleg Nutella wereldwijd verkocht in supermarkten, restaurants en Nutella-winkels.\n" +
        "Nutella bestaat vooral uit suiker, plantaardige olie en hazelnoten. Daarnaast bevat het cacao- en melkpoeder. De suiker en melk worden uit de omgeving van de fabrieken gehaald. De plantaardige olie is vooral palmolie uit Thailand en Maleisië."
    },
    bron2: {
      titel: "Bron 2 · Vier kaarten over de productieketen van Nutella (2022)",
      afbeeldingen: [
        "./bronnen/2026-tv1/bron-p04.jpg",
        "./bronnen/2026-tv1/bron-p05.jpg"
      ],
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 4–5) — vier thematische wereldkaarten (a, b, c, d) over productie, fabrieken en afzetgebied van Nutella.",
      tekstLabel: "Lees legenda's (Bron 2)",
      tekst:
        "Kaart a (p. 4) — in 1.000.000 kilo: minder dan 8 | 8–25 | 25–60 | 60–100 | 100 en meer | geen gegevens (hoogst in Turkije en Italië).\n" +
        "Kaart b (p. 4) — aanwezig / niet aanwezig (aanwezig in Europa, Noord-Amerika, grote delen Zuid-Amerika, Rusland, Australië; niet in China en grootste deel Sub-Sahara Afrika).\n" +
        "Kaart c (p. 5) — in 1.000.000 kilo: minder dan 25 | 25–50 | 50–100 | 100–200 | 200–500 | 500 en meer | geen gegevens (hoogst rond de evenaar: Ivoorkust, Ghana, Indonesië).\n" +
        "Kaart d (p. 5) — aanwezig / niet aanwezig (beperkt aantal landen: Canada, Mexico, Brazilië, Frankrijk, Duitsland, Italië, Polen, Rusland, Turkije, Australië)."
    },
    bron3: {
      titel: "Bron 3 · De Passport Power Index",
      afbeelding: "./bronnen/2026-tv1/bron-p06.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 6) — tekst met voorbeelden (Nederland, China, Egypte) en choropletenkaart 'Passport Power Index per land (2024)'.",
      tekstLabel: "Lees brontekst (Bron 3)",
      tekst:
        "Mensen met een Nederlands paspoort mogen naar 192 landen reizen. Nederland staat daarmee op de 4e positie van de Passport Power Index. Een Chinees paspoort geeft toegang tot 85 landen en staat op de 60e positie. Een Egyptisch paspoort geeft maar toegang tot 55 landen en staat op de 87e positie.\n" +
        "Er kunnen meerdere landen op dezelfde positie op de Passport Power Index staan. Dat gebeurt als het paspoort van die landen toegang geeft tot hetzelfde aantal landen."
    },
    bron4: {
      titel: "Bron 4 · De Passport Power van de Verenigde Arabische Emiraten",
      afbeelding: "./bronnen/2026-tv1/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 7, boven) — tekst en lijngrafiek met de positie van de Verenigde Arabische Emiraten op de ranglijst (2011–2025).",
      tekstLabel: "Lees brontekst (Bron 4)",
      tekst:
        "In 2011 gaf het paspoort van de Verenigde Arabische Emiraten toegang tot 69 landen. Tegenwoordig is dat 184 landen. Het paspoort van de Verenigde Arabische Emiraten is daarmee gestegen van de 65e positie op de ranglijst in 2011 naar de 8e positie in 2025."
    },
    bron5: {
      titel: "Bron 5 · Positie op de Passport Power Index van vier landen (2006 - 2025)",
      afbeelding: "./bronnen/2026-tv1/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 7, onder) — lijngrafiek met vier lijnen (a, b, c, d) van 2006 t/m 2025 (y-as: positie 1 bovenaan tot 120 onderaan)."
    },
    bron6: {
      titel: "Bron 6 · Het Bromo-Tengger Semeru National Park",
      afbeelding: "./bronnen/2026-tv1/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 8) — tekst en foto 'Nieuwe vulkanen in de Tenggercaldera met op de achtergrond de Semeru'.",
      tekstLabel: "Lees brontekst (Bron 6)",
      tekst:
        "Miljoenen jaren geleden ontstond bij een uitbarsting van de Tenggervulkaan een enorme caldera. In deze caldera zijn nieuwe vulkanen ontstaan, zoals de vaak actieve Bromo. Rondom deze nieuwe vulkanen ligt een vlakte met een dikke laag sedimenten.\n" +
        "Ongeveer twintig kilometer van de caldera ligt de hoogste en actiefste vulkaan van Java: de Semeru. Bij een grote uitbarsting van de Semeru in 2022 ontstonden grote hoeveelheden as en lavastromen.\n" +
        "Op de hellingen van de Semeru groeit tropisch regenwoud, dat vanaf 2.400 meter hoogte overgaat in naaldbos. Op de top is er geen vegetatie.\n" +
        "De vulkanen maken deel uit van het Bromo-Tengger-Semeru National Park."
    },
    bron7: {
      titel: "Bron 7 · Satellietbeeld van het Bromo-Tengger-Semeru National Park & Java",
      afbeelding: "./bronnen/2026-tv1/bron-p09.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 9) — satellietbeeld met Tenggercaldera, Bromo, vlakte met sedimenten en Semeru, en hoogtekaart van Java en Bali (Bromo 2.581 m, Semeru 3.676 m)."
    },
    bron8: {
      titel: "Bron 8 · Water bunds in het zuiden van Kenia",
      afbeelding: "./bronnen/2026-tv1/bron-p10.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 10) — tekst over Justdiggit en het Kuku Group Ranch project met foto 'Het graven van water bunds'.",
      tekstLabel: "Lees brontekst (Bron 8)",
      tekst:
        "Justdiggit is een Nederlandse organisatie die de gevolgen van klimaatverandering wil tegengaan. De organisatie zet projecten op in onder andere de Afrikaanse landen Ethiopië, Kenia, Oeganda en Tanzania.\n" +
        "Het doel is om gedegradeerde landschappen te vergroenen. De projecten worden op lokale schaal opgezet, waarbij de organisatie samenwerkt met lokale gemeenschappen.\n" +
        "In het zuiden van Kenia heeft de organisatie het Kuku Group Ranch project gestart. Samen met de lokale Masai-gemeenschap zijn meer dan 360 duizend ‘water bunds’ gegraven. Water bunds zijn halvemaanvormige gaten die - vaak op hellingen - worden gegraven om de harde toplaag van de bodem open te breken."
    },
    bron9: {
      titel: "Bron 9 · Foto’s van vier jaren na het graven van water bunds",
      afbeelding: "./bronnen/2026-tv1/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 11, boven) — luchtfotoreeks bij het Kuku Group Ranch project: juni 2018, juni 2019, juni 2020 en juni 2022."
    },
    bron10: {
      titel: "Bron 10 · Klimaatdiagram vlak bij het Kuku Group Ranch-project",
      afbeelding: "./bronnen/2026-tv1/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 11, onder) — klimaatdiagram met temperatuur het hele jaar rond 19–24 °C en twee neerslagpieken (april ~400 mm en november ~245 mm)."
    },
    bron11: {
      titel: "Bron 11 · Nationale parken in Brazilië",
      afbeelding: "./bronnen/2026-tv1/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 12) — tekst over het beheer en de exploitatie van de 73 nationale parken in Brazilië en kaart met Montanhas de Tumucumaque, Tijuca en cijfers 1, 2 en 3.",
      tekstLabel: "Lees brontekst (Bron 11)",
      tekst:
        "Een nationaal park is een beschermd gebied dat door de overheid wordt aangewezen vanwege de bijzondere natuur. In 1937 benoemde de Braziliaanse overheid het eerste nationale park. Inmiddels heeft Brazilië 73 nationale parken. Er mogen wel menselijke activiteiten plaatsvinden, maar de belangen van de natuur moeten voorop staan.\n" +
        "De nationale parken variëren in omvang. Het kleinste en meest bezochte park is Tijuca. In dit park in Rio de Janeiro staat het beroemde beeld ‘Christus de Verlosser’. In het noorden van Brazilië, op de grens met Frans-Guyana, ligt het grootste park: Montanhas de Tumucumaque.\n" +
        "De Braziliaanse overheid wil de nationale parken gebruiken om de inkomsten uit het toerisme te vergroten. Daarom kunnen particuliere bedrijven rechten kopen om in een park faciliteiten zoals bezoekerscentra en restaurants te bouwen en te exploiteren. Ook wordt de bereikbaarheid van de nationale parken verbeterd. De opbrengsten moeten ten goede komen aan het beheer van het park."
    },
    bron12: {
      titel: "Bron 12 · Foto’s genomen in drie nationale parken in Brazilië",
      afbeelding: "./bronnen/2026-tv1/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 13) — drie foto’s (foto a, foto b en foto c) van landschappen in drie verschillende Braziliaanse nationale parken."
    },
    bron13: {
      titel: "Bron 13 · Zuid-Amerika, temperatuur en neerslag",
      afbeelding: "./bronnen/2026-tv1/bron-p14.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 14) — twee klimaatkaarten (in januari en in juli) met neerslag in mm en isothermen."
    },
    bron14: {
      titel: "Bron 14 · Jaartal eerste aangewezen nationale park per deelstaat",
      afbeelding: "./bronnen/2026-tv1/bron-p15.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 15) — choropletenkaart van Brazilië per deelstaat met jaartallen (hoe donkerder, hoe recenter aangewezen; o.a. 1937 in Rio de Janeiro en Minas Gerais vs. 1979–2006 in het Amazonegebied)."
    },
    bron15: {
      titel: "Bron 15 · De Overijsselse Vecht",
      afbeelding: "./bronnen/2026-tv1/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 16) — tekst en kaart 'Stroomgebied van de Vecht' in Nederland en Duitsland.",
      tekstLabel: "Lees brontekst (Bron 15)",
      tekst:
        "De Overijsselse Vecht, ook wel de Vecht genoemd, ontspringt in Duitsland op een hoogte van 106 meter. Na 167 kilometer mondt de rivier bij Zwolle uit in het Zwarte Water. Het stroomgebied van de Vecht is 3.780 km² groot. In de zomer kan het debiet slechts enkele m³/s zijn, terwijl in de wintermaanden een waterafvoer van 100 tot 200 m³/s mogelijk is."
    },
    bron16: {
      titel: "Bron 16 · Beheergebied Waterschap Drents-Overijsselse Delta",
      afbeelding: "./bronnen/2026-tv1/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 17) — kaart van het beheergebied van Waterschap Drents-Overijsselse Delta met gemeente- en provinciegrenzen."
    },
    bron17: {
      titel: "Bron 17 · Stedelijkheid",
      afbeelding: "./bronnen/2026-tv1/bron-p18.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 18) — kaart 'Gemiddelde omgevingsadressendichtheid per gemeente (2021)' in 5 stedelijkheidsklassen (zeer sterk stedelijk t/m niet stedelijk)."
    },
    bron18: {
      titel: "Bron 18 · Leefbaarheid",
      afbeelding: "./bronnen/2026-tv1/bron-p19.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 19) — tekst over de vijf leefbaarheidsfactoren en kaart 'Leefbaarheid, afwijking t.o.v. gemiddelde in NL, gemeenten, 2022' met Velsen, Schiedam en Tiel.",
      tekstLabel: "Lees brontekst (Bron 18)",
      tekst:
        "De kaart hieronder gaat over leefbaarheid en wordt opgesteld door het ministerie van Binnenlandse Zaken en Koninkrijksrelaties. Op de kaart is per gemeente de afwijking ten opzichte van het gemiddelde van Nederland te zien. De leefbaarheid hangt af van onderstaande factoren:\n" +
        "• de kwaliteit van de woningvoorraad;\n" +
        "• de beleving van de fysieke omgeving;\n" +
        "• het voorzieningenniveau;\n" +
        "• de sociale cohesie;\n" +
        "• de mate van overlast en onveiligheid."
    }
  };

  function bron(key) {
    return BRONNEN_2026_TV1[key];
  }

  function kaartenkatern(toelichting) {
    return {
      titel: "Kaartenkatern 2026 TV1",
      kaartenkaternKey: "2026|Tijdvak 1",
      omschrijving: "Kaartenkatern 2026 TV1 — " + toelichting
    };
  }

  const BRONNEN_2026_TV2 = {
    bron1: {
      titel: "Bron 1 · Chili en Filipijnen, oud-koloniën van Spanje",
      afbeelding: "./bronnen/2026-tv2/bron-p02.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 2) — historische tekst en wereldkaart 'Maximale uitbreiding van het Spaanse koloniale rijk (17e eeuw)'.",
      tekstLabel: "Lees brontekst (Bron 1)",
      tekst:
        "De kolonisatie van Chili door Spanje begon in 1540. In 1810 verklaarde Chili zich onafhankelijk en brak de onafhankelijkheidsoorlog uit. Spanje wist het land te heroveren, maar in 1817 werd Chili definitief onafhankelijk van Spanje.\n" +
        "Filipijnen werd in 1543 gekoloniseerd door de Spanjaarden. De eilandengroep kreeg een andere naam en werd vernoemd naar de toenmalige Spaanse kroonprins: Filips II. Ruim 300 jaar was het land een Spaanse kolonie. Vanaf 1898 kwam Filipijnen in Amerikaanse handen. In 1946 werd Filipijnen onafhankelijk."
    },
    bron2: {
      titel: "Bron 2 · Gegevens van Chili, Filipijnen en Spanje, 2024",
      afbeelding: "./bronnen/2026-tv2/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 3, boven) — tabel met inwoners, bbp per inwoner, beroepsbevolking, verstedelijkingsgraad, landstaal, religie en analfabetisme.",
      tekstLabel: "Lees tabelgegevens (Bron 2)",
      tekst:
        "Chili: 19.764.800 inw. | bbp/inw. $ 17.067 | landbouw 6,3% / industrie 22,8% / diensten 70,9% | verstedelijking 88% | taal: Spaans | christelijk 88,1% | analfabetisme 3%.\n" +
        "Filipijnen: 115.844.000 inw. | bbp/inw. $ 3.804 | landbouw 23,7% / industrie 18,9% / diensten 57,4% | verstedelijking 48,3% | taal: Filipijns, Engels | christelijk 90,6%, moslim 5,5% | analfabetisme 3,7%.\n" +
        "Spanje: 48.347.900 inw. | bbp/inw. $ 33.509 | landbouw 3,8% / industrie 20,1% / diensten 76,1% | verstedelijking 81,6% | taal: Spaans | christelijk 86,7%, moslim 2,8% | analfabetisme 1,4%."
    },
    bron3: {
      titel: "Bron 3 · Bevolkingsdiagrammen van Chili, Filipijnen en Spanje, 2024",
      afbeelding: "./bronnen/2026-tv2/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 3, onder) — drie bevolkingsdiagrammen naast elkaar (Chili: urn/klokvorm; Filipijnen: brede piramide; Spanje: uitgesproken urnvorm)."
    },
    bron4: {
      titel: "Bron 4 · De geschiedenis van steenkoolgebruik",
      afbeelding: "./bronnen/2026-tv2/bron-p04.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 4, boven) — tekst over het ontstaan van steenkool en de ontwikkeling van het wereldwijde steenkoolgebruik van 1750 tot nu.",
      tekstLabel: "Lees brontekst (Bron 4)",
      tekst:
        "Steenkool is een gesteente dat honderden miljoenen jaren geleden is ontstaan. Delen van de aarde waren in die periode bedekt met uitgestrekte tropische moerassen, waarin dikke veenlagen ontstonden. Afzettingen van zand en klei bedekten het veen, waardoor de veenlagen werden omgezet in steenkool.\n" +
        "Steenkool wordt al sinds de oudheid gebruikt als fossiele brandstof. Maar vanaf 1750 namen de winning en het gebruik van steenkool toe. Met steenkool werden stoommachines en staalfabrieken aangedreven.\n" +
        "Vanaf 1880 begon het gebruik van steenkool te veranderen. Stoommachines werden geleidelijk vervangen door verbrandingsmotoren die draaiden op aardolieproducten. Tegelijkertijd werd steeds meer steenkool verstookt voor de opwekking van elektriciteit. Sindsdien is de mondiale productie van steenkool alleen maar toegenomen.\n" +
        "Tegenwoordig wordt ongeveer 70% van alle gewonnen steenkool in de wereld gebruikt voor de elektriciteitsproductie. Er zijn wel grote verschillen tussen landen. In 2024 werd in de Verenigde Staten 17% van alle elektriciteit opgewekt met steenkool, in China was dat 60% en in India 68%."
    },
    bron5: {
      titel: "Bron 5 · Top 10 steenkool-producerende landen (in miljoen ton)",
      afbeelding: "./bronnen/2026-tv2/bron-p04.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 4, onder) — ranglijst van de 10 grootste steenkoolproducenten in 2022 en 2024.",
      tekstLabel: "Lees tabel (Bron 5)",
      tekst:
        "1. China: 4.559 (2022) / 4.710 (2024) | 2. India: 911 / 1.011 | 3. Indonesië: 687 / 775 | 4. VS: 539 / 526 | 5. Australië: 440 / 456 | 6. Rusland: 439 / 433 | 7. Zuid-Afrika: 230 / 229 | 8. Kazachstan: 118 / 116 | 9. Duitsland: 131 / 102 | 10. Polen: 108 / 89."
    },
    bron6: {
      titel: "Bron 6 · Belangrijkste handelsstromen van steenkool in miljoen ton (2022)",
      afbeelding: "./bronnen/2026-tv2/bron-p05.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 5) — wereldkaart met exporteurs (o.a. Indonesië 465, Australië 344, Rusland 223, VS 77, Zuid-Afrika 67, Colombia 54) en stromen naar Azië, Europa en elders."
    },
    bron7: {
      titel: "Bron 7 · Vulkanisme op Heard Island",
      afbeelding: "./bronnen/2026-tv2/bron-p06.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 6) — tekst over Mawson Peak (2.745 m) en reliëfkaart van de Zuidelijke Indische Oceaan met Kerguelenrug en Zuidoost-Indische rug.",
      tekstLabel: "Lees brontekst (Bron 7)",
      tekst:
        "Op ongeveer 1.700 kilometer ten noorden van Antarctica ligt het onbewoonde Heard Island. Het eiland maakt deel uit van de Kerguelenrug. Op Heard Island ligt een 2.745 meter hoge vulkaan: Mawson Peak. Sinds 2012 is Mawson Peak regelmatig actief.\n" +
        "Op 5 januari 2022 strekte een lavastroom zich enkele kilometers uit langs de zuidwestflank van de berg. De uitbarsting bestond uit relatief langzaam bewegende lavastromen met weinig of geen explosies."
    },
    bron8: {
      titel: "Bron 8 · Heard Island met de vulkaan Mawson Peak op de achtergrond",
      afbeelding: "./bronnen/2026-tv2/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 7) — foto met koningspinguïns op de voorgrond en de brede, met sneeuw en gletsjers bedekte vulkaan Mawson Peak op de achtergrond."
    },
    bron9: {
      titel: "Bron 9 · De Namib-woestijn",
      afbeelding: "./bronnen/2026-tv2/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 8) — tekst over de Namib-woestijn en landschappenkaart 'Landschappen in het zuiden van Afrika' (met Walvisbaai, Lüderitz, Kaapstad, Oranjerivier, Johannesburg, Harare).",
      tekstLabel: "Lees brontekst (Bron 9)",
      tekst:
        "De Namib-woestijn is een smalle kustwoestijn aan de Atlantische kust in het zuiden van Afrika. De woestijn strekt zich uit over een lengte van 1.900 kilometer. De Namib-woestijn is de oudste woestijn in de wereld. In het gebied heerst al 50 tot 80 miljoen jaar een droog klimaat.\n" +
        "Tussen de plaatsen Walvisbaai en Lüderitz ligt de Namibische Zandzee, een zandwoestijn met imposante duinen."
    },
    bron10: {
      titel: "Bron 10 · Vier klimaatdiagrammen",
      afbeelding: "./bronnen/2026-tv2/bron-p09.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 9) — klimaatdiagrammen a, b, c en d (alle vier op het zuidelijk halfrond; te koppelen aan Harare, Johannesburg, Kaapstad en Walvisbaai)."
    },
    bron11: {
      titel: "Bron 11 · De Namibische Zandzee",
      afbeelding: "./bronnen/2026-tv2/bron-p10.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 10) — tekst over 'Big Daddy' en Sossusvlei met twee foto's van de zandduinen en de uitgedroogde witte kleivlakte met dode bomen.",
      tekstLabel: "Lees brontekst (Bron 11)",
      tekst:
        "In de Namib-woestijn ligt tussen de steden Walvisbaai en Lüderitz (zie bron 9) een zandwoestijn die de Namibische Zandzee wordt genoemd. In deze woestijn komen bijzondere zandduinen voor. Een voorbeeld is het 325 meter hoge zandduin ‘Big Daddy’ dat op de foto te zien is. Aan de voet van dit zandduin ligt een vallei: de Sossusvlei."
    },
    bron12: {
      titel: "Bron 12 · Het centrum van Federal District Brasília",
      afbeelding: "./bronnen/2026-tv2/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 11) — stadskaart van Brasília met woonwijken (hoge klasse, middenklasse, lage klasse, favela), regeringswijken en het Paranoástuwmeer."
    },
    bron13: {
      titel: "Bron 13 · Thematische kaarten van Brazilië",
      afbeelding: "./bronnen/2026-tv2/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 12) — twee deelstatenkaarten van Brazilië: Bruto regionaal product per inwoner (2013) en Sociale ongelijkheid / Gini-coëfficiënt (2003)."
    },
    bron14: {
      titel: "Bron 14 · Sol Nascente, een favela in Brasília",
      afbeelding: "./bronnen/2026-tv2/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 13) — tekst over de IBGE-volkstelling van 2022, luchtfoto van Sol Nascente en liggingskaart in het Federaal District Brasília.",
      tekstLabel: "Lees brontekst (Bron 14)",
      tekst:
        "Het Braziliaanse instituut voor geografie en statistiek (IBGE) heeft na de volkstelling van 2022 geconcludeerd dat de wijk Sol Nascente, gelegen in het oosten van Brasília, een van de grootste favela’s van het land is. In Sol Nascente werden zo’n 32.000 huishoudens geregistreerd."
    },
    bron15: {
      titel: "Bron 15 · Mangroven",
      afbeelding: "./bronnen/2026-tv2/bron-p14.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 14) — tekst over mangroven aan tropische en subtropische kustgebieden en twee foto's van mangroven met bovengrondse wortelstelsels.",
      tekstLabel: "Lees brontekst (Bron 15)",
      tekst:
        "Mangroven zijn boom- of struiksoorten die met hun wortelstelsel boven de grond of het water uitsteken. Deze soorten hebben zich aangepast aan leven in (half)zout water en komen voor in tropische en subtropische kustgebieden en rivierdelta’s met getijdenwerking. Ze zijn bestand tegen sterk wisselende waterstanden. Mangroven heb je in allerlei maten: van kleine struikjes tot bomen van zestig meter hoog. Ongeveer 10% van alle mangroven in de wereld ligt in Brazilië. Het grootste deel van de mangroven in Brazilië groeit aan de noordkust, ten westen van de stad Fortaleza."
    },
    bron16: {
      titel: "Bron 16 · Mangroven aan de Braziliaanse kust",
      afbeelding: "./bronnen/2026-tv2/bron-p15.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 15, boven) — overzichtskaart van Noord- en Noordoost-Brazilië met vier uitvergrote kaartfragmenten (1, 2, 3 en 4)."
    },
    bron17: {
      titel: "Bron 17 · Vier dwarsdoorsnedes van mangroven aan de Braziliaanse kust",
      afbeelding: "./bronnen/2026-tv2/bron-p15.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 15, onder) — vier schematische dwarsdoorsnedes (A, B, C en D) bij de kaartfragmenten uit bron 16."
    },
    bron18: {
      titel: "Bron 18 · Het Geuldal",
      afbeelding: "./bronnen/2026-tv2/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 16) — tekst over wateroverlast en droogte in het Geuldal, foto van de meanderende Geul en kaart 'Stroomgebied van de Geul in Nederland'.",
      tekstLabel: "Lees brontekst (Bron 18)",
      tekst:
        "In het zuiden van Limburg ligt het Geuldal. De Geul heeft zich hier ingesneden in het lössplateau. Het gebied wordt gekenmerkt door grote hoogteverschillen.\n" +
        "In het Geuldal leidt een snelle afvoer van water naar de Geul regelmatig tot wateroverlast. Behalve overstromingen komen er ook perioden met droogte voor in het stroomgebied van de Geul. Om de wateroverlast tegen te gaan, zijn er verschillende plannen om het water in het stroomgebied van de Geul beter vast te houden."
    },
    bron19: {
      titel: "Bron 19 · Schematische situatie Geuldal",
      afbeelding: "./bronnen/2026-tv2/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 17, boven) — 3D-dwarsdoorsnede van het Geuldal met plateaus, hellingen, graften/heggen, landbouwpercelen en de meanderende Geul."
    },
    bron20: {
      titel: "Bron 20 · Zes maatregelen om de waterafvoer in het Geuldal te vertragen",
      afbeelding: "./bronnen/2026-tv2/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 17, onder) — schematische helling met zes maatregelen, waarvan a (bomen), b (terrassen/graften) en c (meanders) zijn gelabeld."
    },
    bron21: {
      titel: "Bron 21 · Winkelstad Alkmaar",
      afbeelding: "./bronnen/2026-tv2/bron-p18.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 18) — tekst over binnenstad ('Laat') en woonboulevard Overstad, plus gedetailleerde kaart 'Soorten winkels in Alkmaar'.",
      tekstLabel: "Lees brontekst (Bron 21)",
      tekst:
        "Alkmaar heeft twee grote winkelgebieden: de binnenstad met zowel winkels van grote winkelketens als kleine winkeltjes en Overstad. Overstad is een woonboulevard met woonwinkels en doe-het-zelfzaken. Overstad ligt in de Oosterwezenpolder. In de eerste helft van de twintigste eeuw waren hier fabrieken gevestigd. In de jaren 80 veranderde de industriële bebouwing in een winkelgebied.\n" +
        "Een van de belangrijkste winkelstraten in de binnenstad heet ‘Laat’. In deze straat stonden de laatste jaren veel panden leeg. In 2023 werd de straat opnieuw ingericht. Bestrating maakte plaats voor groen en waterpartijen. De drukke fietsstraat werd wandelgebied."
    },
    bron22: {
      titel: "Bron 22 · Winkelstraat ‘Laat’",
      afbeelding: "./bronnen/2026-tv2/bron-p19.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 19) — twee straatfoto's van winkelstraat 'Laat' in Alkmaar: voor en na de herinrichting met groen en wandelgebied."
    },
    bron23: {
      titel: "Bron 23 · Regionale positie van Alkmaar",
      afbeelding: "./bronnen/2026-tv2/bron-p20.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 20) — overzichtskaart van Noord-Holland met wegennet, winkelgebieden (rode cirkels) en concentraties grote winkels (blauwe ruiten)."
    }
  };

  function bron2026tv2(key) {
    return BRONNEN_2026_TV2[key];
  }

  function kaartenkatern2026tv2(toelichting) {
    return {
      titel: "Kaartenkatern 2026 TV2",
      kaartenkaternKey: "2026|Tijdvak 2",
      omschrijving: "Kaartenkatern 2026 TV2 — " + toelichting
    };
  }

  const BRONNEN_2025_TV1 = {
    bron1: {
      titel: "Bron 1 · Migratiestromen binnen en tussen macroregio's",
      afbeelding: "./bronnen/2025-tv1/bron-p02.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 2) — korte inleiding, wereldkaart 'De wereld in acht macroregio's' (1 t/m 8) en stroomdiagram 'Migratiestromen binnen en tussen de acht macroregio's (2020)' met letters A, B en C.",
      tekstLabel: "Lees brontekst (Bron 1)",
      tekst:
        "Macroregio’s zijn groepen landen die bij elkaar liggen en gemeenschappelijke kenmerken hebben. Sommige macroregio’s hebben een positief migratiesaldo, andere hebben een negatief migratiesaldo."
    },
    bron2: {
      titel: "Bron 2 · Mondiale druiventeelt",
      afbeelding: "./bronnen/2025-tv1/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 3) — tekst over drie consumptiedoeleinden en wereldkaart 'Landen met een grote druiventeelt' met cirkeldiagrammen (consumptiedruiven, rozijnen/krenten, wijndruiven).",
      tekstLabel: "Lees brontekst (Bron 2)",
      tekst:
        "Druiven worden geteeld voor drie consumptiedoeleinden. Consumptiedruiven zijn de standaard (vaak pitloze) druiven zoals die in supermarkten verkocht worden. Daarnaast zijn er druivensoorten die worden gedroogd tot rozijnen of krenten. De laatste groep zijn de wijndruiven. Van deze druiven worden wijnen of sappen gemaakt."
    },
    bron3: {
      titel: "Bron 3 · Gebieden waar wijndruiven worden geteeld (wijngebieden)",
      afbeelding: "./bronnen/2025-tv1/bron-p04.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 4) — wereldkaart met wijngebieden en de 10 °C en 20 °C jaarisothermen."
    },
    bron4: {
      titel: "Bron 4 · De regio Ningxia in China",
      afbeelding: "./bronnen/2025-tv1/bron-p05.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 5) — tekst, hoogtekaart met Helangebergte, Yinchuan, Shizuishan en de rivier Huang He, en foto van een wijngaard in de Ningxia-vallei.",
      tekstLabel: "Lees brontekst (Bron 4)",
      tekst:
        "In de Ningxia-vallei in China worden steeds meer wijndruiven geteeld. De wijnen die er gemaakt worden, zijn voor de nationale en internationale handel."
    },
    bron5: {
      titel: "Bron 5 · Chinese consumptie en productie",
      afbeelding: "./bronnen/2025-tv1/bron-p06.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 6) — tekst over de stijgende wijnconsumptie in China en investeringen van de Chinees-Vietnamese zakenman Peter Kwok in Franse wijngebieden.",
      tekstLabel: "Lees brontekst (Bron 5)",
      tekst:
        "De wijnconsumptie in China neemt al lange tijd toe. Na de Verenigde Staten, Frankrijk, Italië en Duitsland is China de grootste wijnconsument ter wereld. Veel van deze wijnen worden nu nog geïmporteerd, maar het aandeel wijnen uit eigen land neemt toe. Door de aankoop van buitenlandse kennis produceert China betere en betaalbare wijnen die steeds vaker ook geëxporteerd worden.\n" +
        "In China is wijn nu nog vooral een chique cadeau. Tot een paar decennia geleden was dat in de Verenigde Staten en Noord-Europa eigenlijk net zo. De Chinees-Vietnamese zakenman Peter Kwok is ervan overtuigd dat China uiteindelijk een echt wijnland zal worden, net zoals Australië en Zuid-Afrika dat geworden zijn. Daarom investeert Kwok nu in Franse wijngebieden."
    },
    bron6: {
      titel: "Bron 6 · Taupo Vulkanische Zone",
      afbeelding: "./bronnen/2025-tv1/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 7) — tekst over magma en grondwater in de TVZ, en overzichtskaart van het Noordereiland van Nieuw-Zeeland met Taupo, Ruapehu en White Island.",
      tekstLabel: "Lees brontekst (Bron 6)",
      tekst:
        "De Taupo Vulkanische Zone (TVZ) is een vulkanisch gebied op het Noordereiland van Nieuw-Zeeland. Het is vernoemd naar de grootste vulkaan in de zone, de Taupo. Het magma in de TVZ zit dicht onder het aardoppervlak en staat in contact met het grondwater.\n" +
        "De vulkaan op White Island, zo’n 50 kilometer uit de kust van het Noordereiland, is de actiefste vulkaan van de TVZ (zie bron 7)."
    },
    bron7: {
      titel: "Bron 7 · Het vulkaaneiland White Island",
      afbeelding: "./bronnen/2025-tv1/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 8) — tekst over zwavelwinning en de uitbarstingen van 1914 en 2019, met luchtfoto van White Island en foto van de verlaten zwavelmijn.",
      tekstLabel: "Lees brontekst (Bron 7)",
      tekst:
        "In de negentiende eeuw en aan het begin van de twintigste eeuw werd op White Island zwavel gewonnen. Bij een zware uitbarsting in 1914 veranderde het uiterlijk van de vulkaan sterk en sinds die uitbarsting komt er zwavel in zee terecht. In 1930 werd de zwavelwinning gestopt. Later werd het eiland een toeristische trekpleister, maar toen bij een uitbarsting in 2019 tweeëntwintig toeristen om het leven kwamen, werd het eiland voor toeristen gesloten."
    },
    bron8: {
      titel: "Bron 8 · Porto Central, een haven met Rotterdamse invloed in Brazilië",
      afbeelding: "./bronnen/2025-tv1/bron-p09.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 9) — tekst over de nieuwe zeehaven bij Vitória (500 km ten noorden van Rio de Janeiro) en wereldkaart 'World Port Network Havenbedrijf Rotterdam'.",
      tekstLabel: "Lees brontekst (Bron 8)",
      tekst:
        "In Vitória, zo’n 500 km ten noorden van Rio de Janeiro, wordt een nieuwe zeehaven gebouwd: Porto Central. Havenbedrijf Rotterdam is betrokken bij de bouw van deze haven."
    },
    bron9: {
      titel: "Bron 9 · Impressie van het toekomstige Porto Central",
      afbeelding: "./bronnen/2025-tv1/bron-p10.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 10) — vogelvluchtimpressie met opslag/overslag van ijzererts, agribulk (soja, maïs, kunstmest), ruwe olie, olieproducten, vloeibaar aardgas, containerterminal, stukgoed en Export Processing Zone."
    },
    bron10: {
      titel: "Bron 10 · Export van Brazilië in 2021",
      afbeelding: "./bronnen/2025-tv1/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 11, boven) — vlakdiagram exportwaarde Brazilië 2021 (totaal 290 miljard dollar): delfstoffen (30,8%), landbouwproducten (18,2%), voertuigen (9,7%), grondstoffen levensmiddelen (9,2%), diversen (8,9%), vlees/vis (6,9%), metaal (6,8%), chemisch (4,1%), hout/papierpulp (3,3%) en edelmetalen (2,9%)."
    },
    bron11: {
      titel: "Bron 11 · Toekomstscenario’s voor de handel van Brazilië met andere landen",
      afbeelding: "./bronnen/2025-tv1/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 11, onder) — assenstelsel met scenario 1 t/m 4 (omvang van de export stijgt/daalt vs. samenstelling van het exportpakket blijft gelijk/verandert)."
    },
    bron12: {
      titel: "Bron 12 · Satellietbeeld van Ilha de Marajó",
      afbeelding: "./bronnen/2025-tv1/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 12) — satellietbeeld van het mondingsgebied van de Amazone en Tocantins met Macapá, Belém en locaties 1, 2 en 3.",
      tekstLabel: "Lees brontekst (Bron 12)",
      tekst:
        "Ilha de Marajó is een eiland in het mondingsgebied van de Amazone en de Tocantins. Het eiland is ongeveer even groot als Nederland."
    },
    bron13: {
      titel: "Bron 13 · Drie foto’s gemaakt op de locaties aangegeven in bron 12",
      afbeelding: "./bronnen/2025-tv1/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 13) — drie landschapsfoto's: foto a, foto b en foto c."
    },
    bron14: {
      titel: "Bron 14 · De Pororoca",
      afbeelding: "./bronnen/2025-tv1/bron-p14.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 14) — tekst over de vloedgolf Pororoca in de Amazone en Tocantins en foto 'Surfers op de Pororoca'.",
      tekstLabel: "Lees brontekst (Bron 14)",
      tekst:
        "De vloedstroom vanuit de Atlantische Oceaan reikt tot ver in de Amazone en de Tocantins. Rondom volle maan verandert deze vloedstroom in de Amazone en de Tocantins in een vloedgolf: de Pororoca. Deze vloedgolf is zo krachtig dat tot vier meter hoge golven ontstaan waarop gesurft kan worden. Pororoca betekent letterlijk ‘Grote Brul’, omdat de golven al ver van tevoren hoorbaar zijn. De Pororoca kan honderden kilometers ver landinwaarts reiken."
    },
    bron15: {
      titel: "Bron 15 · ‘Draaiknoppen’ droogtebestrijding",
      afbeelding: "./bronnen/2025-tv1/bron-p15.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 15) — schematische tekening met 4 draaiknoppen (minder verdampen, meer infiltreren, minder onttrekken, minder afvoeren) en lijst van vijf wettelijke taken a t/m e.",
      tekstLabel: "Lees brontekst & taken (Bron 15)",
      tekst:
        "Droogte is een toenemend probleem in Nederland. Voor de waterschappen en Rijkswaterstaat zijn er vier zogenaamde draaiknoppen waarmee de gevolgen van droogte bestreden kunnen worden: minder verdampen, meer infiltreren, minder onttrekken, minder afvoeren.\n\n" +
        "Behalve het bestrijden van de droogte hebben de waterschappen en Rijkswaterstaat ook nog andere (wettelijke) taken. Vijf voorbeelden van deze taken zijn:\n" +
        "a Afvalwater zuiveren.\n" +
        "b De veiligheidsnorm van de Afsluitdijk vaststellen.\n" +
        "c De kwaliteit van het zwemwater controleren.\n" +
        "d De stormvloedkeringen onderhouden.\n" +
        "e De waterstand in sloten regelen met gemalen en sluizen."
    },
    bron16: {
      titel: "Bron 16 · Klimaatadaptieve maatregelen bij de inrichting van een gebied",
      afbeelding: "./bronnen/2025-tv1/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 16, boven) — 3D-dwarsdoorsnede met buffergebieden, regenpijpen loskoppelen van het riool, stuwen, landbouw aangepast aan hogere grondwaterstanden, meandering, ruimte voor de beek, beschaduwing en bodemverbetering."
    },
    bron17: {
      titel: "Bron 17 · Waterschappen in Nederland (2024)",
      afbeelding: "./bronnen/2025-tv1/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 16, onder) — overzichtskaart met de 21 waterschappen in Nederland (o.a. 2 Fryslân, 13 Schieland en Krimpenerwaard, 19 Aa en Maas, 21 Zuiderzeeland)."
    },
    bron18: {
      titel: "Bron 18 · Den Helder",
      afbeelding: "./bronnen/2025-tv1/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 17) — tekst over de geschiedenis, Koninklijke Marine en wederopbouwwijk Nieuw Den Helder, plus luchtfoto met Noordzee, Marsdiep, IJsselmeer, Fort Erfprins, Fort Dirkz Admiraal, Huisduinen, Jeruzalem, Golfstroombuurt en Marinehaven.",
      tekstLabel: "Lees brontekst (Bron 18)",
      tekst:
        "Den Helder is een stad met 41.000 inwoners in het noorden van Noord-Holland. Door de strategische ligging kreeg Den Helder al vroeg een militaire bestemming. Zo werd aan het einde van de achttiende eeuw een verdedigingslinie met forten gebouwd, waarvan de restanten in 2007 tot beschermd stadsgezicht werden verklaard.\n" +
        "Na de Tweede Wereldoorlog moest Den Helder grotendeels herbouwd worden. Tussen 1945 en 1970 werd ‘Nieuw Den Helder’ gebouwd, een typische wederopbouwwijk met daarin de buurten Jeruzalem en Golfstroombuurt. In 1947 werd de stad het hoofdkwartier van de Koninklijke Marine en werd aan de oostkant van de stad een haven aangelegd. Nog altijd is de Koninklijke Marine de grootste werkgever in de stad.\n" +
        "In de jaren 80 en 90 verslechterde de leefbaarheid in Nieuw Den Helder. Veel woningen in de Golfstroombuurt werden gesloopt om plaats te maken voor koopwoningen in een parkachtige omgeving."
    },
    bron19: {
      titel: "Bron 19 · Golfstroombuurt, Huisduinen en Jeruzalem",
      afbeelding: "./bronnen/2025-tv1/bron-p18.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 18) — tabel met bouwperioden, % hoge inkomens (2017), % sociale huur (2018) en leeftijd (2019), en luchtfoto van een deel van de gemeente Den Helder met Huisduinen, Jeruzalem, Golfstroombuurt en Texel.",
      tekstLabel: "Lees tabelcijfers (Bron 19)",
      tekst:
        "Golfstroombuurt: 1945-1959: 56,1%, na 2001: 40,0% | hoge inkomens: 9% | sociale huur: 57% | 65+: 30,6%, 20-64: 51,9%, 0-19: 17,5%.\n" +
        "Huisduinen: 1931-1944: 27,6%, na 2001: 11,9% | hoge inkomens: 33% | sociale huur: 7% | 65+: 29,9%, 20-64: 50,6%, 0-19: 19,5%.\n" +
        "Jeruzalem: 1945-1959: 88,2%, 1991-2000: 8,9% | hoge inkomens: 6% | sociale huur: 67% | 65+: 19,5%, 20-64: 56,3%, 0-19: 24,2%."
    }
  };

  function bron2025tv1(key) {
    return BRONNEN_2025_TV1[key];
  }

  function kaartenkatern2025tv1(toelichting) {
    return {
      titel: "Kaartenkatern 2025 TV1",
      kaartenkaternKey: "2025|Tijdvak 1",
      omschrijving: "Kaartenkatern 2025 TV1 — " + toelichting
    };
  }

  const BRONNEN_2025_TV2 = {
    bron1: { titel: "Bron 1 · De demografische krimp van China", afbeelding: "./bronnen/2025-tv2/bron-p02.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 2) — toelichting over bevolkingskrimp en grafiek geboorte- en sterftecijfers in China (1950–2100)." },
    bron2: { titel: "Bron 2 · Vier bevolkingsdiagrammen van China", afbeelding: "./bronnen/2025-tv2/bron-p03.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 3) — vier bevolkingsdiagrammen (a t/m d) in willekeurige volgorde." },
    bron3: { titel: "Bron 3 · Chinese binnenlandse migratie (2010–2015)", afbeelding: "./bronnen/2025-tv2/bron-p04.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 4) — stroomdiagram en kaart van de vier macroregio's (oost, midden, west, noordoost)." },
    bron4: { titel: "Bron 4 · Pedego Electric Bikes", afbeelding: "./bronnen/2025-tv2/bron-p05.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 5) — tekst met invulplekken a, b en c en overzicht van fietsonderdelen per land van herkomst." },
    bron5: { titel: "Bron 5 · Marktaandeel elektrische fietsen", afbeelding: "./bronnen/2025-tv2/bron-p06.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 6) — lijngrafiek (2016–2025) voor Nederland, Duitsland, Japan en Verenigde Staten." },
    bron6: { titel: "Bron 6 · De Nyiragongo", afbeelding: "./bronnen/2025-tv2/bron-p07.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 7) — korte tekst en twee foto's van Goma en het lavameer in de krater." },
    bron7: { titel: "Bron 7 · Platentektoniek in het oosten van Afrika", afbeelding: "./bronnen/2025-tv2/bron-p08.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 8) — hoogtekaart met breuklijnen, plaatgrenzen, vulkanen en oostelijke/westelijke riftvallei." },
    bron8: { titel: "Bron 8 · Monument Valley", afbeelding: "./bronnen/2025-tv2/bron-p09.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 9) — tekst over het ontstaan van het Colorado Plateau en foto van de rotsformaties." },
    bron9: { titel: "Bron 9 · Meanders in de San Juan", afbeelding: "./bronnen/2025-tv2/bron-p10.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 10, boven) — foto van diep ingesneden meanders in gesteente." },
    bron10: { titel: "Bron 10 · Meanders in de Amazone", afbeelding: "./bronnen/2025-tv2/bron-p10.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 10, onder) — luchtfoto van meanders door laagland en regenwoud." },
    bron11: { titel: "Bron 11 · Inheemse talen in Brazilië", afbeelding: "./bronnen/2025-tv2/bron-p11.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 11) — tekst en stippenkaart van inheemse taalfamilies (Tupi, Macro-Jê, overige)." },
    bron12: { titel: "Bron 12 · De Pataxó in Brazilië", afbeelding: "./bronnen/2025-tv2/bron-p12.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 12) — tekst, spreidingskaart (Bahia, Minas Gerais, Paraty) en foto's." },
    bron13: { titel: "Bron 13 · De cerrado", afbeelding: "./bronnen/2025-tv2/bron-p13.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 13, boven) — uitleg en schema van cerradão naar campo limpo." },
    bron14: { titel: "Bron 14 · De cerradão nabij Cuiabá", afbeelding: "./bronnen/2025-tv2/bron-p13.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 13, onder) — landschapsfoto 60 km ten noordoosten van Cuiabá." },
    bron15: { titel: "Bron 15 · De campo limpo nabij Brasília", afbeelding: "./bronnen/2025-tv2/bron-p14.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 14, boven) — landschapsfoto 200 km ten noorden van Brasília." },
    bron16: { titel: "Bron 16 · Klimaatdiagram van Brasília", afbeelding: "./bronnen/2025-tv2/bron-p14.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 14, onder) — neerslag en temperatuur per maand in Brasília." },
    bron17: { titel: "Bron 17 · Hoogwatergeul het Reevediep bij Kampen", afbeelding: "./bronnen/2025-tv2/bron-p15.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 15) — tekst en overzichtskaart met IJssel, Kampen, Vossemeer, Drontermeer en Reevediep." },
    bron18: { titel: "Bron 18 · Luchtfoto van het Reevediep", afbeelding: "./bronnen/2025-tv2/bron-p16.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 16) — luchtfoto met watergeul, zijgeulen, natuurzone en Kampen op de achtergrond." },
    bron19: { titel: "Bron 19 · De Afrikaanderwijk", afbeelding: "./bronnen/2025-tv2/bron-p17.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 17) — tekst over geschiedenis en herstructurering plus foto uit 1950." },
    bron20: { titel: "Bron 20 · Zuidoever van de Nieuwe Maas", afbeelding: "./bronnen/2025-tv2/bron-p18.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 18, boven) — luchtfoto met Erasmusbrug, Kop van Zuid en Afrikaanderwijk." },
    bron21: { titel: "Bron 21 · Kop van Zuid en Erasmusbrug", afbeelding: "./bronnen/2025-tv2/bron-p18.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 18, onder) — foto van hoogbouw op Kop van Zuid." },
    bron22: { titel: "Bron 22 · Sloop in de Afrikaanderwijk", afbeelding: "./bronnen/2025-tv2/bron-p19.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 19, boven) — foto van sloop van oudere portiekwoningen." },
    bron23: { titel: "Bron 23 · Impressie nieuwbouw Afrikaanderwijk", afbeelding: "./bronnen/2025-tv2/bron-p19.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 19, onder) — tekening van nieuwbouwblokken rond een groene binnentuin." }
  };

  function bron2025tv2(key) {
    return BRONNEN_2025_TV2[key];
  }

  function kaartenkatern2025tv2(toelichting) {
    return {
      titel: "Kaartenkatern 2025 TV2",
      kaartenkaternKey: "2025|Tijdvak 2",
      omschrijving: "Kaartenkatern 2025 TV2 — " + toelichting
    };
  }

  window.EXAMENBLAD_LINKS = {
    "2026|Tijdvak 1": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-havo/2026",
      label: "Examenblad.nl · CE HAVO 2026 TV1",
      bronnenboekjeCode: "HA-0131-a-26-1-b",
      kaartenkaternCode: "HA-0131-a-26-1-k"
    },
    "2026|Tijdvak 2": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-havo/2026",
      label: "Examenblad.nl · CE HAVO 2026 TV2",
      bronnenboekjeCode: "HA-0131-a-26-2-b",
      kaartenkaternCode: "HA-0131-a-26-2-k"
    },
    "2025|Tijdvak 1": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-havo/2025",
      label: "Examenblad.nl · CE HAVO 2025 TV1",
      bronnenboekjeCode: "HA-0131-a-25-1-b",
      kaartenkaternCode: "HA-0131-a-25-1-k"
    },
    "2025|Tijdvak 2": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-havo/2025",
      label: "Examenblad.nl · CE HAVO 2025 TV2",
      bronnenboekjeCode: "HA-0131-a-25-2-b",
      kaartenkaternCode: "HA-0131-a-25-2-k"
    }
  };

  window.KAARTENKATERN_DATA = {
    "2026|Tijdvak 1": {
      titel: "Kaartenkatern HAVO 2026 · Tijdvak 1",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2026-tv1/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2026-tv1/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2026-tv1/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Afrika", afbeelding: "./bronnen/2026-tv1/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Zuidoost-Azië", afbeelding: "./bronnen/2026-tv1/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Brazilië", afbeelding: "./bronnen/2026-tv1/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Nederland", afbeelding: "./bronnen/2026-tv1/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Midden-Nederland", afbeelding: "./bronnen/2026-tv1/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Aarde Platentektoniek", afbeelding: "./bronnen/2026-tv1/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Afrika Bodemgebruik en natuurlijke hulpbronnen", afbeelding: "./bronnen/2026-tv1/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Luchtdruk en wind", afbeelding: "./bronnen/2026-tv1/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Wereld Migratiesaldo", afbeelding: "./bronnen/2026-tv1/kaart-p13.jpg" },
        { pagina: 14, titel: "p. 14 · Nederland Actueel hoogtebestand", afbeelding: "./bronnen/2026-tv1/kaart-p14.jpg" }
      ]
    },
    "2026|Tijdvak 2": {
      titel: "Kaartenkatern HAVO 2026 · Tijdvak 2",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2026-tv2/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2026-tv2/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2026-tv2/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Afrika", afbeelding: "./bronnen/2026-tv2/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Brazilië", afbeelding: "./bronnen/2026-tv2/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Nederland", afbeelding: "./bronnen/2026-tv2/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Noord-Nederland", afbeelding: "./bronnen/2026-tv2/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Zuid-Nederland", afbeelding: "./bronnen/2026-tv2/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Aarde Platentektoniek", afbeelding: "./bronnen/2026-tv2/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Klimaatgebieden / Zeestromen", afbeelding: "./bronnen/2026-tv2/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Landschappen", afbeelding: "./bronnen/2026-tv2/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Nederland Actueel hoogtebestand", afbeelding: "./bronnen/2026-tv2/kaart-p13.jpg" }
      ]
    },
    "2025|Tijdvak 1": {
      titel: "Kaartenkatern HAVO 2025 · Tijdvak 1",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2025-tv1/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2025-tv1/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2025-tv1/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Oost-Azië", afbeelding: "./bronnen/2025-tv1/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Australië en Nieuw-Zeeland", afbeelding: "./bronnen/2025-tv1/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Brazilië", afbeelding: "./bronnen/2025-tv1/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Nederland", afbeelding: "./bronnen/2025-tv1/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Noord-Nederland", afbeelding: "./bronnen/2025-tv1/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Aarde Platentektoniek", afbeelding: "./bronnen/2025-tv1/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Klimaatgebieden / Zeestromen", afbeelding: "./bronnen/2025-tv1/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Luchtdruk en wind", afbeelding: "./bronnen/2025-tv1/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Nederland Reliëf", afbeelding: "./bronnen/2025-tv1/kaart-p13.jpg" }
      ]
    },
    "2025|Tijdvak 2": {
      titel: "Kaartenkatern HAVO 2025 · Tijdvak 2",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2025-tv2/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2025-tv2/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2025-tv2/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Afrika", afbeelding: "./bronnen/2025-tv2/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Noord-Amerika zuidelijk deel en Midden-Amerika", afbeelding: "./bronnen/2025-tv2/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Oost-Azië", afbeelding: "./bronnen/2025-tv2/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Brazilië", afbeelding: "./bronnen/2025-tv2/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Midden-Nederland", afbeelding: "./bronnen/2025-tv2/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Aarde Platentektoniek", afbeelding: "./bronnen/2025-tv2/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Klimaatgebieden en zeestromen", afbeelding: "./bronnen/2025-tv2/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Luchtdruk en Wind", afbeelding: "./bronnen/2025-tv2/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Aarde Landschapszones", afbeelding: "./bronnen/2025-tv2/kaart-p13.jpg" },
        { pagina: 14, titel: "p. 14 · China Bodemgebruik / Administratieve indeling / Etnische groepen", afbeelding: "./bronnen/2025-tv2/kaart-p14.jpg" },
        { pagina: 15, titel: "p. 15 · China Mijnbouw, industrie en dienstverlening", afbeelding: "./bronnen/2025-tv2/kaart-p15.jpg" }
      ]
    }
  };

  window.EXAMEN_DATA = [
    // ========================================================================
    // OPGAVE 1 — De wereld van Nutella (Domein: Wereld | 8 punten)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr01",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De wereld van Nutella",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 1 en 2. In bron 2 staan vier kaarten (a tot en met d) over de productieketen van Nutella. In willekeurige volgorde zijn dat kaarten met:\n1 het afzetgebied van Nutella;\n2 landen met een Nutella-fabriek;\n3 cacao-producerende landen;\n4 hazelnoot-producerende landen.",
      vraagtekst:
        "Noteer de cijfers 1 tot en met 4 onder elkaar op je antwoordblad.\nSchrijf achter elk cijfer de letter van de juiste kaart.",
      bronnen: [bron("bron1"), bron("bron2")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["1 b", "1: b", "1 = b"], ["2 d", "2: d", "2 = d"], ["3 c", "3: c", "3 = c"], ["4 a", "4: a", "4 = a"]],
      formuleerhint:
        "Let eerst op het verschil tussen kaarten met 'aanwezig/niet aanwezig' (b en d) en kaarten met productiehoeveelheden (a en c), en vergelijk de ligging rond de evenaar met de herkomst van hazelnoten uit Italië.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Twee of drie juiste antwoorden uit: 1 = b, 2 = d, 3 = c, 4 = a."
        },
        {
          punten: 1,
          beschrijving:
            "Alle vier de antwoorden juist (4 juist = 2 pt; 2 of 3 juist = 1 pt; minder dan 2 juist = 0 pt)."
        }
      ],
      modelantwoord:
        "1: [[b]] (afzetgebied van Nutella)\n2: [[d]] (landen met een Nutella-fabriek)\n3: [[c]] (cacao-producerende landen)\n4: [[a]] (hazelnoot-producerende landen)",
      examentip:
        "Zet bij dit soort koppelvragen de cijfers 1 t/m 4 netjes onder elkaar. Check of Italië en Turkije eruit springen bij hazelnoten (kaart a) en de tropische landen rond de evenaar bij cacao (kaart c)."
    },
    {
      id: "havo-2026-tv1-vr02",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De wereld van Nutella",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "In de voedingsmiddelenindustrie is offshoring in de productieketen moeilijker te realiseren dan in bijvoorbeeld de kledingindustrie.",
      vraagtekst:
        "Beredeneer waarom offshoring in de voedingsmiddelenindustrie moeilijker te realiseren is.",
      bronnen: [bron("bron1")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: false },
      kernbegrippen: [
        ["houdbaar", "bederfelijk", "niet lang houdbaar", "vers", "arbeidsintensief", "minder arbeidsintensief"],
        ["afzetgebied", "vervoer", "lange afstand", "uitbesteden", "efficient", "efficiënt"]
      ],
      formuleerhint:
        "Vergelijk de voedingsmiddelenindustrie met de kledingindustrie op één duidelijk kenmerk (houdbaarheid óf hoeveel arbeid er nodig is) en leg daarna uit welk gevolg dat heeft voor het verplaatsen van fabrieken.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De voedingsmiddelenindustrie werkt met grondstoffen en/of eindproducten die (in tegenstelling tot de kledingindustrie) vaak niet lang houdbaar zijn — OF: de voedingsmiddelenindustrie is minder arbeidsintensief dan de kledingindustrie (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat grondstoffen dicht bij het afzetgebied verwerkt moeten worden / vervoer over lange afstanden moeilijk is — OF (bij arbeidsintensiviteit): zodat het uitbesteden van productie aan landen buiten het afzetgebied niet efficiënter is (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "De [[voedingsmiddelenindustrie]] werkt met grondstoffen en eindproducten die, {{in tegenstelling tot}} de kledingindustrie, vaak [[niet lang houdbaar]] zijn. {{Hierdoor}} moeten de grondstoffen dicht bij het [[afzetgebied]] worden verwerkt {{en}} is vervoer over lange afstanden moeilijk.",
      examentip:
        "Kies één heldere redenering en maak de keten compleet. Twee losse trefwoorden zonder oorzaak-gevolgverband kosten het tweede punt."
    },
    {
      id: "havo-2026-tv1-vr03",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De wereld van Nutella",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Ferrero wil het afzetgebied van Nutella vergroten. Om dit te realiseren heeft het bedrijf gekozen voor uitbreiding in Afrika en Azië en niet voor uitbreiding in Europa.",
      vraagtekst:
        "Geef een reden waarom Ferrero niet voor uitbreiding van het afzetgebied in Europa gekozen heeft\n• vanuit de economische dimensie;\n• vanuit de demografische dimensie.",
      bronnen: [bron("bron1")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["verzadigd", "al bereikt", "betalen", "afzetmarkt", "koopkracht"],
        ["stagneert", "bevolkingsgroei", "kinderen", "inwoners", "vergrijzing", "neemt af"]
      ],
      aanvulling:
        "Opmerking uit het correctievoorschrift: aan antwoorden die ingaan op Afrika en/of Azië mogen geen scorepunten worden toegekend.",
      formuleerhint:
        "Let extra goed op het onderwerp: de vraag gaat uitsluitend over Europa (niet over Afrika of Azië!). Geef één economisch argument over de afzetmarkt en één demografisch argument over de bevolkingsopbouw of -groei.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Economische dimensie: mensen die Nutella kunnen betalen, worden al bereikt / de afzetmarkt in Europa is verzadigd (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Demografische dimensie: het aantal inwoners / de bevolkingsgroei van Europa stagneert OF het aantal kinderen in Europa neemt af (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Economisch: in Europa is de [[afzetmarkt]] al [[verzadigd]], {{doordat}} mensen die Nutella kunnen betalen het product al kopen.\n• Demografisch: de [[bevolkingsgroei]] in Europa stagneert (en het aantal kinderen neemt af), {{waardoor}} het aantal nieuwe klanten nauwelijks groeit.",
      examentip:
        "Trap niet in de klassieke fout om over de groeiende middenklasse in Azië of Afrika te schrijven — volgens het correctievoorschrift levert dat hier 0 punten op!"
    },
    {
      id: "havo-2026-tv1-vr04",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De wereld van Nutella",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 1. Stelling: de culturele diffusie van Nutella is een voorbeeld van amerikanisering.",
      vraagtekst:
        "Geef\n• een argument vóór de stelling;\n• een argument tegen de stelling.",
      bronnen: [bron("bron1")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["westers", "westerse wereld", "verspreid", "wereldwijd", "rest van de wereld"],
        ["italiaans", "italie", "italië", "geen amerikaans", "ferrero"]
      ],
      formuleerhint:
        "Zet twee duidelijke gedachtestreepjes onder elkaar: één punt over de verspreiding vanuit het Westen over de wereld, en één punt uit bron 1 over het land van herkomst van Ferrero/Nutella.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Argument vóór de stelling: Nutella wordt vanuit de westerse wereld over de rest van de wereld verspreid (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Argument tegen de stelling: Nutella / Ferrero is een Italiaans / geen Amerikaans bedrijf (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Vóór: Nutella wordt vanuit de [[westerse wereld]] over de rest van de wereld verspreid.\n• Tegen: volgens [[bron 1]] is Ferrero/Nutella een [[Italiaans bedrijf]] en {{dus}} geen Amerikaans bedrijf.",
      examentip:
        "Let bij het tegenargument op de exacte herkomst in bron 1 (Noord-Italië). 'Amerikanisering' is op het examen niet automatisch alleen de VS, dus leg duidelijk uit waarom het wél of niet past."
    },

    // ========================================================================
    // OPGAVE 2 — De Passport Power Index (Domein: Wereld | 8 punten)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr05",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De Passport Power Index",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 3. In 2006 gaf een paspoort toegang tot gemiddeld 57 landen. In 2022 was dit gemiddelde gestegen tot 107 landen. Ondanks deze stijging is er bij de Passport Power Index op mondiaal schaalniveau nog steeds sprake van een centrum-periferieverhouding.",
      vraagtekst:
        "Geef aan\n• waardoor politieke globalisering kan leiden tot een stijging van het aantal landen dat met een paspoort bezocht kan worden;\n• dat bij de Passport Power Index op mondiaal schaalniveau een centrum-periferieverhouding zichtbaar is.",
      bronnen: [bron("bron3")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["afspraken", "verdragen", "samenwerking", "overheden", "toegang", "visum"],
        ["centrum", "welvarend", "perifer", "minder welvarend", "meer landen", "minder landen"]
      ],
      formuleerhint:
        "Beantwoord beide gedachtestreepjes apart: leg eerst uit wat overheden met elkaar doen bij politieke globalisering, en vergelijk daarna expliciet centrumlanden met perifere landen op basis van bron 3.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat overheden steeds vaker afspraken maken om de toegang tot elkaars land (voor mensen) te verbeteren (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat mensen (met een paspoort) uit centrumlanden / welvarende landen tot meer landen toegang hebben dan mensen (met een paspoort) uit perifere / minder welvarende landen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• {{Doordat}} overheden door [[politieke globalisering]] steeds vaker [[afspraken]] maken om de toegang tot elkaars land te verbeteren, kun je met een paspoort meer landen bezoeken.\n• Uit [[bron 3]] blijkt een [[centrum-periferieverhouding]], {{want}} inwoners van [[centrumlanden]] (zoals West-Europa en Noord-Amerika) hebben toegang tot veel {{meer landen dan}} inwoners van [[perifere landen]] (zoals veel landen in Afrika).",
      examentip:
        "Zet bij het tweede gedachtestreepje beide groepen landen (centrum én periferie) expliciet tegenover elkaar."
    },
    {
      id: "havo-2026-tv1-vr06",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De Passport Power Index",
      vraagnummer: 6,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 3 en het kaartenkatern. Er bestaat een verband tussen het migratiesaldo van een land en de positie op de Passport Power Index. In één werelddeel vormt meer dan de helft van de landen een uitzondering op dit verband.",
      vraagtekst:
        "Geef\n• dit verband;\n• de naam van dit werelddeel.",
      bronnen: [bron("bron3"), kaartenkatern("kaart Wereld Migratiesaldo (p. 13).")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["positief", "negatief", "migratiesaldo", "hoge positie", "lage positie"],
        ["zuid-amerika", "zuid amerika"]
      ],
      formuleerhint:
        "Leg eerst bron 3 en kaart p. 13 (Wereld Migratiesaldo) naast elkaar om het algemene verband in een 'hoe ..., hoe ...'-zin te beschrijven, en zoek daarna het werelddeel waar veel landen met een negatief saldo toch hoog scoren.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Landen met een positief migratiesaldo hebben in het algemeen een hoge positie op de Passport Power Index / landen met een negatief migratiesaldo hebben in het algemeen een lage positie op de Passport Power Index (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving: "Zuid-Amerika."
        }
      ],
      modelantwoord:
        "• Verband: landen met een [[positief migratiesaldo]] hebben in het algemeen een [[hoge positie]] op de Passport Power Index, {{terwijl}} landen met een [[negatief migratiesaldo]] een lagere positie hebben.\n• Uitzonderingswerelddeel: [[Zuid-Amerika]].",
      examentip:
        "Let bij het beschrijven van een ranglijst op dat 'hoge positie' betekent: dicht bij nummer 1 (toegang tot veel landen)."
    },
    {
      id: "havo-2026-tv1-vr07",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De Passport Power Index",
      vraagnummer: 7,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "De Verenigde Arabische Emiraten is de afgelopen jaren gestegen op de Passport Power Index (zie bron 4). Dit land in het Midden-Oosten heeft grote hoeveelheden fossiele brandstoffen.",
      vraagtekst:
        "Beredeneer waarom de aanwezigheid van fossiele brandstoffen in de Verenigde Arabische Emiraten geleid heeft tot een stijging op de Passport Power Index.",
      bronnen: [bron("bron4")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["olie", "welvarend", "rijk", "inkomsten", "interesse", "olievoorraden"],
        ["grenzen open", "openstellen", "samenwerken", "toegang", "visum"]
      ],
      formuleerhint:
        "Maak een duidelijke stap-voor-stap keten: wat leveren die fossiele brandstoffen de VAE op (economisch of geopolitiek), en waarom zorgt dat ervoor dat andere landen het paspoort van de VAE makkelijker toelaten?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De Verenigde Arabische Emiraten is door de olie-inkomsten (zeer) welvarend geworden — OF: veel landen hebben interesse in de olievoorraden van de Verenigde Arabische Emiraten (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat andere landen hun grenzen graag openstellen voor inwoners van de Verenigde Arabische Emiraten — OF (bij interesse in olievoorraden): zodat overheden willen samenwerken met de Verenigde Arabische Emiraten (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de Verenigde Arabische Emiraten dankzij de [[olie-inkomsten]] zeer [[welvarend]] zijn geworden, stellen andere landen hun [[grenzen]] graag open voor inwoners van de VAE, {{waardoor}} het land sterk is gestegen op de Passport Power Index (bron 4).",
      examentip:
        "Alleen opschrijven 'ze hebben veel olie dus iedereen wil daarheen' is omgekeerd geredeneerd — de Passport Power Index gaat over waar **inwoners van de VAE** naartoe mogen reizen!"
    },
    {
      id: "havo-2026-tv1-vr08",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De Passport Power Index",
      vraagnummer: 8,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 3 en 5. In bron 5 staat van de landen Afghanistan, China, Duitsland en Venezuela de ontwikkeling van de positie op de Passport Power Index weergegeven.",
      vraagtekst:
        "Noteer de namen van deze vier landen op je antwoordblad.\nSchrijf achter elk land de letter van de juiste lijn uit bron 5.",
      bronnen: [bron("bron3"), bron("bron5")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["afghanistan d", "afghanistan: d"], ["china c", "china: c"], ["duitsland a", "duitsland: a"], ["venezuela b", "venezuela: b"]],
      formuleerhint:
        "Check in bron 3 eerst de exacte positie van China (60e positie in 2024) en lees daarna in bron 5 de dalende trend van Venezuela en de laagste lijn van Afghanistan af.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Twee of drie juiste koppelingen uit: Afghanistan = d, China = c, Duitsland = a, Venezuela = b."
        },
        {
          punten: 1,
          beschrijving:
            "Alle vier juist (4 juist = 2 pt; 2 of 3 juist = 1 pt; minder dan 2 juist = 0 pt)."
        }
      ],
      modelantwoord:
        "Afghanistan: [[d]]\nChina: [[c]]\nDuitsland: [[a]]\nVenezuela: [[b]]",
      examentip:
        "Gebruik bron 3 als ankerpunt: China staat daarin expliciet genoemd op positie 60 — dat wijst direct naar lijn c."
    },

    // ========================================================================
    // OPGAVE 3 — Vulkanisme op Java, Indonesië (Domein: Aarde | 9 punten)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr09",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · Vulkanisme op Java, Indonesië",
      vraagnummer: 9,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context: "Gebruik de bronnen 6 en 7.",
      vraagtekst:
        "Geef aan in welke kijkrichting de foto in bron 6 gemaakt is. Kies uit:\nA in noordelijke richting\nB in oostelijke richting\nC in zuidelijke richting\nD in westelijke richting",
      bronnen: [bron("bron6"), bron("bron7")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["c", "zuidelijk", "zuidelijke richting", "zuiden"]],
      formuleerhint:
        "Zoek op het satellietbeeld in bron 7 (met noordpijl!) waar de Semeru ligt ten opzichte van de Tenggercaldera en de Bromo.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "C / in zuidelijke richting."
        }
      ],
      modelantwoord: "[[C]] (in [[zuidelijke richting]]).",
      examentip:
        "Controleer op het satellietbeeld altijd eerst de noordpijl voordat je een kijkrichting bepaalt."
    },
    {
      id: "havo-2026-tv1-vr10",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · Vulkanisme op Java, Indonesië",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik het kaartenkatern. De Bromo en de Semeru maken deel uit van een vulkanische zone op Java (zie bron 7).",
      vraagtekst:
        "Beschrijf in twee stappen het ontstaan van deze vulkanische zone.\nBetrek in je eerste stap de namen van de betrokken platen.",
      bronnen: [bron("bron7"), kaartenkatern("kaart Aarde Platentektoniek (p. 10).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["subductie", "australische plaat", "indisch-australische", "chinese plaat", "euraziatische"],
        ["gesmolten", "magma", "mantelgesteente", "stijgt", "aardoppervlak"]
      ],
      formuleerhint:
        "Kijk goed op kaart p. 10 (Aarde Platentektoniek) welke plaatnamen precies gedrukt staan. Schrijf stap 1 (welke plaat duikt onder welke) en stap 2 (wat gebeurt er met het gesmolten gesteente).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Er vindt subductie plaats van de (Indisch-)Australische plaat onder de Chinese plaat / de (Indisch-)Australische plaat wordt onder de Chinese plaat getrokken (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waarbij gesmolten (mantel)gesteente / magma naar het aardoppervlak stijgt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Er vindt [[subductie]] plaats van de [[(Indisch-)Australische plaat]] onder de [[Chinese plaat]].\n2. {{Hierbij}} smelt gesteente in de diepte op {{en}} stijgt het gesmolten [[(mantel)gesteente]] naar het aardoppervlak.",
      examentip:
        "Let op de exacte plaatnamen op de kaart in je kaartenkatern — hier wordt specifiek de Chinese plaat genoemd (zoals op de Bosatlas/kaartenkatern-kaart)."
    },
    {
      id: "havo-2026-tv1-vr11",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · Vulkanisme op Java, Indonesië",
      vraagnummer: 11,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik de bronnen 6 en 7. In de caldera van de Tenggervulkaan ligt een vlakte met een dikke laag sedimenten.",
      vraagtekst:
        "Beschrijf in twee stappen waardoor in de caldera een dikke laag met sedimenten ontstaan is.\nBegin je beschrijving met een exogeen proces.",
      bronnen: [bron("bron6"), bron("bron7")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["verwering", "erosie", "afgebroken"],
        ["sediment", "ophopen", "calderarand", "tegengehouden", "laagte", "sedimentatie"]
      ],
      formuleerhint:
        "Begin echt met een exogeen proces dat gesteente losmaakt/afslijt, en beschrijf in stap 2 waarom dat losse materiaal precies ín de kom van de caldera blijft liggen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Gesteenten worden door verwering / erosie afgebroken (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "En de sedimenten hopen zich op in de laagte van de krater / worden door de calderarand tegengehouden (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Gesteenten op de wanden en vulkanen worden door [[verwering]] en [[erosie]] afgebroken tot los materiaal.\n2. {{Vervolgens}} hopen deze [[sedimenten]] zich op in de laagte van de krater, {{doordat}} ze worden tegengehouden door de hoge [[calderarand]].",
      examentip:
        "Vergeet het tweede deel niet: leg niet alleen uit dat het materiaal naar beneden komt, maar ook dat het in de laagte/caldera blijft liggen."
    },
    {
      id: "havo-2026-tv1-vr12",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · Vulkanisme op Java, Indonesië",
      vraagnummer: 12,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 6 en 7. De Semeru ligt in de tropische zone. In de tropische zone liggen geen uitgestrekte naaldbossen. Toch groeien op een deel van de hellingen van de Semeru naaldbomen.",
      vraagtekst:
        "Geef aan\n• in welke landschapszone wel uitgestrekte naaldbossen kunnen groeien;\n• waardoor op een deel van de Semeru naaldbomen kunnen groeien.",
      bronnen: [bron("bron6"), bron("bron7")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["boreale", "boreaal", "taiga"],
        ["hoogte", "koud", "kouder", "temperatuur daalt", "2.400", "2400", "top"]
      ],
      formuleerhint:
        "Geef bij het eerste punt de officiële naam van de landschapszone met uitgestrekte naaldbossen, en koppel bij het tweede punt de hoogte van de Semeru (bron 6 en 7) aan de temperatuur.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "Boreale zone."
        },
        {
          punten: 1,
          beschrijving:
            "Het is op grote hoogte / op de top van de Semeru koud genoeg voor naaldbomen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Landschapszone: de [[boreale zone]].\n• Oorzaak: {{doordat}} de [[Semeru]] erg hoog is (3.676 m, bron 7), daalt de temperatuur en is het vanaf ca. 2.400 meter hoogte [[koud genoeg]] voor naaldbomen.",
      examentip:
        "Gebruik bij de eerste vraag de term 'boreale zone' (de landschapszone van de naaldbossen / taiga)."
    },
    {
      id: "havo-2026-tv1-vr13",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · Vulkanisme op Java, Indonesië",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Op de hellingen van de Semeru ontstaan vaak aardverschuivingen. Dat komt onder andere doordat de hellingen deels onbegroeid zijn.",
      vraagtekst:
        "Geef nog twee andere oorzaken waardoor op de hellingen van de Semeru vaak aardverschuivingen ontstaan.",
      bronnen: [bron("bron6"), bron("bron7")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["steil", "steile helling"],
        ["neerslag", "regen", "aardbeving", "los", "losliggend", "as", "materiaal"]
      ],
      formuleerhint:
        "Noem precies twee andere natuurfactoren die los materiaal op een vulkaanhelling laten wegglijden (niet opnieuw 'weinig begroeiing').",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Eerste juiste oorzaak uit: steile hellingen / veel neerslag / vaak aardbevingen / losliggend materiaal."
        },
        {
          punten: 1,
          beschrijving:
            "Tweede juiste (andere) oorzaak uit: steile hellingen / veel neerslag / vaak aardbevingen / losliggend materiaal."
        }
      ],
      modelantwoord:
        "1. De hellingen van de [[Semeru]] zijn erg [[steil]].\n2. De Semeru ligt in een gebied met veel [[neerslag]] (ook geldig: vaak [[aardbevingen]] of [[losliggend materiaal]] op de hellingen).",
      examentip:
        "Geef niet méér dan twee oorzaken — op het CE tellen alleen de eerstgegeven twee antwoorden."
    },

    // ========================================================================
    // OPGAVE 4 — Just digg it! (Domein: Aarde | 9 punten)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr14",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Just digg it!",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 8 en de kaart Afrika Bodemgebruik en natuurlijke hulpbronnen in het kaartenkatern. In Kenia en Tanzania komt verwoestijning voor.",
      vraagtekst:
        "Beschrijf in drie stappen waardoor het bodemgebruik in Kenia en Tanzania tot verwoestijning kan leiden.\nBegin je beschrijving met het bodemgebruik in Kenia en Tanzania.",
      bronnen: [bron("bron8"), kaartenkatern("kaart Afrika Bodemgebruik en natuurlijke hulpbronnen (p. 11).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["extensieve veeteelt", "zelfvoorzienende landbouw", "handelsgewassen", "snijbloemen", "koffie", "sisal"],
        ["overbeweiding", "ontbossing", "veel water"],
        ["verdroogt", "verdroging", "verstuift", "niet meer vastgehouden", "bodem"]
      ],
      formuleerhint:
        "Lees op kaart p. 11 (Afrika Bodemgebruik) af welk type bodemgebruik in Kenia en Tanzania voorkomt. Schrijf daarna exact 3 logische stappen op (bodemgebruik → direct gevolg voor vegetatie/water → gevolg voor de bodem/verwoestijning).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In Kenia en Tanzania vindt extensieve veeteelt en/of zelfvoorzienende landbouw plaats — OF: worden handelsgewassen (zoals snijbloemen, sisal en koffie) verbouwd (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waarbij overbeweiding / ontbossing plaatsvindt — OF (bij handelsgewassen): waarbij veel water gebruikt wordt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waardoor de bodem / water niet meer vastgehouden wordt (en het landschap verstuift / verdroogt) — OF (bij handelsgewassen): en er verdroging plaatsvindt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. In Kenia en Tanzania vindt [[extensieve veeteelt]] en/of zelfvoorzienende landbouw plaats (kaart p. 11).\n2. {{Hierbij}} treedt [[overbeweiding]] / ontbossing op.\n3. {{Waardoor}} de bodem en het water niet meer goed worden vastgehouden {{en}} het landschap [[verstuift / verdroogt]].",
      examentip:
        "Kies één route (extensieve veeteelt/zelfvoorzienende landbouw óf handelsgewassen) en maak alle drie de stappen consistent af."
    },
    {
      id: "havo-2026-tv1-vr15",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Just digg it!",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Door klimaatverandering wordt het steeds warmer. Justdiggit is een organisatie die door het uitbreiden van vegetatie de effecten van klimaatverandering wil tegengaan.",
      vraagtekst:
        "Geef aan op welke manier vegetatie voor verkoeling kan zorgen op\n• lokaal schaalniveau;\n• mondiaal schaalniveau.",
      bronnen: [bron("bron8")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["schaduw", "verdamping", "verkoelt"],
        ["co2", "koolstofdioxide", "broeikasgas", "opneemt", "vastlegt"]
      ],
      formuleerhint:
        "Houd de schaalniveaus scherp gescheiden: wat voel je direct onder/bij planten (lokaal), en welk gas haalt vegetatie uit de atmosfeer voor de hele aarde (mondiaal)?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Lokaal schaalniveau: vegetatie zorgt voor schaduw — OF: verdamping van water (uit de vegetatie) verkoelt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Mondiaal schaalniveau: vegetatie neemt koolstofdioxide (CO₂) / broeikasgassen uit de lucht op (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Lokaal: vegetatie zorgt voor [[schaduw]] (of [[verdamping]] van water verkoelt de directe omgeving).\n• Mondiaal: vegetatie neemt [[koolstofdioxide (CO₂)]] / broeikasgassen uit de lucht op, {{waardoor}} het versterkt broeikaseffect wordt afgeremd.",
      examentip:
        "Haal lokaal en mondiaal niet door elkaar: CO₂-opname is een mondiaal proces, terwijl schaduw en verdamping direct lokaal verkoelen."
    },
    {
      id: "havo-2026-tv1-vr16",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Just digg it!",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 8 tot en met 10. Bij het Kuku Group Ranch-project heeft Justdiggit water bunds gegraven. Door de water bunds groeit de vegetatie beter.",
      vraagtekst:
        "Geef twee oorzaken waardoor de vegetatie in deze water bunds beter groeit.",
      bronnen: [bron("bron8"), bron("bron9"), bron("bron10")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["blijft staan", "spoelt niet weg", "opgevangen", "vasthouden"],
        ["infiltrer", "opengebroken", "wortel", "vruchtbaar", "bodemvruchtbaarheid"]
      ],
      formuleerhint:
        "Gebruik bron 8 (de 'harde toplaag openbreken' en 'halvemaanvormige gaten op hellingen'): wat gebeurt er daardoor met het regenwater én met de grond voor de planten?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Eerste juiste oorzaak uit: het (regen)water blijft in de water bunds staan / spoelt de bodem niet weg; het water kan infiltreren in de opengebroken grond; planten kunnen beter wortelen in de opengebroken grond; water bunds bevorderen de (bodem)vruchtbaarheid."
        },
        {
          punten: 1,
          beschrijving:
            "Tweede juiste (andere) oorzaak uit dezelfde lijst (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Het regenwater blijft in de [[water bunds]] staan {{en}} spoelt de bodem niet weg.\n2. {{Doordat}} de harde toplaag is opengebroken (bron 8), kan het water beter [[infiltreren]] in de bodem (ook geldig: planten kunnen beter [[wortelen]] of hogere [[bodemvruchtbaarheid]]).",
      examentip:
        "Lees teksten in bron 8 altijd nauwkeurig: de aanwijzing 'om de harde toplaag van de bodem open te breken' wijst direct op infiltratie en beter wortelen."
    },
    {
      id: "havo-2026-tv1-vr17",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Just digg it!",
      vraagnummer: 17,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 10 en de kaart Aarde Luchtdruk en wind in het kaartenkatern. Het Kuku Group Ranch-project vindt plaats in het zuiden van Kenia.",
      vraagtekst:
        "Beschrijf in twee stappen het ontstaan van de jaarlijkse neerslagpieken in het zuiden van Kenia.\nBegin je beschrijving met een liggingskenmerk van het zuiden van Kenia.",
      bronnen: [bron("bron10"), kaartenkatern("kaart Aarde Luchtdruk en wind (p. 12).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["evenaar", "vlak bij de evenaar", "nabij de evenaar"],
        ["itcz", "intertropische convergentiezone", "tropisch lagedrukgebied", "twee keer"]
      ],
      formuleerhint:
        "Begin echt met de geografische ligging van Zuid-Kenia op kaart p. 12 en koppel dat daarna aan de verschuiving van de ITCZ (twee pieken in bron 10: april en november!).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Het zuiden van Kenia ligt vlak bij de evenaar (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waar de intertropische convergentiezone (ITCZ) / het tropisch lagedrukgebied twee keer per jaar passeert (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Het zuiden van Kenia ligt [[vlak bij de evenaar]].\n2. {{Daardoor}} passeert de [[intertropische convergentiezone (ITCZ)]] / het tropisch lagedrukgebied [[twee keer per jaar]], {{wat zorgt voor}} twee neerslagpieken (april en november, bron 10).",
      examentip:
        "Vergeet bij twee neerslagpieken nabij de evenaar niet het getal **twee keer per jaar** te noemen."
    },

    // ========================================================================
    // OPGAVE 5 — Nationale parken in Brazilië (Domein: Gebieden | 16 punten)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr18",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Welke",
      context:
        "Gebruik de bronnen 11 en 12 en het kaartenkatern. Op de kaart in bron 11 worden drie nationale parken aangegeven met een cijfer. In bron 12 staan foto’s van deze nationale parken.",
      vraagtekst: "Welke foto uit bron 12 hoort bij cijfer 2 uit bron 11?",
      bronnen: [bron("bron11"), bron("bron12"), kaartenkatern("overzichtskaart van Brazilië (p. 7).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["foto b", "b"]],
      formuleerhint:
        "Bepaal op kaart p. 7 (Brazilië) welk klimaat en landschap hoort bij cijfer 2 (het drogere noordoosten van Brazilië) en kies de bijpassende foto in bron 12.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "Foto b."
        }
      ],
      modelantwoord: "[[Foto b]].",
      examentip:
        "Werk via uitsluiting: foto a is duidelijk Rio de Janeiro/Tijuca (3) en foto c is vlak tropisch regenwoud in het westelijke Amazonegebied (1)."
    },
    {
      id: "havo-2026-tv1-vr19",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 11 en 13. De gemiddelde temperatuur in het nationale park Montanhas de Tumucumaque is hoger dan in het nationale park Tijuca.",
      vraagtekst:
        "Geef\n• twee andere klimatologische verschillen tussen beide parken;\n• de oorzaak van het ontstaan van deze klimaatverschillen.",
      bronnen: [bron("bron11"), bron("bron13")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["gelijkmatiger", "temperatuur"],
        ["neerslag", "hoger", "droge", "natte tijd"],
        ["evenaar", "breedte", "dichter bij", "itcz"]
      ],
      aanvulling:
        "Opmerking uit het correctievoorschrift: als bij de eerste deelscore alleen wordt ingegaan op de neerslagverschillen kan bij de tweede deelscore worden ingegaan op de ligging van de ITCZ.",
      formuleerhint:
        "Let op het woord 'andere': herhaal niet alleen dat het warmer is. Vergelijk in bron 13 beide parken in januari én juli op temperatuurschommeling, neerslaghoeveelheid en droge/natte tijd, en geef de liggingsoorzaak.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Eerste juiste klimatologische verschil uit: (1) de temperatuur in Montanhas de Tumucumaque is gedurende het jaar gelijkmatiger dan in Tijuca; (2) de gemiddelde jaarlijkse neerslag in Montanhas de Tumucumaque is hoger dan in Tijuca; (3) in Montanhas de Tumucumaque is minder verschil tussen een droge en een natte tijd dan in Tijuca."
        },
        {
          punten: 1,
          beschrijving:
            "Tweede juiste (andere) klimatologische verschil uit dezelfde lijst (per juist verschil 1 pt)."
        },
        {
          punten: 1,
          beschrijving:
            "Oorzaak: Montanhas de Tumucumaque ligt dichter bij de evenaar dan Tijuca / ze liggen op verschillende breedte (of bij alleen neerslagverschillen: ligging van de ITCZ)."
        }
      ],
      modelantwoord:
        "• Verschil 1: de [[temperatuur]] in Montanhas de Tumucumaque is gedurende het jaar [[gelijkmatiger dan]] in Tijuca.\n• Verschil 2: de gemiddelde jaarlijkse [[neerslag]] in Montanhas de Tumucumaque is [[hoger dan]] in Tijuca (en er is minder verschil tussen een droge en natte tijd).\n• Oorzaak: {{doordat}} Montanhas de Tumucumaque [[dichter bij de evenaar]] (op een andere breedte) ligt dan Tijuca.",
      examentip:
        "Benoem bij vergelijkvragen steeds expliciet **beide** parken én een vergelijkend woord ('hoger dan', 'gelijkmatiger dan')."
    },
    {
      id: "havo-2026-tv1-vr20",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 11 en 14. Vanaf 1937 zijn in de loop van de tijd vrijwel overal in Brazilië nationale parken aangewezen.",
      vraagtekst:
        "Geef\n• twee verschillen, één met bron 11 en één met bron 14, tussen de nationale parken in het economisch kerngebied van Brazilië en de nationale parken in het Amazonegebied;\n• voor elk verschil een reden.",
      bronnen: [bron("bron11"), bron("bron14")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["kleiner", "groter", "ouder", "jonger", "recenter"],
        ["bebouwing", "minder ruimte", "ingenomen", "meer ruimte"],
        ["eerder onder druk", "beschermen", "behoefte"]
      ],
      aanvulling:
        "Opmerkingen uit het correctievoorschrift: het eerste scorepunt wordt alleen toegekend als beide verschillen juist zijn. Juiste antwoorden die uitgaan van het Amazonegebied in plaats van het economisch kerngebied zijn ook goed.",
      formuleerhint:
        "Haal één verschil direct uit bron 11 (grootte) en één verschil direct uit bron 14 (ouderdom/jaartal), en geef daarna voor allebei een aparte reden.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Beide verschillen juist (alles-of-niets): de nationale parken in het economisch kerngebied zijn kleiner (bron 11) én ouder (bron 14) dan de nationale parken in het Amazonegebied."
        },
        {
          punten: 1,
          beschrijving:
            "Reden voor het verschil in grootte: in het economisch kerngebied was veel grondgebied al ingenomen door bebouwing / was minder ruimte voor natuur (of het omgekeerde voor het Amazonegebied)."
        },
        {
          punten: 1,
          beschrijving:
            "Reden voor het verschil in ouderdom: in het economisch kerngebied kwam de natuur eerder onder druk te staan / bestond eerder behoefte om de natuur te beschermen dan in het Amazonegebied."
        }
      ],
      modelantwoord:
        "• Verschillen: de nationale parken in het [[economisch kerngebied]] zijn [[kleiner]] (bron 11) én [[ouder]] (bron 14) {{dan}} die in het [[Amazonegebied]].\n• Reden grootte: {{doordat}} in het economisch kerngebied veel grond al was ingenomen door bebouwing, was er minder ruimte over voor grote parken.\n• Reden ouderdom: in het economisch kerngebied kwam de natuur [[eerder onder druk]] te staan, {{waardoor}} daar eerder behoefte was om natuur te beschermen.",
      examentip:
        "Let op het eerste punt: je moet **allebei** de verschillen (kleiner én ouder) goed noemen om dat eerste punt te krijgen."
    },
    {
      id: "havo-2026-tv1-vr21",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Veel Europeanen hebben vanuit de dimensie natuur een stereotiepe beeld van Brazilië. Met het aanwijzen van nationale parken kan de Braziliaanse overheid dit stereotiepe beeld beïnvloeden.",
      vraagtekst:
        "Beredeneer dat de Braziliaanse overheid het stereotiepe beeld kan beïnvloeden dat veel Europeanen vanuit de dimensie natuur van Brazilië hebben.",
      bronnen: [bron("bron11"), bron("bron12")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["verschillende", "landschappen", "natuurgebieden", "beschermt"],
        ["stereotiepe beeld", "tropisch regenwoud", "biodiversiteit", "genuanceerd", "vollediger", "geografischer"]
      ],
      formuleerhint:
        "Wat is precies het stereotiepe beeld dat veel Europeanen van de Braziliaanse natuur hebben (bijv. alleen tropisch regenwoud óf ontbossing), en hoe verandert de overheid dat beeld door nationale parken aan te wijzen?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De Braziliaanse overheid kan verschillende soorten natuurgebieden / landschappen aanwijzen als nationale parken — OF: beschermt natuurgebieden / landschappen door ze aan te wijzen als nationale parken (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat het stereotiepe beeld van Brazilië als land met voornamelijk tropisch regenwoud geografischer / vollediger kan worden — OF: zodat het stereotiepe beeld van Brazilië als land waar de biodiversiteit wordt aangetast, kan worden genuanceerd (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de Braziliaanse overheid [[verschillende soorten landschappen]] aanwijst als nationale parken (zie bron 12), kan het [[stereotiepe beeld]] van Brazilië als land met voornamelijk tropisch regenwoud [[vollediger / geografischer]] worden gemaakt.",
      examentip:
        "Benoem het stereotiepe beeld inhoudelijk (bijv. 'alleen tropisch regenwoud' of 'natuur/biodiversiteit die wordt aangetast') — alleen 'het beeld verandert' is te vaag."
    },
    {
      id: "havo-2026-tv1-vr22",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 11. De Braziliaanse overheid verkoopt rechten aan particuliere bedrijven om de nationale parken te exploiteren.",
      vraagtekst:
        "Geef\n• een voordeel voor de Braziliaanse overheid om de nationale parken door particuliere bedrijven te laten exploiteren;\n• de reden waarom bij het beheer van enkele nationale parken samenwerking op een hoger schaalniveau gewenst is.",
      bronnen: [bron("bron11")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["belastinggeld", "investeren", "verkoop", "exploitatierechten", "geld verdienen"],
        ["grenzen", "andere landen", "internationale afspraken", "buurlanden"]
      ],
      formuleerhint:
        "Kijk bij het tweede punt goed naar de landsgrenzen op de kaart in bron 11 (bijv. Montanhas de Tumucumaque in het noorden).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Voordeel overheid: hoeft niet zelf (met belastinggeld) te investeren in de nationale parken — OF: kan door de verkoop van exploitatierechten geld verdienen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Samenwerking op een hoger schaalniveau: Brazilië heeft nationale parken die grenzen aan andere landen — OF: Brazilië wil internationale afspraken nakomen / maken die de natuur beschermen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Voordeel: de overheid hoeft niet zelf met [[belastinggeld]] te investeren in faciliteiten (en kan geld verdienen door de verkoop van [[exploitatierechten]]).\n• Hoger schaalniveau: sommige nationale parken [[grenzen aan andere landen]] (bron 11), {{zodat}} internationaal samenwerken nodig is.",
      examentip:
        "Gebruik de kaart in bron 11 ook als er staat 'Gebruik bron 11' — de ligging langs de landsgrens is precies het bewijs voor samenwerking op internationaal schaalniveau."
    },
    {
      id: "havo-2026-tv1-vr23",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "De Braziliaanse overheid verkoopt rechten aan particuliere bedrijven om de nationale parken te exploiteren.",
      vraagtekst: "Beredeneer waarom hierbij good governance belangrijk is.",
      bronnen: [bron("bron11")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["corruptie", "primaire doel", "bedrijven", "winst", "inheemse"],
        ["controleert", "transparant", "integer", "afspraken", "handelt"]
      ],
      formuleerhint:
        "Leg eerst het risico uit (corruptie in Brazilië of tegengestelde doelen van bedrijven) en koppel dat aan wat 'good governance' van de overheid vereist.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Er komt in Brazilië corruptie voor — OF: bescherming van natuur en/of inheemse volken is niet altijd het primaire doel van bedrijven (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat het belangrijk is dat de overheid de gemaakte afspraken controleert / transparant en/of integer handelt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} bescherming van de natuur en [[inheemse volken]] niet altijd het primaire doel van bedrijven is (en er in Brazilië [[corruptie]] voorkomt), is [[good governance]] belangrijk {{zodat}} de overheid de afspraken goed controleert en [[transparant / integer]] handelt.",
      examentip:
        "Laat in je antwoord duidelijk zien wat het begrip **good governance** concreet inhoudt (transparant, integer, afspraken handhaven)."
    },
    {
      id: "havo-2026-tv1-vr24",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 1,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "In de nationale parken wonen vaak inheemse gemeenschappen. Deze inheemse gemeenschappen kunnen in het beheer van de nationale parken een waardevolle rol spelen.",
      vraagtekst:
        "Geef aan waarom juist inheemse gemeenschappen een waardevolle rol kunnen spelen in het beheer van de nationale parken.",
      bronnen: [bron("bron11")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [["lokale kennis", "kennis van de natuur", "leven er", "traditionele kennis"]],
      formuleerhint:
        "Houd het kort en krachtig: welk unieke voordeel hebben mensen die al heel lang midden in het park leven?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Inheemse gemeenschappen hebben vaak veel lokale kennis van de natuur (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Inheemse gemeenschappen hebben vaak veel [[lokale kennis]] van de natuur in het park.",
      examentip: "Een 1-puntsvraag mag kort en precies zijn — één heldere zin volstaat."
    },
    {
      id: "havo-2026-tv1-vr25",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Nationale parken in Brazilië",
      vraagnummer: 25,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Het exploiteren van nationale parken in Brazilië kan de natuur in die parken schade toebrengen. Door het verbeteren van de bereikbaarheid van de nationale parken komt ook de natuur buiten die parken onder druk te staan.",
      vraagtekst:
        "Beredeneer waarom door het bereikbaarder maken van nationale parken ook de natuur buiten die parken onder druk komt te staan.",
      bronnen: [bron("bron11")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["wegen", "aangelegd", "infrastructuur"],
        ["toegankelijker", "buiten", "onder druk", "tropisch regenwoud", "ontbossing"]
      ],
      formuleerhint:
        "Welke concrete infrastructuur wordt er aangelegd om parken bereikbaar te maken, en wat gebeurt er met de natuurgebieden waar die verbinding dwars doorheen loopt?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Om de bereikbaarheid van de nationale parken te verbeteren, worden wegen aangelegd (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat ook andere stukken (beschermde) natuur / tropisch regenwoud waar die wegen doorheen gaan toegankelijker worden (en onder druk komen te staan) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Om de bereikbaarheid van de nationale parken te verbeteren, worden [[wegen aangelegd]], {{zodat}} ook andere stukken (beschermde) natuur en [[tropisch regenwoud]] waar die wegen doorheen lopen [[toegankelijker]] worden {{en}} onder druk komen te staan.",
      examentip:
        "Denk concreet vanuit de ruimte: een weg houdt niet op bij de ingang van een park, maar snijdt dwars door het omringende regenwoud."
    },

    // ========================================================================
    // OPGAVE 6 — De Overijsselse Vecht (Domein: Leefomgeving | 8 punten)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr26",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De Overijsselse Vecht",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef ... aan",
      context:
        "Gebruik bron 15 en de kaart Nederland Actueel hoogtebestand in het kaartenkatern. Hieronder staan drie uitspraken over de Vecht.\nUitspraak 1: de Vecht heeft in Duitsland een kleiner verval dan in Nederland.\nUitspraak 2: de Veluwe vormt de waterscheiding tussen de IJssel en de Vecht.\nUitspraak 3: het stroomstelsel van de Vecht is veranderd door menselijk handelen.",
      vraagtekst: "Geef voor elke uitspraak aan of die juist of onjuist is.",
      bronnen: [bron("bron15"), kaartenkatern("kaart Nederland Actueel hoogtebestand (p. 14).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["onjuist"], ["juist"]],
      formuleerhint:
        "Zet 1, 2 en 3 onder elkaar met 'juist' of 'onjuist'. Let in bron 15 op de rechte/gegraven kanalen (Twente-Kanaal) en controleer op kaart p. 14 de hoogteligging van de Veluwe t.o.v. IJssel en Vecht.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Twee juiste antwoorden uit: uitspraak 1 = onjuist, uitspraak 2 = onjuist, uitspraak 3 = juist."
        },
        {
          punten: 1,
          beschrijving:
            "Alle drie juist (3 juist = 2 pt; 2 juist = 1 pt; minder dan 2 juist = 0 pt)."
        }
      ],
      modelantwoord:
        "Uitspraak 1: [[onjuist]]\nUitspraak 2: [[onjuist]]\nUitspraak 3: [[juist]]",
      examentip:
        "Controleer het begrip **verval**: hoogteverschil per kilometer of over een traject. In Duitsland ontspringt de Vecht op 106 m (bron 15), dus het verval is daar groter dan in het vlakke Nederland."
    },
    {
      id: "havo-2026-tv1-vr27",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De Overijsselse Vecht",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 15. Het waterpeil van het IJsselmeer is verhoogd. Dit leidt ook tot een verhoging van het waterpeil in de Vecht.",
      vraagtekst:
        "Geef aan\n• waarom het waterpeil van het IJsselmeer verhoogd is;\n• waardoor een verhoogd waterpeil van het IJsselmeer ook tot een verhoging van het waterpeil in de Vecht leidt.",
      bronnen: [bron("bron15")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["zoetwaterbuffer", "zoetwatervoorraad", "spuien", "waddenzee", "verzilting"],
        ["moeilijker kwijt", "zwarte water", "ketelmeer", "zwarte meer", "ijsselmeer", "mondt"]
      ],
      formuleerhint:
        "Geef eerst één bekende reden waarom Nederland het IJsselmeerpeil verhoogt, en volg daarna op bron 15 waar de Vecht precies in uitmondt.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Reden peilverhoging IJsselmeer: zoetwaterbuffer (voor droge perioden) — OF: spuien op de Waddenzee blijft (ook bij zeespiegelstijging) mogelijk — OF: verzilting tegengaan (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat de Vecht zijn water moeilijker kwijt kan op het Zwarte Water / Ketelmeer / Zwarte Meer / IJsselmeer (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Reden: een verhoogd waterpeil in het IJsselmeer zorgt voor een grotere [[zoetwaterbuffer]] voor droge perioden (ook geldig: [[spuien]] op de Waddenzee blijft mogelijk / [[verzilting]] tegengaan).\n• Gevolg voor de Vecht: {{doordat}} het peil hoger staat, kan de Vecht zijn water moeilijker kwijt op het [[Zwarte Water]] / IJsselmeer (bron 15), {{waardoor}} het peil in de Vecht stijgt.",
      examentip:
        "Noem bij het tweede punt de monding uit bron 15 (Zwarte Water) — dat maakt je uitleg direct concreet."
    },
    {
      id: "havo-2026-tv1-vr28",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De Overijsselse Vecht",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Het verhogen en versterken van de dijken tussen Zwolle en Ommen is niet genoeg om het overstromingsrisico van de Vecht te beperken. Hiervoor zijn ook verder stroomopwaarts in het stroomgebied maatregelen nodig.",
      vraagtekst:
        "Leg uit op welke manier maatregelen die verder stroomopwaarts genomen worden, het overstromingsrisico tussen Zwolle en Ommen kunnen beperken.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron15")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["opslaan", "vasthouden", "retentie", "stroomopwaarts"],
        ["piekafvoer", "versnelde", "verhoogde", "voorkomen", "vertraagt"]
      ],
      formuleerhint:
        "Zet de gevraagde oorzaak-gevolgrelatie expliciet met 'waardoor' of 'doordat': wat moeten de maatregelen stroomopwaarts doen met het water, en wat gebeurt er daardoor met de afvoer bij Zwolle en Ommen?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de maatregelen verder stroomopwaarts moeten gericht zijn op het opslaan / vasthouden van water (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor een verhoogde / versnelde piekafvoer van de Vecht (tussen Zwolle en Ommen) wordt voorkomen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Maatregelen verder stroomopwaarts moeten gericht zijn op het [[opslaan / vasthouden van water]], {{waardoor}} een verhoogde of versnelde [[piekafvoer]] van de Vecht tussen Zwolle en Ommen wordt voorkomen.",
      examentip:
        "Gebruik het klassieke tweetrapspatroon uit 'vasthouden–bergen–afvoeren' met een helder signaalwoord (`waardoor`)."
    },
    {
      id: "havo-2026-tv1-vr29",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De Overijsselse Vecht",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 15 en 16 en het kaartenkatern. Bij het verhogen en versterken van de dijken tussen Zwolle en Ommen werkt het Waterschap Drents-Overijsselse Delta samen met Rijkswaterstaat.",
      vraagtekst:
        "Geef aan\n• waarom ook Rijkswaterstaat invloed moet hebben op het waterbeheer in het beheergebied van de Drents-Overijsselse Delta;\n• waarom het Waterschap Drents-Overijsselse Delta ook op een ander schaalniveau moet samenwerken.",
      bronnen: [bron("bron15"), bron("bron16"), kaartenkatern("overzichtskaart van Nederland (p. 8).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["nationaal", "ijsselmeer", "zoetwatervoorraad", "balgstuw", "rijkswaterstaat"],
        ["provincies", "gemeenten", "duitsland", "ontspringt", "stroomgebied"]
      ],
      formuleerhint:
        "Koppel Rijkswaterstaat aan het nationale belang van het IJsselmeer (bron 15/16) en bekijk op de kaarten welke andere grenzen (provincies, gemeenten of landsgrens met Duitsland!) het stroomgebied doorsnijdt.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Maatregelen in het beheergebied van het Waterschap Drents-Overijsselse Delta hebben invloed op nationaal schaalniveau (zoals de strategische zoetwatervoorraad van het IJsselmeer / de Balgstuw) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Rivieren in het beheergebied stromen door meerdere provincies / gemeenten — OF: het stroomgebied van de Vecht ligt voor een deel in Duitsland / de rivieren ontspringen in Duitsland (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Rijkswaterstaat: maatregelen in het beheergebied hebben invloed op [[nationaal schaalniveau]], zoals de strategische [[zoetwatervoorraad]] van het [[IJsselmeer]] (en de Balgstuw).\n• Ander schaalniveau: het stroomgebied van de Vecht ligt voor een deel in [[Duitsland]] (bron 15) — en de rivieren stromen door meerdere [[provincies / gemeenten]] (bron 16) — {{waardoor}} ook op internationaal of regionaal/lokaal niveau samenwerking nodig is.",
      examentip:
        "Benoem schaalniveaus expliciet (nationaal vs. internationaal/provinciaal/gemeentelijk) om geen twijfel over te laten."
    },

    // ========================================================================
    // OPGAVE 7 — Leefbaarheidsverschillen in Nederland (Leefomgeving | 9 pt)
    // ========================================================================
    {
      id: "havo-2026-tv1-vr30",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Leefbaarheidsverschillen in Nederland",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 17 en 18. Een hoge mate van stedelijkheid kan een positieve invloed hebben op de leefbaarheid. Toch is tussen de kaarten in de bronnen 17 en 18 geen duidelijk verband te zien.",
      vraagtekst:
        "Geef aan\n• op welke manier stedelijkheid de leefbaarheid positief beïnvloedt;\n• waarom er toch geen duidelijk verband tussen de kaarten in de bronnen 17 en 18 te zien is.",
      bronnen: [bron("bron17"), bron("bron18")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["voorzieningen", "grootstedelijk", "positief"],
        ["niet alleen", "andere factoren", "woningvoorraad", "fysieke omgeving", "sociale cohesie", "onveiligheid"]
      ],
      formuleerhint:
        "Gebruik de lijst met vijf leefbaarheidsfactoren uit bron 18: welke factor profiteert van hoge stedelijkheid, en waarom overheerst die niet automatisch het hele kaartbeeld?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In steden zijn veel (grootstedelijke) voorzieningen aanwezig (en dat kan positief bijdragen aan de leefbaarheid) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Leefbaarheid wordt niet alleen bepaald door het voorzieningenniveau / wordt ook bepaald door andere factoren (zoals de woningvoorraad, beleving van de fysieke omgeving, de sociale cohesie en/of de mate van overlast en onveiligheid) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Positieve invloed: in steden zijn veel (grootstedelijke) [[voorzieningen]] aanwezig, {{wat}} positief bijdraagt aan de leefbaarheid.\n• Geen duidelijk verband: uit [[bron 18]] blijkt dat leefbaarheid [[niet alleen]] wordt bepaald door voorzieningen, {{maar}} ook door [[andere factoren]] zoals woningvoorraad, fysieke omgeving, sociale cohesie en overlast/onveiligheid.",
      examentip:
        "Noem bij voorkeur één of twee concrete andere factoren uit bron 18 erbij om je punt direct waterdicht te maken."
    },
    {
      id: "havo-2026-tv1-vr31",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Leefbaarheidsverschillen in Nederland",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Toenemend autogebruik heeft een negatief effect gehad op het voorzieningenniveau in landelijke gebieden.",
      vraagtekst:
        "Beredeneer waarom toenemend autogebruik juist in landelijke gebieden een negatief effect op het voorzieningenniveau gehad heeft.\nGebruik in je redenering een omschrijving van het begrip drempelwaarde.",
      bronnen: [bron("bron17"), bron("bron18")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["auto", "steden", "beter bereikbaar", "stedelijke voorzieningen"],
        ["onvoldoende klanten", "te weinig klanten", "drempelwaarde", "failliet", "verdwijnen", "sluiten"]
      ],
      formuleerhint:
        "Let op de extra opdracht: geef een **omschrijving** van het begrip drempelwaarde (niet alleen het woord zelf noemen!) en koppel het aan wat inwoners van het platteland dankzij de auto doen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Door de auto zijn voorzieningen in de steden voor mensen die in landelijke gebieden wonen beter bereikbaar geworden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat sommige voorzieningen in landelijke gebieden onvoldoende klanten kregen (en failliet gingen) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} voorzieningen in de steden met de [[auto]] beter bereikbaar zijn geworden voor bewoners van landelijke gebieden, kregen sommige winkels en voorzieningen op het platteland [[onvoldoende klanten]] (ze zakten onder het minimale aantal klanten om te blijven bestaan / de [[drempelwaarde]]) {{en}} gingen ze failliet.",
      examentip:
        "Gebruik nooit alleen het woord 'drempelwaarde' — de opdracht vraagt letterlijk om een **omschrijving** ('onvoldoende klanten om te blijven bestaan')."
    },
    {
      id: "havo-2026-tv1-vr32",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Leefbaarheidsverschillen in Nederland",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 18 en de kaart Midden-Nederland in het kaartenkatern. In de gemeenten Velsen, Tiel en Schiedam wordt de leefbaarheid negatief beïnvloed door de mate van overlast en onveiligheid.",
      vraagtekst:
        "Geef aan\n• waardoor de hoge mate van overlast en onveiligheid in deze gemeenten veroorzaakt wordt;\n• waarom deze oorzaak ook een positief effect kan hebben op deze gemeenten.",
      bronnen: [bron("bron18"), kaartenkatern("kaart Midden-Nederland (p. 9).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["industrie", "haventerrein", "industrieterrein", "haven"],
        ["werkgelegenheid", "banen", "werk"]
      ],
      formuleerhint:
        "Zoek Velsen, Tiel en Schiedam op op kaart p. 9 (Midden-Nederland): welk soort terrein zie je direct bij alle drie liggen?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In deze gemeenten liggen grote industrie- en/of haventerreinen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Positief effect: (bedrijven op) industrie- en/of haventerreinen leveren werkgelegenheid op (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Oorzaak: in Velsen, Tiel en Schiedam liggen grote [[industrie- en/of haventerreinen]] (kaart p. 9).\n• Positief effect: de bedrijven op deze terreinen leveren veel [[werkgelegenheid]] op voor de gemeenten.",
      examentip:
        "Bekijk altijd álle genoemde plaatsen op de kaart om de gemeenschappelijke factor te vinden (hier: grote industrie-/haventerreinen)."
    },
    {
      id: "havo-2026-tv1-vr33",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Leefbaarheidsverschillen in Nederland",
      vraagnummer: 33,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 17 en 18. De kaart over de leefbaarheid is samengesteld uit vijf factoren. Uit deze kaart blijkt dat de leefbaarheid op de Waddeneilanden hoger is dan het gemiddelde van Nederland.",
      vraagtekst:
        "Geef\n• de factor die niet bijdraagt aan de hoge leefbaarheid op de Waddeneilanden;\n• een reden waarom de sociale cohesie juist op de Waddeneilanden hoog is;\n• voor nog een andere factor een reden waarom die factor juist op de Waddeneilanden bijdraagt aan de hoge leefbaarheid.",
      bronnen: [bron("bron17"), bron("bron18")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["voorzieningenniveau", "voorzieningen"],
        ["op elkaar aangewezen", "gemeenschappen", "elkaar kent", "sociale cohesie"],
        ["natuurrijk", "natuur", "weinig criminaliteit", "mooie huizen", "geen achterstandswijken"]
      ],
      aanvulling:
        "Opmerking uit het correctievoorschrift: bij het derde punt hoeven de namen van de factoren niet expliciet genoemd te worden.",
      formuleerhint:
        "Beantwoord alle drie de gedachtestreepjes duidelijk apart met behulp van het lijstje uit bron 18.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "Het (lage) voorzieningenniveau."
        },
        {
          punten: 1,
          beschrijving:
            "Reden hoge sociale cohesie: bewoners van de Waddeneilanden zijn meer op elkaar aangewezen — OF: wonen in gemeenschappen waar men elkaar kent (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Reden andere factor: de Waddeneilanden bieden een natuurrijke leefomgeving (fysieke omgeving) — OF: weinig criminaliteit (overlast/onveiligheid) — OF: mooie huizen / geen achterstandswijken (woningvoorraad) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Factor die niet bijdraagt: het (lage) [[voorzieningenniveau]].\n• Reden hoge sociale cohesie: eilandbewoners zijn meer [[op elkaar aangewezen]] en wonen in kleine gemeenschappen waar men elkaar kent.\n• Andere factor (fysieke omgeving): de Waddeneilanden bieden een [[natuurrijke leefomgeving]] (ook geldig: [[weinig criminaliteit]] of [[mooie huizen]] / geen achterstandswijken).",
      examentip:
        "Bij een 3-puntsvraag met drie gedachtestreepjes schrijf je altijd precies drie korte, losse punten onder elkaar zodat je niets overslaat."
    },

    // ========================================================================
    // CE HAVO 2026 TIJDVAK 2 (HA-0131-a-26-2) — 32 vragen, 66 punten
    // ========================================================================

    // OPGAVE 1 — Chili, Filipijnen en Spanje (Domein: Wereld | 8 punten)
    {
      id: "havo-2026-tv2-vr01",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Chili, Filipijnen en Spanje",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Kolonialisme speelde een belangrijke rol bij de verspreiding van culturele verschijnselen over de wereld.",
      vraagtekst:
        "Geef twee andere manieren waarop culturele verschijnselen tegenwoordig over de wereld verspreid worden.",
      bronnen: [bron2026tv2("bron1")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["handel", "handelscontacten", "migratie", "toerisme"],
        ["media", "sociale media", "internet", "militaire verovering", "veroveringen"]
      ],
      formuleerhint:
        "Noem precies twee andere vormen van verspreiding dan kolonialisme (denk aan mensen, goederen of informatie die grenzen oversteken).",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste manier uit: handelscontacten / migratie / militaire veroveringen / (sociale) media." },
        { punten: 1, beschrijving: "Tweede juiste (andere) manier uit dezelfde lijst (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "1. Via [[handelscontacten]] (of [[migratie]]).\n2. Via [[(sociale) media]] (ook geldig: [[militaire veroveringen]]).",
      examentip: "Geef niet meer dan twee voorbeelden — alleen de eerste twee worden beoordeeld."
    },
    {
      id: "havo-2026-tv2-vr02",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Chili, Filipijnen en Spanje",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 1 en 2. Chili was voor Spanje een exploitatiekolonie én een vestigingskolonie. Filipijnen was wel een Spaanse kolonie, maar de Spanjaarden hebben zich er nooit op grote schaal gevestigd.",
      vraagtekst:
        "Geef\n• met bron 1 een reden waarom de Spanjaarden zich nooit op grote schaal in Filipijnen gevestigd hebben;\n• met bron 2 een cultureel verschil dat daardoor tussen Chili en Filipijnen ontstaan is.",
      bronnen: [bron2026tv2("bron1"), bron2026tv2("bron2")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["afgelegen", "ver weg", "eiland", "eilandengroep", "eilandstructuur", "moeilijk te besturen"],
        ["landstaal", "taal", "spaans", "filipijns"]
      ],
      formuleerhint:
        "Kijk voor de eerste stip naar de ligging en vorm van de Filipijnen in bron 1. Kijk voor de tweede stip naar een culturele rij (taal/religie) in bron 2 en benoem beide landen.",
      scorepunten: [
        { punten: 1, beschrijving: "Filipijnen heeft een afgelegen ligging ten opzichte van ander Spaans (koloniaal) grondgebied / is door de eilandstructuur moeilijk te besturen (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "De landstaal in Chili is Spaans (geworden) en in Filipijnen is die Filipijns (gebleven) (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Reden (bron 1): Filipijnen had een [[afgelegen ligging]] t.o.v. ander Spaans koloniaal grondgebied {{en}} was door de [[eilandstructuur]] moeilijk te besturen.\n• Cultureel verschil (bron 2): in Chili is de [[landstaal]] [[Spaans]] geworden, {{terwijl}} die in Filipijnen [[Filipijns]] is gebleven.",
      examentip: "Benoem bij het culturele verschil duidelijk beide landen (Chili én Filipijnen) en niet alleen één van beide."
    },
    {
      id: "havo-2026-tv2-vr03",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Chili, Filipijnen en Spanje",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 2. Op mondiale schaal bestaat een algemeen verband tussen de samenstelling van de beroepsbevolking en de verstedelijkingsgraad.",
      vraagtekst:
        "Geef\n• het algemene verband tussen de samenstelling van de beroepsbevolking en de verstedelijkingsgraad;\n• met bron 2 een uitzondering op dit algemene verband.",
      bronnen: [bron2026tv2("bron2")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["hoe meer", "hoe minder", "verstedelijkingsgraad", "industrie", "diensten", "landbouw"],
        ["chili", "spanje", "88%", "81,6%", "6,3%", "3,8%"]
      ],
      formuleerhint:
        "Formuleer het verband als 'hoe ..., hoe ...' en vergelijk daarna de cijfers van Chili en Spanje in bron 2 met elkaar.",
      scorepunten: [
        { punten: 1, beschrijving: "Hoe meer werkenden in de industrie / dienstensector, hoe hoger de verstedelijkingsgraad — OF: hoe minder werkenden in de landbouw, hoe hoger de verstedelijkingsgraad (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Chili heeft een hogere verstedelijkingsgraad dan Spanje, maar er werken in Chili relatief meer mensen in de landbouw dan in Spanje (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Algemeen verband: {{hoe meer}} mensen werken in de [[industrie / dienstensector]] (en hoe minder in de landbouw), {{hoe hoger}} de [[verstedelijkingsgraad]].\n• Uitzondering (bron 2): [[Chili]] heeft een hogere verstedelijkingsgraad (88%) {{dan}} [[Spanje]] (81,6%), {{maar}} er werken in Chili relatief meer mensen in de landbouw (6,3% tegenover 3,8%).",
      examentip: "Onderbouw de uitzondering in bron 2 bij voorkeur met exacte percentages uit de tabel."
    },
    {
      id: "havo-2026-tv2-vr04",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Chili, Filipijnen en Spanje",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 2 en 3. Westerse bedrijven willen investeren in de arbeidsintensieve industrie.\nStelling: het is voor westerse bedrijven gunstiger om deze investeringen in Filipijnen te doen dan in Chili.",
      vraagtekst:
        "Geef met een gegeven uit de bronnen een argument voor de stelling\n• vanuit de economische dimensie;\n• vanuit de demografische dimensie.",
      bronnen: [bron2026tv2("bron2"), bron2026tv2("bron3")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["bbp", "lonen", "lager", "3.804", "3804", "17.067", "17067"],
        ["beroepsbevolking", "jong", "jongere", "grotere", "inwoners", "piramide", "115"]
      ],
      formuleerhint:
        "Vergelijk Filipijnen én Chili op een economisch kenmerk in bron 2 en een demografisch kenmerk in bron 2/3.",
      scorepunten: [
        { punten: 1, beschrijving: "Economische dimensie: in Filipijnen is het bbp per inwoner / zijn de lonen lager dan in Chili (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Demografische dimensie: Filipijnen heeft een grotere beroepsbevolking / een relatief jongere bevolking dan Chili (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Economisch (bron 2): in Filipijnen is het [[bbp per inwoner]] ($ 3.804) veel {{lager dan}} in Chili ($ 17.067), {{waardoor}} de lonen lager zijn.\n• Demografisch (bron 2/3): Filipijnen heeft een grotere [[beroepsbevolking]] (115,8 mln inw.) en een relatief [[jongere bevolking]] (piramidevorm) {{dan}} Chili.",
      examentip: "Gebruik vergelijkende woorden ('lager dan', 'groter/jonger dan') en noem een concreet getal uit bron 2."
    },

    // OPGAVE 2 — De geografie van steenkool (Domein: Wereld | 8 punten)
    {
      id: "havo-2026-tv2-vr05",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De geografie van steenkool",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Tot welke",
      context: "Gebruik bron 4.",
      vraagtekst: "Tot welke hoofdgroep van gesteenten behoort steenkool?",
      bronnen: [bron2026tv2("bron4")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [["sedimentgesteente", "sedimentgesteenten", "afzettingsgesteente"]],
      formuleerhint: "Kies uit de drie hoofdgroepen: stollingsgesteenten, sedimentgesteenten of metamorfe gesteenten.",
      scorepunten: [{ punten: 1, beschrijving: "Sedimentgesteenten." }],
      modelantwoord: "[[Sedimentgesteenten]].",
      examentip: "In bron 4 staat 'afzettingen van zand en klei bedekten het veen' — een directe aanwijzing voor sedimentgesteente."
    },
    {
      id: "havo-2026-tv2-vr06",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De geografie van steenkool",
      vraagnummer: 6,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik bron 4. Het gebruik van steenkool heeft het globaliseringsproces versneld.",
      vraagtekst: "Beredeneer waarom het gebruik van steenkool het globaliseringsproces versneld heeft.",
      bronnen: [bron2026tv2("bron4")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["stoomschepen", "stoomtreinen", "stoommachine", "vervoer", "transport"],
        ["sneller", "grootschaliger", "mondiaal", "grondstoffen", "goederen", "producten", "verspreid"]
      ],
      formuleerhint:
        "Koppel de 'stoommachines' uit bron 4 aan concreet vervoer over land en zee, en leg daarna uit welk effect dat had op wereldhandel/verspreiding.",
      scorepunten: [
        { punten: 1, beschrijving: "Steenkool maakte de ontwikkeling van stoomschepen / stoomtreinen mogelijk (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Zodat grondstoffen / goederen / producten sneller / grootschaliger (mondiaal) verspreid konden worden (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "{{Doordat}} steenkool de ontwikkeling van [[stoomschepen]] en [[stoomtreinen]] mogelijk maakte (bron 4), konden grondstoffen, goederen en producten veel [[sneller en grootschaliger]] over de wereld worden vervoerd, {{wat}} het globaliseringsproces versnelde.",
      examentip: "Sla de transportstap (stoomschepen / stoomtreinen) niet over!"
    },
    {
      id: "havo-2026-tv2-vr07",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De geografie van steenkool",
      vraagnummer: 7,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 3,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 5 en 6. De handelsstromen van steenkool wijken af van de traditionele handelsstromen in het centrum-periferiepatroon.",
      vraagtekst:
        "Geef aan\n• waaruit blijkt dat Australië van het traditionele centrum-periferiepatroon afwijkt;\n• waarom de vraag naar steenkool in China groot is;\n• waarom de vraag naar steenkool in Europa daalt.",
      bronnen: [bron2026tv2("bron5"), bron2026tv2("bron6")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["australi", "exporteert", "grondstof", "steenkool", "periferie", "centrumland"],
        ["china", "geindustrialiseerd", "geïndustrialiseerd", "inwoners", "vraag naar energie", "industrie"],
        ["europa", "duurza", "aardgas", "vervangen"]
      ],
      formuleerhint:
        "Werk de drie gedachtestreepjes puntsgewijs af: kijk bij Australië in bron 6 naar het exportgetal (344 mln ton), bij China naar industrie/inwonersaantal, en bij Europa naar de energietransitie.",
      scorepunten: [
        { punten: 1, beschrijving: "Australië exporteert als centrumland vooral steenkool / een grondstof (waaruit blijkt dat het kenmerken van een land uit de periferie heeft) (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "China is sterk geïndustrialiseerd (zodat de vraag naar energie groot is) — OF: China heeft zeer veel inwoners (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "In Europa wordt steeds meer elektriciteit opgewekt met duurzame vormen van energie — OF: steenkool wordt vervangen door aardgas (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Australië: als [[centrumland]] exporteert Australië vooral een [[grondstof]] (344 mln ton steenkool, bron 6), {{wat}} normaal een kenmerk van de [[periferie]] is.\n• China: het land is sterk [[geïndustrialiseerd]] (en heeft zeer veel inwoners), {{waardoor}} de energievraag groot is.\n• Europa: steeds meer elektriciteit wordt [[duurzaam]] opgewekt (of steenkool wordt vervangen door [[aardgas]]).",
      examentip: "Bij een 3-puntsvraag met drie bullets geef je steeds een apart, scherp punt."
    },
    {
      id: "havo-2026-tv2-vr08",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De geografie van steenkool",
      vraagnummer: 8,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Geef",
      context:
        "Bij de verbranding van steenkool komt koolstofdioxide vrij. Tijdens de klimaatconferentie in Glasgow in 2021 wilden landen daarom afspreken om het steenkoolgebruik af te bouwen. De Indiase klimaatminister had bezwaar en stelde het volgende: ‘Opkomende landen moeten het recht hebben op het gebruik van fossiele brandstoffen’.",
      vraagtekst:
        "Geef\n• een argument vóór de stelling van de Indiase klimaatminister;\n• een argument tegen de stelling van de Indiase klimaatminister.",
      bronnen: [bron2026tv2("bron4"), bron2026tv2("bron5")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["financieel", "duurzaam", "goedkoop", "ontwikkeling", "centrumlanden", "welvaart"],
        ["mondiaal probleem", "broeikasgas", "samen", "afgewenteld in tijd", "toekomstige generaties"]
      ],
      formuleerhint:
        "Geef één eerlijkheids-/ontwikkelingsargument vóór opkomende landen en één klimaat-/verantwoordelijkheidsargument tegen.",
      scorepunten: [
        { punten: 1, beschrijving: "Argument vóór: ontwikkelingslanden hebben niet de (financiële) mogelijkheden voor duurzame energiebronnen — OF: fossiel is relatief goedkoop en nodig voor ontwikkeling — OF: veel centrumlanden hebben hun welvaart te danken aan decennialang fossiel gebruik." },
        { punten: 1, beschrijving: "Argument tegen: de uitstoot van broeikasgassen is een mondiaal probleem dat alleen door alle landen samen kan worden gestopt — OF: door fossiel te blijven gebruiken worden gevolgen afgewenteld in tijd." }
      ],
      modelantwoord:
        "• Vóór: fossiele brandstoffen zijn relatief [[goedkoop]] (en veel centrumlanden hebben hun eigen welvaart ook aan fossiele brandstoffen te danken).\n• Tegen: de uitstoot van [[broeikasgassen]] is een [[mondiaal probleem]] dat alleen samen kan worden gestopt (anders worden de gevolgen [[afgewenteld in tijd]]).",
      examentip: "Het begrip 'afwentelen in tijd' is een sterk examengericht aardrijkskundig begrip bij klimaatvraagstukken."
    },

    // OPGAVE 3 — Mawson Peak op Heard Island (Domein: Aarde | 8 punten)
    {
      id: "havo-2026-tv2-vr09",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Mawson Peak op Heard Island",
      vraagnummer: 9,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 7 en het kaartenkatern. In het zuiden van de Indische Oceaan liggen twee tektonische ruggen: de Zuidoost-Indische rug en de Kerguelenrug.",
      vraagtekst:
        "Geef aan waardoor\n• de Zuidoost-Indische rug ontstaan is;\n• de Kerguelenrug ontstaan is.",
      bronnen: [bron2026tv2("bron7"), kaartenkatern2026tv2("kaart Aarde Platentektoniek (p. 10).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["divergentie", "divergente", "uit elkaar", "antarctische", "australische"],
        ["hotspot", "mantelpluim"]
      ],
      formuleerhint:
        "Vergelijk op kaart p. 10 (Aarde Platentektoniek) of beide ruggen wel of niet precies op een plaatgrens liggen.",
      scorepunten: [
        { punten: 1, beschrijving: "De Zuidoost-Indische rug is ontstaan door divergentie (van de Antarctische plaat en de Indisch-Australische plaat) (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "De Kerguelenrug is ontstaan door een hotspot / mantelpluim (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• De Zuidoost-Indische rug is ontstaan door [[divergentie]] van de Antarctische plaat en de Indisch-Australische plaat (kaart p. 10).\n• De Kerguelenrug ligt midden op een plaat en is ontstaan door een [[hotspot]] / [[mantelpluim]].",
      examentip: "Vulkaanruggen midden op een oceanische plaat wijzen bijna altijd op een hotspot / mantelpluim."
    },
    {
      id: "havo-2026-tv2-vr10",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Mawson Peak op Heard Island",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 7 en 8.\nMawson Peak bestaat voornamelijk uit … a … (basalt / graniet).\nDit is een … b … (metamorf gesteente / stollingsgesteente).\nDe lava uit Mawson Peak heeft een … c … (hoge / lage) viscositeit.",
      vraagtekst: "Noteer de letters a tot en met c op je antwoordblad.\nSchrijf achter elke letter het juiste antwoord.",
      bronnen: [bron2026tv2("bron7"), bron2026tv2("bron8")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["basalt"], ["stollingsgesteente"], ["lage"]],
      formuleerhint:
        "Let in bron 7 op 'langzaam bewegende lavastromen met weinig of geen explosies' en in bron 8 op de brede, glooiende vorm van Mawson Peak (schildvulkaan!).",
      scorepunten: [
        { punten: 1, beschrijving: "Twee juiste antwoorden uit: a = basalt, b = stollingsgesteente, c = lage." },
        { punten: 1, beschrijving: "Alle drie juist (3 juist = 2 pt; 2 juist = 1 pt; minder dan 2 juist = 0 pt)." }
      ],
      modelantwoord: "a: [[basalt]]\nb: [[stollingsgesteente]]\nc: [[lage]]",
      examentip: "Onthoud: lage viscositeit = dunvloeibaar = basaltische lava = weinig explosief = brede vulkaan."
    },
    {
      id: "havo-2026-tv2-vr11",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Mawson Peak op Heard Island",
      vraagnummer: 11,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 7 en 8 en het kaartenkatern. Heard Island ligt op 53° zuiderbreedte. De Nederlandse Waddeneilanden liggen op 53° noorderbreedte. Ondanks de ligging op dezelfde breedtegraad verschillen de klimaten in deze gebieden van elkaar.",
      vraagtekst:
        "Geef aan\n• welk klimaat Heard Island heeft én welk klimaat de Nederlandse Waddeneilanden hebben;\n• waardoor dit verschil in klimaat ontstaat.",
      bronnen: [bron2026tv2("bron7"), bron2026tv2("bron8"), kaartenkatern2026tv2("kaart Aarde Klimaatgebieden / Zeestromen (p. 11).")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["toendra", "e-klimaat", "poolklimaat", "zeeklimaat", "cf-klimaat"],
        ["koude zeestroom", "warme zeestroom", "zuidpool", "zuidwesten", "wind"]
      ],
      aanvulling:
        "Opmerking uit het correctievoorschrift: aan een antwoord dat ingaat op het verschil in hoogte mag geen scorepunt toegekend worden.",
      formuleerhint:
        "Check op kaart p. 11 (Klimaatgebieden / Zeestromen) voor allebei het klimaat én de kleur van de zeestroom / overheersende windrichting.",
      scorepunten: [
        { punten: 1, beschrijving: "Heard Island heeft een toendraklimaat / E-klimaat / poolklimaat én de Nederlandse Waddeneilanden hebben een gematigd zeeklimaat / Cf-klimaat." },
        { punten: 1, beschrijving: "Heard Island staat onder invloed van een koude zeestroom en de Waddeneilanden van een warme zeestroom — OF: bij Heard Island waait vooral wind uit het (koude) zuidpoolgebied en bij de Waddeneilanden uit het (warme) zuidwesten." }
      ],
      modelantwoord:
        "• Klimaten: Heard Island heeft een [[toendraklimaat (E-klimaat)]], {{terwijl}} de Nederlandse Waddeneilanden een [[gematigd zeeklimaat (Cf-klimaat)]] hebben.\n• Oorzaak: Heard Island staat onder invloed van een [[koude zeestroom]], {{terwijl}} de Waddeneilanden onder invloed staan van een [[warme zeestroom]] (kaart p. 11).",
      examentip: "Ga hier NIET in op de hoogte — volgens het correctievoorschrift levert dat 0 punten op!"
    },
    {
      id: "havo-2026-tv2-vr12",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Mawson Peak op Heard Island",
      vraagnummer: 12,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 8. Gesteenten op Heard Island worden vooral afgebroken door fysische verwering.",
      vraagtekst:
        "Beschrijf in twee stappen op welke manier fysische verwering bijdraagt aan de afbraak van gesteenten op Heard Island.\nBegin je beschrijving met een kenmerk van het klimaat op Heard Island.",
      bronnen: [bron2026tv2("bron8")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["vriespunt", "laag", "koud", "schommelt rond"],
        ["bevriest", "uitzet", "krimpt", "spleten", "barsten"]
      ],
      formuleerhint:
        "Begin echt met het temperatuurkenmerk van het klimaat en beschrijf daarna wat er met water (of gesteente zelf) gebeurt waardoor het gesteente breekt.",
      scorepunten: [
        { punten: 1, beschrijving: "De temperatuur op Heard Island is laag / schommelt rond het vriespunt (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Waardoor het gesteente krimpt en uitzet / het water in het gesteente bevriest en uitzet (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "1. De [[temperatuur]] op Heard Island is laag en [[schommelt rond het vriespunt]].\n2. {{Waardoor}} water in spleten van het gesteente steeds [[bevriest en uitzet]] (of het gesteente krimpt en uitzet), zodat het gesteente afbreekt.",
      examentip: "Bij vorstverwering zijn beide schakels nodig: rond het vriespunt schommelen → bevriezen/uitzetten."
    },

    // OPGAVE 4 — De Namib-woestijn in het zuiden van Afrika (Aarde | 8 pt)
    {
      id: "havo-2026-tv2-vr13",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · De Namib-woestijn in het zuiden van Afrika",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 9 en de kaart Aarde Klimaatgebieden en zeestromen in het kaartenkatern. De Namib-woestijn staat permanent onder invloed van een hogedrukgebied.",
      vraagtekst: "Geef twee oorzaken van de aanwezigheid van een permanent hogedrukgebied.",
      bronnen: [bron2026tv2("bron9"), kaartenkatern2026tv2("kaart Aarde Klimaatgebieden / Zeestromen (p. 11).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["23", "steenbokskeerkring", "breedteligging", "subtropisch"],
        ["koude zeestroom", "benguela", "voor de kust"]
      ],
      formuleerhint:
        "Kijk naar zowel de breedtegraad waarop de Namib ligt als de gekleurde pijl langs de Atlantische kust op kaart p. 11.",
      scorepunten: [
        { punten: 1, beschrijving: "Breedteligging rond 23° zuiderbreedte / ligging op de Steenbokskeerkring." },
        { punten: 1, beschrijving: "Voor de kust ligt een koude zeestroom." }
      ],
      modelantwoord:
        "1. De ligging rond [[23° Z.B.]] / op de [[Steenbokskeerkring]] (subtropisch hogedrukgebied).\n2. Voor de kust stroomt een [[koude zeestroom]] (kaart p. 11).",
      examentip: "Bij een 2-puntsvraag naar 'twee oorzaken' zet je ze kort en gescheiden onder elkaar."
    },
    {
      id: "havo-2026-tv2-vr14",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · De Namib-woestijn in het zuiden van Afrika",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 9 en 10 en de kaart Aarde Klimaatgebieden en zeestromen in het kaartenkatern. De klimaatdiagrammen uit bron 10 horen in willekeurige volgorde bij de steden Harare, Johannesburg, Kaapstad en Walvisbaai (zie bron 9).",
      vraagtekst:
        "Noteer de steden Harare, Johannesburg, Kaapstad en Walvisbaai onder elkaar op je antwoordblad.\nSchrijf achter elke stad de letter van het bijbehorende klimaatdiagram.",
      bronnen: [bron2026tv2("bron9"), bron2026tv2("bron10"), kaartenkatern2026tv2("kaart Aarde Klimaatgebieden / Zeestromen (p. 11).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["harare b", "harare - b"], ["johannesburg a", "johannesburg - a"], ["kaapstad d", "kaapstad - d"], ["walvisbaai c", "walvisbaai - c"]],
      aanvulling:
        "Officiële CvTE-aanvulling (HA-0131-a-26-2-c-A1): de scoreverdeling is aangepast naar 4 juist = 2 pt, 2 of 3 juist = 1 pt, minder dan 2 juist = 0 pt (in het oorspronkelijke correctievoorschrift was dat 3 juist = 1 pt).",
      formuleerhint:
        "Gebruik twee makkelijke ankers in bron 10: welk diagram heeft vrijwel 0 mm neerslag (Walvisbaai) en welk diagram heeft regen in de zuidelijke winter jun–aug (Kaapstad, mediterraan)?",
      scorepunten: [
        { punten: 1, beschrijving: "Twee of drie juiste antwoorden uit: Harare - b, Johannesburg - a, Kaapstad - d, Walvisbaai - c (conform CvTE-aanvulling HA-0131-a-26-2-c-A1)." },
        { punten: 1, beschrijving: "Alle vier juist (4 juist = 2 pt; 2 of 3 juist = 1 pt; minder dan 2 juist = 0 pt)." }
      ],
      modelantwoord: "Harare: [[b]]\nJohannesburg: [[a]]\nKaapstad: [[d]]\nWalvisbaai: [[c]]",
      examentip: "Vergelijk bij Harare en Johannesburg vooral de hoogte en temperatuur: Harare ligt dichter bij de evenaar (warmer en meer zomerregen)."
    },
    {
      id: "havo-2026-tv2-vr15",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · De Namib-woestijn in het zuiden van Afrika",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 9 en 11. Het ontstaan van de Namibische Zandzee is in vijf stappen te beschrijven. De stappen staan hieronder in willekeurige volgorde.\na De Oranjerivier transporteert zand naar de kust.\nb Exogene krachten breken gesteenten af in het binnenland.\nc Golf- en getijdenwerking leggen zand op het strand.\nd Het zand wordt door zeestromen verplaatst.\ne Wind blaast het zand op tot duinen.",
      vraagtekst: "Noteer op je antwoordblad de vijf stappen van het ontstaan van de Namibische Zandzee in de juiste volgorde.",
      bronnen: [bron2026tv2("bron9"), bron2026tv2("bron11")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [["b - a - d - c - e", "b a d c e", "b-a-d-c-e", "badce"]],
      aanvulling:
        "Opmerking uit het correctievoorschrift: als door het weglaten van één foutief geplaatste letter een verder complete en foutloze reeks ontstaat, 1 scorepunt toekennen.",
      formuleerhint:
        "Volg een zandkorrel letterlijk van binnenland → rivier → zee → strand → duinen.",
      scorepunten: [
        { punten: 1, beschrijving: "Volgorde klopt op één foutief geplaatste letter na (door weglaten van die letter ontstaat een foutloze reeks van 4 letters)." },
        { punten: 1, beschrijving: "Volledig juiste volgorde: b - a - d - c - e." }
      ],
      modelantwoord: "[[b - a - d - c - e]]",
      examentip: "Controleer altijd of elke stap logisch overgaat naar de volgende (binnenland → rivier → zeestroom → strand → duin)."
    },
    {
      id: "havo-2026-tv2-vr16",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · De Namib-woestijn in het zuiden van Afrika",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 11. Honderden jaren geleden stond er water in de Sossusvlei. Dat is in het huidige landschap nog steeds te zien.",
      vraagtekst: "Geef met bron 11 twee aanwijzingen waaruit blijkt dat in de Sossusvlei water stond.",
      bronnen: [bron2026tv2("bron11")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["bomen", "dode bomen"],
        ["vlak", "vlakte", "zoutpan", "verzilt", "wit", "kleivlakte"]
      ],
      formuleerhint:
        "Kijk goed naar de onderste foto van bron 11: welke kleur/vorm heeft de bodem en wat staat er midden op die bodem?",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste aanwijzing uit: in de vallei staan (dode) bomen; de Sossusvlei is (een) vlak(te); de vallei is verzilt / een (witte) zoutpan." },
        { punten: 1, beschrijving: "Tweede juiste (andere) aanwijzing uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. In de vallei staan [[(dode) bomen]] (bron 11).\n2. De Sossusvlei is een [[(witte) zoutpan]] / verzilte bodem (ook geldig: het is een vlakte).",
      examentip: "Beschrijf precies wat je zíét op de foto — blijf feitelijk en concreet."
    },

    // OPGAVE 5 — Brasília, de hoofdstad van Brazilië (Gebieden | 8 pt)
    {
      id: "havo-2026-tv2-vr17",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Brasília, de hoofdstad van Brazilië",
      vraagnummer: 17,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Tussen 1763 en 1960 was Rio de Janeiro de hoofdstad van Brazilië. In 1960 besloot de Braziliaanse regering landinwaarts een nieuwe hoofdstad te bouwen: Brasília.",
      vraagtekst:
        "Geef aan welke doelen de toenmalige regering van Brazilië had om landinwaarts een nieuwe hoofdstad te bouwen\n• vanuit de economische dimensie;\n• vanuit de politieke dimensie.",
      bronnen: [bron2026tv2("bron12")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["binnenland", "economisch", "ontwikkeling", "stimuleren"],
        ["eenheid", "kuststeden", "macht", "kolonia", "keizerlijk", "centraal"]
      ],
      formuleerhint:
        "Houd de twee dimensies scherp uit elkaar: waarom landinwaarts voor de economie, en waarom voor bestuur/macht/identiteit van het land?",
      scorepunten: [
        { punten: 1, beschrijving: "Economische dimensie: de (economische) ontwikkeling van het binnenland van Brazilië stimuleren (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Politieke dimensie: een centraal gelegen hoofdstad versterkt de eenheid — OF: voorkomen dat de macht te veel bij de kuststeden ligt — OF: loskomen van de koloniale / keizerlijke hoofdstad." }
      ],
      modelantwoord:
        "• Economisch: de (economische) ontwikkeling van het [[binnenland]] stimuleren.\n• Politiek: een centraal gelegen hoofdstad versterkt de [[eenheid]] van het land (ook geldig: [[macht]] weghalen bij de kuststeden of loskomen van de [[koloniale]] hoofdstad).",
      examentip: "Gebruik steeds het exacte label van de dimensie in je antwoord."
    },
    {
      id: "havo-2026-tv2-vr18",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Brasília, de hoofdstad van Brazilië",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 12 en 13. In Brazilië is sprake van ongelijkheid op verschillende schaalniveaus.",
      vraagtekst:
        "Geef\n• met bron 12 een aanwijzing dat binnen Brasília sprake is van ongelijkheid;\n• met bron 13 aan waardoor er ook op een hoger schaalniveau sprake is van ongelijkheid.\n• een reden waarom de Gini-coëfficiënt juist in Brasília hoog is.",
      bronnen: [bron2026tv2("bron12"), bron2026tv2("bron13")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["favela", "middenklasse", "hoge klasse", "lage klasse"],
        ["brp", "deelstaten", "groot verschil"],
        ["overheidsbanen", "goedbetaald", "laagbetaald", "banen"]
      ],
      formuleerhint:
        "Werk de drie schaalniveaus/punten puntsgewijs af: legenda bron 12 (wijken in de stad), kaart bron 13 (deelstaten) en het contrast in werk/inkomen in de hoofdstad.",
      scorepunten: [
        { punten: 1, beschrijving: "Binnen Brasília liggen zowel favela’s als middenklasse (of hoge klasse) woonwijken (bron 12) (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Er bestaat een groot verschil tussen het brp (per inwoner) van de deelstaten in Brazilië (bron 13) (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "In Brasília zijn naast goedbetaalde overheidsbanen ook laagbetaalde banen (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Binnen Brasília (bron 12): er liggen zowel [[favela’s]] als [[middenklasse-/hogeklassewoonwijken]].\n• Hoger schaalniveau (bron 13): er bestaat een groot verschil tussen het [[brp]] per inwoner van de Braziliaanse [[deelstaten]].\n• Hoge Gini-coëfficiënt: in Brasília zijn naast [[goedbetaalde overheidsbanen]] ook veel [[laagbetaalde banen]].",
      examentip: "De Gini-coëfficiënt meet **inkomensongelijkheid** — dus je moet zowel rijke als arme inkomensgroepen noemen."
    },
    {
      id: "havo-2026-tv2-vr19",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Brasília, de hoofdstad van Brazilië",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 14. Het is lastig om in favela’s betrouwbare demografische gegevens te verzamelen, maar in Sol Nascente wilden veel inwoners graag meewerken aan de volkstelling van het IBGE. Meedoen aan de volkstelling werd gezien als een manier om de wijk verder te ontwikkelen.",
      vraagtekst: "Beredeneer waarom het in favela’s lastig is om betrouwbare demografische gegevens te verzamelen.",
      bronnen: [bron2026tv2("bron14")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["zelfbouwwijk", "zonder toestemming", "vergunning", "illegaal", "informeel"],
        ["registreren", "onduidelijk", "hoeveel personen", "adres", "ingeschreven"]
      ],
      formuleerhint:
        "Begin bij het soort wijk dat een favela is (illegaal/zelfbouw zonder vergunning) en leg uit welk gevolg dat heeft voor de inschrijving van inwoners.",
      scorepunten: [
        { punten: 1, beschrijving: "Favela’s zijn zelfbouwwijken / wijken waar vaak (noodgedwongen) zonder toestemming en/of vergunningen wordt gebouwd (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Zodat het voor inwoners niet altijd mogelijk is om zich te registreren / niet altijd duidelijk is hoeveel personen in een huis wonen (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "Favela’s zijn [[zelfbouwwijken]] waar vaak zonder toestemming of [[vergunningen]] wordt gebouwd, {{zodat}} het voor inwoners niet altijd mogelijk is om zich te [[registreren]] {{en}} niet duidelijk is hoeveel mensen er wonen.",
      examentip: "Maak ook de schakel naar registratie/aantal bewoners expliciet."
    },
    {
      id: "havo-2026-tv2-vr20",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Brasília, de hoofdstad van Brazilië",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 1,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 14. In Sol Nascente wilden veel inwoners graag meewerken aan de volkstelling van het IBGE.",
      vraagtekst: "Geef een reden waarom inwoners de volkstelling zagen als een manier om de wijk verder te ontwikkelen.",
      bronnen: [bron2026tv2("bron14")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [["voorzieningen", "overheid", "legaliseren", "erkenning", "registratie"]],
      formuleerhint: "Wat kan de overheid makkelijker besluiten of aanleggen zodra de inwoners officieel geteld zijn?",
      scorepunten: [
        { punten: 1, beschrijving: "Officiële registratie kan de noodzaak voor de aanleg van (meer) voorzieningen bij de overheid kenbaar maken — OF: kan een eerste stap zijn in het legaliseren van de wijk (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "Officiële [[registratie]] maakt bij de overheid duidelijk hoeveel [[voorzieningen]] er nodig zijn (ook geldig: een eerste stap naar het [[legaliseren]] van de wijk).",
      examentip: "Eén concrete, goed geformuleerde reden is genoeg voor dit punt."
    },

    // OPGAVE 6 — Mangroven in Brazilië (Gebieden | 8 pt)
    {
      id: "havo-2026-tv2-vr21",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Mangroven in Brazilië",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 15 tot en met 17. Door zeespiegelstijging neemt erosie van de kust toe. Mangroven beschermen de kust tegen erosie.",
      vraagtekst: "Geef twee manieren waarop mangroven de kust beschermen tegen erosie.",
      bronnen: [bron2026tv2("bron15"), bron2026tv2("bron16"), bron2026tv2("bron17")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["sediment", "vasthouden", "wortels"],
        ["stroomsnelheid", "remmen", "golven", "afremmen"]
      ],
      formuleerhint: "Kijk naar de bovengrondse wortelstelsels op de foto's in bron 15: wat doen ze met de bodem/slib én met de kracht van het water?",
      scorepunten: [
        { punten: 1, beschrijving: "De wortels van de mangroven houden sediment vast." },
        { punten: 1, beschrijving: "De wortels van de mangroven remmen de stroomsnelheid van het water." }
      ],
      modelantwoord:
        "1. De [[wortels]] van de mangroven houden [[sediment]] vast.\n2. De wortels [[remmen]] de [[stroomsnelheid]] van het water af.",
      examentip: "Gebruik het woord 'sediment' en 'stroomsnelheid' voor een strakke formulering."
    },
    {
      id: "havo-2026-tv2-vr22",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Mangroven in Brazilië",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 16 en 17. In bron 16 zijn vier ingezoomde kaartfragmenten aangegeven met de cijfers 1 tot en met 4. Bron 17 geeft in willekeurige volgorde een dwarsdoorsnede van deze kaartfragmenten weer.",
      vraagtekst:
        "Noteer de cijfers 1 tot en met 4 uit bron 16 op je antwoordblad.\nSchrijf achter elk cijfer de letter van de bijbehorende dwarsdoorsnede uit bron 17.",
      bronnen: [bron2026tv2("bron16"), bron2026tv2("bron17")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["1 a", "1: a"], ["2 c", "2: c"], ["3 b", "3: b"], ["4 d", "4: d"]],
      formuleerhint:
        "Volg per lijntje (1–1' t/m 4–4') in bron 16 exact de volgorde van kleuren (bruin, geel, groen, grijs, blauw) van links naar rechts en match dat met A–D in bron 17.",
      scorepunten: [
        { punten: 1, beschrijving: "Twee of drie juiste antwoorden uit: 1 = A, 2 = C, 3 = B, 4 = D." },
        { punten: 1, beschrijving: "Alle vier juist (4 juist = 2 pt; 2 of 3 juist = 1 pt; minder dan 2 juist = 0 pt)." }
      ],
      modelantwoord: "1: [[A]]\n2: [[C]]\n3: [[B]]\n4: [[D]]",
      examentip: "Zoom op bron 16/17 in met de vergrootknop om de dunne kleurstroken en letters goed te volgen."
    },
    {
      id: "havo-2026-tv2-vr23",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Mangroven in Brazilië",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 15 en 16 en het kaartenkatern. In het noorden van Brazilië groeien aan de kust meer mangroven dan in het zuiden. Het kustgebied in het noorden is gunstiger voor de groei van mangroven.",
      vraagtekst:
        "Geef twee kenmerken van het kustgebied in het noorden van Brazilië waardoor het daar gunstig is om mangroven te laten groeien.",
      bronnen: [bron2026tv2("bron15"), bron2026tv2("bron16"), kaartenkatern2026tv2("overzichtskaart van Brazilië (p. 6).")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["temperatuur", "watertemperatuur", "warmer", "hoger"],
        ["sediment", "amazone", "eb en vloed", "getijden", "geleidelijk af", "vlak"]
      ],
      formuleerhint:
        "Vergelijk de noordkust (rond de evenaar en de Amazonemonding) met de zuidkust op kaart p. 6 en bron 15 (temperatuur, sediment, getijden, helling).",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste kenmerk uit: hogere (water)temperatuur in noorden; meer sedimentaanvoer (vanuit Amazone); groter verschil eb en vloed; kustgebied loopt geleidelijk af (overstroomt makkelijker)." },
        { punten: 1, beschrijving: "Tweede juiste (andere) kenmerk uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. In het noorden is de [[(water)temperatuur]] {{hoger dan}} in het zuiden.\n2. In het noorden wordt vanuit de [[Amazone]] {{meer sediment}} aangevoerd dan in het zuiden (ook geldig: groter verschil [[eb en vloed]] of geleidelijk aflopende kust).",
      examentip: "Gebruik steeds een expliciet vergelijkend woord ('hoger dan', 'meer dan', 'groter dan')."
    },
    {
      id: "havo-2026-tv2-vr24",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Mangroven in Brazilië",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "De ontwikkeling van toerisme aan de Braziliaanse noordkust heeft gevolgen voor het behoud van mangrovekusten.",
      vraagtekst:
        "Beredeneer waarom toerisme aan de Braziliaanse noordkust voor het behoud van mangrovekusten zowel een kans als een bedreiging kan zijn.",
      bronnen: [bron2026tv2("bron15")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: false },
      kernbegrippen: [
        ["inkomsten", "behoud", "investeren", "onaangetast", "schoon"],
        ["hotels", "voorzieningen", "gekapt", "aangetast", "kap", "bouw"]
      ],
      formuleerhint:
        "Schrijf één heldere zin voor de kans (geld/motivatie voor bescherming) en één zin voor de bedreiging (ruimtegebrek/bouw voor toeristen).",
      scorepunten: [
        { punten: 1, beschrijving: "Kans: inkomsten uit toerisme kunnen in behoud van mangrovekusten worden geïnvesteerd — OF: alleen onaangetaste / schone mangrovekusten trekken toeristen (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Bedreiging: voor de bouw van hotels / voorzieningen voor toeristen wordt (mangrove)bos gekapt / aangetast (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Kans: inkomsten uit [[toerisme]] kunnen worden geïnvesteerd in het [[behoud]] van mangrovekusten (en alleen schone, onaangetaste mangroven trekken toeristen).\n• Bedreiging: {{maar}} voor de bouw van [[hotels en voorzieningen]] zal ook (mangrove)bos worden [[gekapt / aangetast]].",
      examentip: "Bij 'zowel een kans als een bedreiging' moet je altijd allebei de kanten uitwerken."
    },

    // OPGAVE 7 — Waterbeheer in het Geuldal (Leefomgeving | 9 pt)
    {
      id: "havo-2026-tv2-vr25",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Waterbeheer in het Geuldal",
      vraagnummer: 25,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 18 en het kaartenkatern. Hieronder staan vijf uitspraken over de Geul. Twee van deze uitspraken zijn juist.\nUitspraak 1: de Geul is de rivier met het kleinste verval in Nederland.\nUitspraak 2: de Geul is een gemengde rivier.\nUitspraak 3: het Geuldal is vooral ontstaan door erosie.\nUitspraak 4: het verhang van de Geul is 300 meter.\nUitspraak 5: het water van de Geul wordt afgevoerd richting de Maas.",
      vraagtekst: "Geef aan welke twee uitspraken juist zijn.\nNoteer alleen de cijfers van de juiste uitspraken.",
      bronnen: [bron2026tv2("bron18"), kaartenkatern2026tv2("kaart Zuid-Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["3"], ["5"]],
      formuleerhint: "Check in bron 18 de woorden 'ingesneden' en kijk aan de westkant van de kaart in welke rivier de Geul uitmondt.",
      scorepunten: [
        { punten: 1, beschrijving: "Uitspraak 3." },
        { punten: 1, beschrijving: "Uitspraak 5." }
      ],
      modelantwoord: "[[3]] en [[5]].",
      examentip: "Noteer exact twee cijfers (niet meer)."
    },
    {
      id: "havo-2026-tv2-vr26",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Waterbeheer in het Geuldal",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Hevige buien kunnen leiden tot hoge piekafvoeren in de Geul. Klimaatverandering vergroot de kans op hevige buien in Nederland.",
      vraagtekst:
        "Leg uit waardoor klimaatverandering de kans op hevige buien vergroot.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2026tv2("bron18")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["temperatuur stijgt", "opwarming", "warmer"],
        ["verdampt", "waterdamp", "vasthouden", "hevige buien"]
      ],
      formuleerhint: "Geef een korte keten met 'waardoor': wat verandert er aan de temperatuur en wat kan warmere lucht doen met vocht?",
      scorepunten: [
        { punten: 1, beschrijving: "Oorzaak: de gemiddelde temperatuur stijgt (wereldwijd) (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Gevolg: waardoor meer water verdampt / de lucht meer waterdamp kan vasthouden (en de kans op hevige buien groter wordt) (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "De gemiddelde [[temperatuur stijgt]], {{waardoor}} er meer water [[verdampt]] en warmere lucht meer [[waterdamp]] kan vasthouden, {{wat}} de kans op hevige buien vergroot.",
      examentip: "Maak de koppeling tussen temperatuur en verdamping / waterdamp vasthouden expliciet."
    },
    {
      id: "havo-2026-tv2-vr27",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Waterbeheer in het Geuldal",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 18 en 19 en het kaartenkatern. De kans op overstromingen in het stroomgebied van de Geul is groot.",
      vraagtekst:
        "Geef met twee kenmerken van het landschap aan waardoor de kans op overstromingen juist in het stroomgebied van de Geul groot is.",
      bronnen: [bron2026tv2("bron18"), bron2026tv2("bron19"), kaartenkatern2026tv2("kaart Zuid-Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["heuvelachtig", "hoogteverschillen", "steil", "stroomgeul", "smal"],
        ["bomen", "zijtakken", "beken", "braak", "akkers"]
      ],
      formuleerhint: "Bestudeer zowel de 3D-tekening in bron 19 (hellingen, begroeiing, breedte geul) als het kaartenbeeld van bron 18 (aantal zijbeken).",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste landschapskenmerk uit: heuvelachtig landschap; smalle stroomgeul; niet overal bomen op hellingen; veel zijtakken/beken; akkers deel van het jaar braak." },
        { punten: 1, beschrijving: "Tweede juiste (andere) kenmerk uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. Het landschap van het Geuldal is [[heuvelachtig]] (met grote hoogteverschillen, bron 18/19).\n2. De [[stroomgeul]] van de Geul is [[smal]] (ook geldig: weinig bomen op hellingen, veel [[zijtakken/beken]], of braakliggende akkers).",
      examentip: "Haal je kenmerken direct uit bron 18 en bron 19."
    },
    {
      id: "havo-2026-tv2-vr28",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Waterbeheer in het Geuldal",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 20. In bron 20 staan zes maatregelen die de waterafvoer vertragen.",
      vraagtekst: "Geef voor de maatregelen a, b en c aan op welke manier deze maatregel de waterafvoer vertraagt.",
      bronnen: [bron2026tv2("bron20")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["bomen", "infiltrer", "infiltratie"],
        ["terrassen", "graften", "blijft langer staan", "stroomsnelheid"],
        ["meander", "langer", "meer ruimte"]
      ],
      formuleerhint: "Bekijk elk van de drie gelabelde cirkels (a, b, c) in bron 20 apart en schrijf per letter precies één zin.",
      scorepunten: [
        { punten: 1, beschrijving: "Maatregel a: door het aanplanten van bomen infiltreert er meer water in de grond (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Maatregel b: door het aanbrengen van terrassen / graften blijft water langer staan / neemt de stroomsnelheid af (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Maatregel c: door meanders aan te leggen wordt de rivier langer / krijgt de rivier meer ruimte (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "a: Door het aanplanten van [[bomen]] [[infiltreert]] meer regenwater in de bodem.\nb: Door [[terrassen / graften]] blijft water langer staan {{en}} neemt de [[stroomsnelheid]] af.\nc: Door [[meanders]] aan te leggen wordt de rivier [[langer]] {{en}} krijgt de rivier meer ruimte.",
      examentip: "Zet a, b en c duidelijk onder elkaar zodat je zeker alle drie de punten pakt."
    },

    // OPGAVE 8 — Winkelstad Alkmaar (Leefomgeving | 9 pt)
    {
      id: "havo-2026-tv2-vr29",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Winkelstad Alkmaar",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 21. Historische binnensteden zijn vaak populair om te winkelen.",
      vraagtekst: "Geef twee ruimtelijke kenmerken waaraan je de historische binnenstad van Alkmaar herkent.",
      bronnen: [bron2026tv2("bron21")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["bebouwingsdichtheid", "dicht", "nauwe straten", "smalle straten"],
        ["singels", "grachten", "om de binnenstad"]
      ],
      formuleerhint: "Vergelijk het stratenpatroon en de waterranden van de 'binnenstad' met de moderne woonboulevard 'Overstad' op kaart bron 21.",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste ruimtelijke kenmerk uit: de bebouwingsdichtheid is hoog; er zijn veel nauwe straten; er liggen singels / grachten om de binnenstad." },
        { punten: 1, beschrijving: "Tweede juiste (andere) kenmerk uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. De [[bebouwingsdichtheid]] is hoog (en er zijn veel [[nauwe straten]]).\n2. Er liggen [[singels / grachten]] om de binnenstad heen.",
      examentip: "Gebruik duidelijke ruimtelijke kenmerken die je écht op de kaart ziet."
    },
    {
      id: "havo-2026-tv2-vr30",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Winkelstad Alkmaar",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Alkmaar werd in 1972 aangewezen als groeikern. Dit versterkte de winkelfunctie van de binnenstad.",
      vraagtekst: "Beredeneer waarom het aanwijzen van Alkmaar als groeikern de winkelfunctie van de binnenstad versterkt heeft.",
      bronnen: [bron2026tv2("bron21")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["woningvoorraad", "inwoners", "toenam", "verzorgingsgebied"],
        ["drempelwaarde", "klandizie", "klanten", "winkels"]
      ],
      formuleerhint: "Gebruik de keten groeikern → extra woningen/inwoners → welk geografisch begrip over klanten voor winkels?",
      scorepunten: [
        { punten: 1, beschrijving: "(Door een toename van de woningvoorraad) nam het aantal inwoners in (het verzorgingsgebied van) Alkmaar toe (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Zodat voorzieningen makkelijker hun drempelwaarde konden halen / er voldoende klandizie was om winkels te openen (of open te houden) (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "{{Doordat}} de [[woningvoorraad]] en het aantal [[inwoners]] in het verzorgingsgebied van Alkmaar als groeikern toenamen, konden voorzieningen makkelijker hun [[drempelwaarde]] halen (voldoende [[klandizie]]), {{waardoor}} meer winkels geopend of open gehouden konden worden.",
      examentip: "Het begrip 'drempelwaarde' is hier de directe vakterm voor het tweede punt."
    },
    {
      id: "havo-2026-tv2-vr31",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Winkelstad Alkmaar",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 21 en 22. De aanleg van groenvoorziening in de winkelstraat ‘Laat’ is gericht op het verminderen van de gevolgen van klimaatverandering in de stedelijke omgeving. De groenvoorziening heeft ook invloed op de leefbaarheid in de binnenstad.",
      vraagtekst:
        "Geef\n• twee manieren waarop de groenvoorziening de gevolgen van klimaatverandering in de stedelijke omgeving kan verminderen;\n• een voorbeeld waardoor groenvoorziening de leefbaarheid in de binnenstad ook negatief kan beïnvloeden.",
      bronnen: [bron2026tv2("bron21"), bron2026tv2("bron22")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["afwatering", "infiltratie", "regenbuien"],
        ["schaduw", "verkoeling", "hitte"],
        ["overzichtelijkheid", "borders", "fiets", "bereiken"]
      ],
      formuleerhint: "Denk bij klimaatverandering in de stad aan zowel extreme neerslag als hitte. Kijk voor het nadeel goed naar het verschil tussen de foto 'voor' en 'na' in bron 22.",
      scorepunten: [
        { punten: 1, beschrijving: "Klimaatadaptatie 1: betere afwatering / infiltratie bij zware regenbuien (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Klimaatadaptatie 2: schaduwwerking / verkoeling bij hitte (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Negatief effect leefbaarheid: door bomen / verhoogde borders kan de overzichtelijkheid verminderen — OF: winkels zijn niet meer met de fiets te bereiken (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "• Klimaat 1: groenvoorziening zorgt voor betere [[afwatering / infiltratie]] bij zware regenbuien.\n• Klimaat 2: bomen zorgen voor [[schaduwwerking / verkoeling]] bij hitte.\n• Negatief effect: doordat de straat wandelgebied is geworden, zijn winkels niet meer met de [[fiets]] te bereiken (of bomen/borders verminderen de [[overzichtelijkheid]]).",
      examentip: "Kijk goed naar de twee foto's in bron 22 — de verdwenen fietsstrook en grote verhoogde bakken vallen direct op."
    },
    {
      id: "havo-2026-tv2-vr32",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Winkelstad Alkmaar",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon",
      context:
        "Gebruik bron 23. Veel binnensteden kampen met leegstand. Winkeliers in Alkmaar vrezen minder voor deze leegstand, omdat ze verwachten dat Alkmaar kan profiteren van zijn positie op regionaal schaalniveau.",
      vraagtekst: "Toon met twee aanwijzingen uit de bron aan dat Alkmaar kan profiteren van zijn positie op regionaal schaalniveau.",
      bronnen: [bron2026tv2("bron23")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["centraal", "noord-holland", "bereikbaar", "wegennet"],
        ["kleiner winkeloppervlak", "lager voorzieningenniveau", "overige steden", "regio"]
      ],
      formuleerhint: "Gebruik kaart bron 23 (rode cirkels + wegennet + omliggende plaatsen in de kop van Noord-Holland).",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste aanwijzing uit: Alkmaar is centraal gelegen in de kop van Noord-Holland; Alkmaar is goed bereikbaar; de overige steden in de regio hebben een kleiner winkeloppervlak / lager voorzieningenniveau." },
        { punten: 1, beschrijving: "Tweede juiste (andere) aanwijzing uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. Alkmaar ligt [[centraal]] in de kop van Noord-Holland en is [[goed bereikbaar]] via het wegennet (bron 23).\n2. De omliggende steden in de regio hebben een [[kleiner winkeloppervlak]] (kleinere rode cirkels) {{dan}} Alkmaar.",
      examentip: "Onderbouw 'toon aan' altijd rechtstreeks met wat er in de bron zichtbaar is."
    },

    // ========================================================================
    // CE HAVO 2025 TIJDVAK 1 (HA-0131-a-25-1) — 35 vragen, 67 punten
    // Incl. CvTE-aanvullingen A1 (vr. 15 & 31) en A2 (vr. 26)
    // ========================================================================

    // OPGAVE 1 — Migratie binnen en tussen macroregio's (Wereld | 8 punten)
    {
      id: "havo-2025-tv1-vr01",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · Migratie binnen en tussen macroregio's",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 1. De meeste migranten uit de macroregio 'Afrika ten zuiden van de Sahara' migreren naar een buurland in die macroregio. Slechts een klein deel migreert naar een land in een andere macroregio.",
      vraagtekst:
        "Geef aan\n• welk politiek motief migranten meestal hebben als zij naar een buurland binnen de macroregio 'Afrika ten zuiden van de Sahara' migreren;\n• welk ander motief migranten uit deze macroregio vaak hebben als zij migreren.",
      bronnen: [bron2025tv1("bron1")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["conflict", "oorlog", "onveiligheid", "vlucht"],
        ["economisch", "arbeid", "werk", "studie"]
      ],
      formuleerhint: "Geef precies twee motieven: eerst het politieke motief (waarom vlucht je naar een buurland?) en daarna een ander belangrijk migratiemotief (bijv. voor inkomen of opleiding).",
      scorepunten: [
        { punten: 1, beschrijving: "Uit het antwoord moet blijken dat dit migranten zijn die conflicten / oorlog / onveiligheid in hun eigen land ontvluchten (en dus in een buurland terecht komen)." },
        { punten: 1, beschrijving: "Een voorbeeld van een juist antwoord is: migranten uit de macroregio 'Afrika ten zuiden van de Sahara' hebben vaak ook economische motieven (arbeid of studie) om te migreren." }
      ],
      modelantwoord:
        "• Politiek motief: zij ontvluchten [[conflicten / oorlog / onveiligheid]] in hun eigen land (en komen {{dus}} vaak in een buurland terecht).\n• Ander motief: zij hebben vaak [[economische motieven]], zoals [[arbeid]] of [[studie]].",
      examentip: "Gebruik niet alleen 'politiek' of 'economisch' als los woord, maar omschrijf kort wat het motief concreet inhoudt."
    },
    {
      id: "havo-2025-tv1-vr02",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · Migratie binnen en tussen macroregio's",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik bron 1. De letters A tot en met C in bron 1 zijn van de macroregio's 'Latijns-Amerika', 'Noord-Amerika' en 'Noord-Afrika & West-Azië'.",
      vraagtekst:
        "Noteer de letters A tot en met C uit bron 1 op je antwoordblad.\nSchrijf achter elke letter de naam van de juiste macroregio.",
      bronnen: [bron2025tv1("bron1")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["latijns-amerika"],
        ["noord-afrika", "west-azie"],
        ["noord-amerika"]
      ],
      formuleerhint: "Kijk in het stroomdiagram van bron 1 naar de verhouding tussen vertrekgebied (boven) en bestemmingsgebied (onder). Welke macroregio heeft een enorm positief migratiesaldo?",
      scorepunten: [
        { punten: 1, beschrijving: "A = Latijns-Amerika (3), B = Noord-Afrika & West-Azië (4) en C = Noord-Amerika (1). Alle drie juist = 1 punt." }
      ],
      modelantwoord:
        "A: [[Latijns-Amerika]] (3)\nB: [[Noord-Afrika & West-Azië]] (4)\nC: [[Noord-Amerika]] (1)",
      examentip: "Controleer altijd zowel de bovenkant (vertrek) als de onderkant (bestemming) van het stroomdiagram: bij C is de bestemming veel breder dan het vertrek (groot vestigingsoverschot)."
    },
    {
      id: "havo-2025-tv1-vr03",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · Migratie binnen en tussen macroregio's",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Grenzen tussen macroregio's zijn door culturele diffusie steeds moeilijker te trekken. Culturele diffusie vindt onder andere plaats door migratie.",
      vraagtekst:
        "Geef\n• twee andere oorzaken van culturele diffusie in de periode 1600 - 1950;\n• de oorzaak die de laatste twintig jaar een belangrijke rol speelt bij culturele diffusie.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["kolonialisme", "koloni"],
        ["verovering", "handel"],
        ["internet", "social media", "sociale media"]
      ],
      formuleerhint: "Let goed op de twee tijdsperiodes: hoe verspreidden culturen zich wereldwijd tussen 1600 en 1950 (zonder migratie te herhalen) en welk digitaal medium doet dat sinds ~2005?",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste oorzaak (1600–1950) uit: (door) kolonialisme, (door) militaire veroveringen, (door) handel(scontacten)." },
        { punten: 1, beschrijving: "Tweede juiste (andere) oorzaak (1600–1950) uit dezelfde lijst." },
        { punten: 1, beschrijving: "Uit het antwoord moet blijken dat internet / social media de laatste twintig jaar een belangrijke rol speelt bij culturele diffusie." }
      ],
      modelantwoord:
        "• 1600–1950: [[kolonialisme]] en [[handel(scontacten)]] (of [[militaire veroveringen]]).\n• Laatste twintig jaar: [[internet / social media]].",
      examentip: "Geef niet meer dan twee oorzaken bij het eerste bolletje: alleen de eerste twee worden beoordeeld."
    },
    {
      id: "havo-2025-tv1-vr04",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · Migratie binnen en tussen macroregio's",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Een groot deel van de migranten in Nederland bestaat uit arbeidsmigranten. Over de gevolgen van arbeidsmigratie voor de Nederlandse samenleving is veel discussie.",
      vraagtekst:
        "Beredeneer dat belangen vanuit twee verschillende dimensies met elkaar botsen in deze discussie.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: false },
      kernbegrippen: [
        ["economisch", "personeelstekort", "arbeidsmarkt"],
        ["sociaal-cultureel", "identiteit", "voorzieningen", "woningmarkt"]
      ],
      formuleerhint: "Gebruik een tegenstelling ('Enerzijds…, maar anderzijds…') met twee expliciet verschillende dimensies (bijv. een economisch belang vs. een sociaal-cultureel belang).",
      scorepunten: [
        { punten: 1, beschrijving: "Enerzijds kunnen arbeidsmigranten een bijdrage leveren aan het aanvullen van een tekort aan personeel op de arbeidsmarkt (economische dimensie)." },
        { punten: 1, beschrijving: "Maar door een instroom aan arbeidsmigranten kan ervaren worden dat de nationale / regionale identiteit onder druk kan komen te staan (sociaal-culturele dimensie). Opmerking CV: aan een antwoord dat ingaat op de druk op voorzieningen / de woningmarkt ook 1 scorepunt toekennen." }
      ],
      modelantwoord:
        "Enerzijds kunnen arbeidsmigranten het [[personeelstekort]] op de arbeidsmarkt aanvullen ([[economische dimensie]]), {{maar}} anderzijds kan een grote instroom leiden tot het gevoel dat de [[nationale/regionale identiteit]] onder druk staat ([[sociaal-culturele dimensie]]) of tot druk op [[voorzieningen / de woningmarkt]].",
      examentip: "Benoem de dimensies expliciet in je antwoord zodat meteen zichtbaar is dat je er twee verschillende gebruikt."
    },

    // OPGAVE 2 — De geografie van de druiventeelt (Wereld en Aarde | 16 punten)
    {
      id: "havo-2025-tv1-vr05",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B/C · Wereld en Aarde",
      punten: 1,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon",
      context:
        "Gebruik bron 2. In de mondiale druiventeelt speelt religie een rol.",
      vraagtekst: "Toon dit aan met een voorbeeld uit bron 2.",
      bronnen: [bron2025tv1("bron2")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["islamitisch", "moslim", "turkije", "iran", "egypte", "oezbekistan"],
        ["weinig", "nauwelijks", "wijndruiven", "consumptiedruiven", "rozijnen"]
      ],
      formuleerhint: "Kijk naar de cirkeldiagrammen in bron 2 bij landen met een islamitische meerderheid en vergelijk het aandeel paars (wijndruiven) met groen en geel.",
      scorepunten: [
        { punten: 1, beschrijving: "Een voorbeeld van een juist antwoord is: in islamitische landen worden weinig / nauwelijks wijndruiven (maar wel consumptiedruiven) geteeld (of een antwoord van gelijke strekking)." }
      ],
      modelantwoord:
        "In [[islamitische landen]] (zoals Egypte, Iran, Turkije en Oezbekistan) worden volgens bron 2 [[weinig/nauwelijks wijndruiven]] geteeld, {{terwijl}} zij wel veel [[consumptiedruiven]] en/of druiven om te drogen produceren.",
      examentip: "Bij 'toon aan met een bron' moet je altijd iets aanwijzen dat echt zichtbaar is in bron 2 (de kleuren in de cirkeldiagrammen)."
    },
    {
      id: "havo-2025-tv1-vr06",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 6,
      domein: "Aarde",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context:
        "Gebruik bron 3 en het kaartenkatern. Wijngebieden liggen in het algemeen in gebieden met een warme zomer waarin weinig neerslag valt, zoals Zuid-Europa.",
      vraagtekst:
        "Leg met de overheersende luchtdruk in Zuid-Europa uit waardoor daar in de zomer weinig neerslag valt.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv1("bron3"), kaartenkatern2025tv1("kaart Aarde Luchtdruk en wind (p. 12).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["hogedruk", "dalende lucht"],
        ["opwarmt", "condensatie", "wolken oplossen", "geen neerslag", "weinig neerslag"]
      ],
      formuleerhint: "Noem eerst het type luchtdrukgebied en de bijbehorende verticale luchtbeweging in de zomer, en verbind die met 'waardoor' aan wat er met wolkenvorming/condensatie gebeurt.",
      scorepunten: [
        { punten: 1, beschrijving: "De zomers in Zuid-Europa staan onder invloed van hogedrukgebieden / dalende luchtstromen (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor de lucht opwarmt / er geen condensatie van waterdamp kan plaatsvinden / wolken oplossen (en er dus weinig neerslag valt) (gevolg)." }
      ],
      modelantwoord:
        "De zomers in Zuid-Europa staan onder invloed van [[hogedrukgebieden / dalende luchtstromen]], {{waardoor}} de lucht [[opwarmt]], er geen [[condensatie]] van waterdamp plaatsvindt en [[wolken oplossen]] ({{dus}} valt er weinig neerslag).",
      examentip: "Stop niet bij 'hogedrukgebied = droog'. Schrijf de natuurkundige tussenstap (dalende lucht → opwarming → geen condensatie) altijd op!"
    },
    {
      id: "havo-2025-tv1-vr07",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 7,
      domein: "Aarde",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 3 en het kaartenkatern. In het westen van Europa liggen ook op hogere breedte wijngebieden. Dit is mogelijk doordat het westen van Europa een mild klimaat heeft.",
      vraagtekst:
        "Geef aan\n• welk hoofdklimaat van Köppen wijngebieden in het algemeen hebben;\n• waardoor het westen van Europa een mild klimaat heeft.",
      bronnen: [bron2025tv1("bron3"), kaartenkatern2025tv1("kaart Aarde Klimaatgebieden / Zeestromen (p. 11) en Aarde Luchtdruk en wind (p. 12).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["c-klimaat", "maritiem", "gematigd"],
        ["westenwind", "winden vanaf zee", "warme zeestroom", "golfstroom"]
      ],
      formuleerhint: "Check de kaart Aarde Klimaatgebieden / Zeestromen (p. 11) voor de Köppen-letter (A, B, C, D of E) én kijk naar wat er aan de westkust van Europa stroomt en waait.",
      scorepunten: [
        { punten: 1, beschrijving: "C-klimaat / maritiem klimaat (van de gematigde zone)." },
        { punten: 1, beschrijving: "Europa staat doorgaans onder invloed van winden vanaf zee / (matigende) westenwinden — OF: voor de westkust van Europa ligt een warme zeestroom." }
      ],
      modelantwoord:
        "• Hoofdklimaat van Köppen: het [[C-klimaat / maritiem klimaat]] (gematigde zone).\n• Oorzaak mild klimaat: West-Europa staat onder invloed van [[(matigende) westenwinden vanaf zee]] (en voor de westkust ligt een [[warme zeestroom]]).",
      examentip: "Bij een vraag naar het 'hoofdklimaat' van Köppen is alleen een hoofdletter (C-klimaat) of de naam (maritiem/gematigd) voldoende."
    },
    {
      id: "havo-2025-tv1-vr08",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 8,
      domein: "Aarde",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Wijnkenners kunnen aan wijn proeven of wijndruiven zijn geteeld op een kalkhoudende bodem of op een bodem die bestaat uit verweringsmateriaal van graniet.",
      vraagtekst:
        "Geef aan\n• tot welke hoofdgroep van gesteenten kalksteen behoort;\n• waardoor graniet ontstaat.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["sedimentgesteente", "afzettingsgesteente"],
        ["magma", "stollen", "ondergronds", "langzaam"]
      ],
      formuleerhint: "Let bij graniet precies op het verschil tussen vloeibaar gesteente onder het aardoppervlak en aan het aardoppervlak!",
      scorepunten: [
        { punten: 1, beschrijving: "Kalksteen behoort tot de sedimentgesteenten." },
        { punten: 1, beschrijving: "Uit het antwoord moet blijken dat graniet ontstaat door het (langzaam / ondergronds) stollen van magma. (Let op CV: 'stollen van lava' = 0 punten!)" }
      ],
      modelantwoord:
        "• Kalksteen behoort tot de [[sedimentgesteenten]].\n• Graniet ontstaat {{door}} het (langzaam / ondergronds) [[stollen van magma]].",
      examentip: "Pas op: het correctievoorschrift geeft 0 punten voor 'stollen van lava'! Graniet is een dieptegesteente en ontstaat uit magma."
    },
    {
      id: "havo-2025-tv1-vr09",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 9,
      domein: "Aarde",
      subdomein: "B/C · Wereld en Aarde",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 4 en het kaartenkatern. In de Ningxia-vallei in China valt onvoldoende neerslag voor de teelt van druiven, maar met irrigatie is teelt wel mogelijk. Zowel op lokale schaal als op een hoger schaalniveau is het van belang dat in de Ningxia-vallei druppelirrigatie toegepast wordt.",
      vraagtekst:
        "Geef aan welke vorm van landdegradatie op lokale schaal kan verminderen door druppelirrigatie toe te passen.",
      bronnen: [bron2025tv1("bron4"), kaartenkatern2025tv1("kaart Oost-Azië (p. 5) en Aarde Klimaatgebieden / Zeestromen (p. 11).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["verzilting", "bodemerosie", "zout"]],
      formuleerhint: "Welk bodemprobleem ontstaat in droge, warme gebieden als er veel irrigatiewater verdampt (of over het oppervlak wegstroomt)?",
      scorepunten: [
        { punten: 1, beschrijving: "Uit het antwoord moet blijken dat met druppelirrigatie (op lokale schaal) verzilting en/of bodemerosie tegengegaan kan worden." }
      ],
      modelantwoord:
        "Door druppelirrigatie kan op lokale schaal [[verzilting]] (en/of [[bodemerosie]]) worden tegengegaan.",
      examentip: "Druppelirrigatie geeft water heel gericht bij de wortels, zodat er veel minder water verdampt en er minder zouten in de bodem achterblijven."
    },
    {
      id: "havo-2025-tv1-vr10",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 4 en het kaartenkatern. In de Ningxia-vallei in China valt onvoldoende neerslag voor de teelt van druiven, maar met irrigatie is teelt wel mogelijk. Zowel op lokale schaal als op een hoger schaalniveau is het van belang dat in de Ningxia-vallei druppelirrigatie toegepast wordt.",
      vraagtekst:
        "Beredeneer waarom het ook op een hoger schaalniveau van belang is om in de Ningxia-vallei druppelirrigatie toe te passen.",
      bronnen: [bron2025tv1("bron4"), kaartenkatern2025tv1("kaart Oost-Azië (p. 5).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["benedenloop", "stroomafwaarts", "huang he", "hoangho"],
        ["onttrekken", "irrigatiewater", "afhankelijk", "minder water"]
      ],
      formuleerhint: "Volg de rivier Huang He op de kaart Oost-Azië (p. 5). Wie ligt er verder stroomafwaarts en wat betekent zuinig watergebruik in Ningxia voor hen?",
      scorepunten: [
        { punten: 1, beschrijving: "Gebieden in de benedenloop / verder stroomafwaarts (van de Huang He / Hoangho) zijn afhankelijk van het water uit deze rivier." },
        { punten: 1, beschrijving: "Zodat het van belang is om in de Ningxia-vallei zo min mogelijk irrigatiewater aan de rivier / het landschap te onttrekken." }
      ],
      modelantwoord:
        "Gebieden in de [[benedenloop / stroomafwaarts]] van de [[Huang He (Hoangho)]] zijn afhankelijk van het water uit deze rivier, {{zodat}} het belangrijk is om in de Ningxia-vallei zo min mogelijk [[irrigatiewater]] aan de rivier te [[onttrekken]].",
      examentip: "Bij een 'hoger schaalniveau' in een stroomgebied moet je altijd denken aan het verband tussen boven-/middenloop en benedenloop."
    },
    {
      id: "havo-2025-tv1-vr11",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 11,
      domein: "Wereld",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "In China is de wijnconsumptie sinds 1980 gestegen. Een van de redenen hiervoor is de toegenomen welvaart in China.",
      vraagtekst:
        "Geef voor deze gestegen wijnconsumptie in China een reden vanuit\n• de sociaal-culturele dimensie;\n• de demografische dimensie.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["verwester", "amerikanisering", "westers"],
        ["bevolking", "gegroeid", "groter", "aantal inwoners"]
      ],
      formuleerhint: "Koppel de sociaal-culturele dimensie aan overname van buitenlandse gewoonten/leefstijl, en de demografische dimensie aan de ontwikkeling van het inwonertal.",
      scorepunten: [
        { punten: 1, beschrijving: "Uit de reden vanuit de sociaal-culturele dimensie moet blijken dat in de Chinese samenleving verwester(s)ing / Amerikanisering plaatsvindt." },
        { punten: 1, beschrijving: "Uit de reden vanuit de demografische dimensie moet blijken dat de bevolking in China de laatste decennia gegroeid is." }
      ],
      modelantwoord:
        "• Sociaal-culturele dimensie: in de Chinese samenleving vindt [[verwester(s)ing / Amerikanisering]] plaats.\n• Demografische dimensie: de [[bevolking]] in China is de laatste decennia [[gegroeid]].",
      examentip: "Welvaart stijging is economisch — herhaal dat dus niet als reden bij de sociaal-culturele of demografische dimensie."
    },
    {
      id: "havo-2025-tv1-vr12",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 12,
      domein: "Wereld",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik bron 5.",
      vraagtekst:
        "Beredeneer met een voorbeeld uit bron 5 dat de oorspronkelijke centrum-periferieverhoudingen in de wereld aan het veranderen zijn.",
      bronnen: [bron2025tv1("bron5")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["kwok", "china", "semi-perife", "opkomend", "frankrijk", "centrum"],
        ["terwijl", "oorspronkelijk", "vroeger", "investeerden"]
      ],
      formuleerhint: "Maak de vergelijking compleet: wat gebeurt er NU volgens bron 5 (wie investeert waar?) en hoe was dat OORSPRONKELIJK in het centrum-periferiemodel?",
      scorepunten: [
        { punten: 1, beschrijving: "Bedrijven of investeerders (zoals Kwok) uit opkomende / (voormalige) semi-perifere landen (zoals China) investeren tegenwoordig in centrumlanden (zoals Frankrijk)." },
        { punten: 1, beschrijving: "Terwijl het bij de oorspronkelijke centrum-periferieverhoudingen vooral (bedrijven uit) centrumlanden waren die investeerden in (semi-)perifere landen." }
      ],
      modelantwoord:
        "Bedrijven of investeerders (zoals [[Peter Kwok]]) uit opkomende / (voormalige) [[semi-perifere landen]] (China) investeren tegenwoordig in [[centrumlanden]] (Frankrijk), {{terwijl}} het bij de oorspronkelijke centrum-periferieverhoudingen vooral centrumlanden waren die investeerden in (semi-)perifere landen.",
      examentip: "Als je een 'verandering' moet beredeneren, beschrijf dan altijd zowel de nieuwe situatie als de oude situatie met 'terwijl'."
    },
    {
      id: "havo-2025-tv1-vr13",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · De geografie van de druiventeelt",
      vraagnummer: 13,
      domein: "Wereld",
      subdomein: "B/C · Wereld en Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "China en veel andere druiven producerende landen zijn lid van een organisatie die toeziet op het nakomen van internationale handelsverdragen.",
      vraagtekst:
        "Geef\n• de naam van deze organisatie;\n• een reden waarom handel tussen landen kan bijdragen aan de internationale veiligheid.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["wto", "wereldhandelsorganisatie"],
        ["afhankelijk", "conflicten", "oorlog"]
      ],
      formuleerhint: "Noem de internationale handelsorganisatie (afkorting mag) en bedenk wat wederzijdse economische afhankelijkheid doet met de kans op conflict.",
      scorepunten: [
        { punten: 1, beschrijving: "Wereldhandelsorganisatie / WTO." },
        { punten: 1, beschrijving: "Een voorbeeld van een juiste reden is: wanneer economieën van landen (sterk) afhankelijk van elkaar zijn, zullen er minder snel conflicten / oorlogen ontstaan." }
      ],
      modelantwoord:
        "• Organisatie: de [[Wereldhandelsorganisatie / WTO]].\n• Reden: wanneer economieën van landen sterk [[afhankelijk]] van elkaar zijn, ontstaan er minder snel [[conflicten / oorlogen]].",
      examentip: "Verwar de WTO (handel) niet met de VN of de EU."
    },

    // OPGAVE 3 — De Taupo Vulkanische Zone in Nieuw-Zeeland (Aarde | 9 punten)
    {
      id: "havo-2025-tv1-vr14",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Taupo Vulkanische Zone in Nieuw-Zeeland",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 6 en het kaartenkatern. White Island maakt onderdeel uit van de Taupo Vulkanische Zone.",
      vraagtekst:
        "Geef de namen van de twee platen die betrokken zijn bij het ontstaan van de Taupo Vulkanische Zone.",
      bronnen: [bron2025tv1("bron6"), kaartenkatern2025tv1("kaart Aarde Platentektoniek (p. 10) en Australië en Nieuw-Zeeland (p. 6).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["pacifische plaat"],
        ["indisch-australische plaat", "australische plaat"]
      ],
      formuleerhint: "Lees beide exacte plaatnamen af op de kaart Aarde Platentektoniek (p. 10) rond Nieuw-Zeeland.",
      scorepunten: [
        { punten: 1, beschrijving: "De Pacifische plaat en de Indisch-Australische plaat (allebei juist = 1 punt)." }
      ],
      modelantwoord:
        "De [[Pacifische plaat]] en de [[Indisch-Australische plaat]].",
      examentip: "Neem namen van aardplaten altijd letterlijk over uit het kaartenkatern (let op koppelteken in Indisch-Australische plaat)."
    },
    {
      id: "havo-2025-tv1-vr15",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Taupo Vulkanische Zone in Nieuw-Zeeland",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Gebruik bron 6 en het kaartenkatern.",
      vraagtekst:
        "Beschrijf in twee stappen het ontstaan van de vulkanische activiteit in de Taupo Vulkanische Zone.\nBegin je beschrijving met de plaattektonische situatie ter plekke.",
      bronnen: [bron2025tv1("bron6"), kaartenkatern2025tv1("kaart Aarde Platentektoniek (p. 10).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["subductie", "duikt onder", "pacifische", "indisch-australische"],
        ["magma", "gesmolten gesteente", "stijgt", "aardoppervlak"]
      ],
      aanvulling:
        "Officiële CvTE-aanvulling (HA-0131-a-25-1-c-A1): aan een antwoord dat bij de eerste deelscore alleen ingaat op subductie mag een scorepunt worden toegekend. De betrokken platen hoeven niet expliciet genoemd te worden.",
      formuleerhint: "Stap 1: wat doen de twee platen (welk proces)? Stap 2: wat ontstaat er daardoor onder de grond en beweegt omhoog?",
      scorepunten: [
        { punten: 1, beschrijving: "De Pacifische plaat duikt onder de Indisch-Australische plaat / er vindt subductie plaats van de Pacifische plaat onder de Indisch-Australische plaat. (Conform CvTE-aanvulling HA-0131-a-25-1-c-A1: ook 1 pt als het antwoord alleen ingaat op subductie zonder de plaatnamen expliciet te noemen.)" },
        { punten: 1, beschrijving: "Waardoor gesmolten gesteente / magma naar het aardoppervlak stijgt." }
      ],
      modelantwoord:
        "1. De Pacifische plaat duikt onder de Indisch-Australische plaat ([[subductie]]).\n2. {{Waardoor}} [[gesmolten gesteente / magma]] naar het aardoppervlak [[stijgt]] en vulkanisme ontstaat.",
      examentip: "Gebruik de exacte pijlrichting op de platentektoniekkaart om te bepalen welke plaat onder welke duikt (de oceanische Pacifische plaat onder de Indisch-Australische plaat)."
    },
    {
      id: "havo-2025-tv1-vr16",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Taupo Vulkanische Zone in Nieuw-Zeeland",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 6 en het kaartenkatern. Normaal gesproken komen bij uitbarstingen van de Taupo vulkanische assen niet op het Zuidereiland terecht. Bij de zeer grote en explosieve uitbarsting van de Taupo 1.800 jaar geleden gebeurde dat wel.",
      vraagtekst:
        "Geef aan\n• waardoor vulkanische assen bij uitbarstingen van de Taupo normaal gesproken niet op het Zuidereiland terecht komen;\n• dat je uit de aanwezigheid van vulkanische assen op het Zuidereiland kunt afleiden dat de uitbarsting van de Taupo 1.800 jaar geleden zeer groot en explosief geweest moet zijn.",
      bronnen: [bron2025tv1("bron6"), kaartenkatern2025tv1("kaart Aarde Luchtdruk en wind (p. 12) en Australië en Nieuw-Zeeland (p. 6).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["wind", "noord(oosten)", "oosten", "niet naar het zuidereiland"],
        ["tegen de wind", "explosie", "groot"]
      ],
      formuleerhint: "Bekijk op de kaart Aarde Luchtdruk en wind (p. 12) welke kant de overheersende wind bij Nieuw-Zeeland op waait, en waar het Zuidereiland ten opzichte van Taupo ligt.",
      scorepunten: [
        { punten: 1, beschrijving: "De vulkanische assen waaien door de overheersende winden in Nieuw-Zeeland (normaal gesproken) naar het (noord)oosten / niet naar het Zuidereiland." },
        { punten: 1, beschrijving: "De vulkanische assen konden alleen bij een grote en explosieve uitbarsting tegen de wind(richting) in (ook) op het Zuidereiland terechtkomen." }
      ],
      modelantwoord:
        "• Normaal gesproken blazen de [[overheersende winden]] in Nieuw-Zeeland de as naar het [[(noord)oosten]] (weg van het Zuidereiland).\n• 1.800 jaar geleden was de uitbarsting zo groot en explosief dat de assen [[tegen de windrichting in]] toch het Zuidereiland bereikten.",
      examentip: "Combineer altijd de windpijl (kaart p. 12) met de ligging van het Zuidereiland (ten zuidwesten van Taupo, bron 6)."
    },
    {
      id: "havo-2025-tv1-vr17",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Taupo Vulkanische Zone in Nieuw-Zeeland",
      vraagnummer: 17,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 6. Het vulkanisme op White Island heeft een explosief karakter.",
      vraagtekst:
        "Geef\n• met bron 6 een oorzaak van het explosieve karakter van het vulkanisme op White Island;\n• nog een andere oorzaak van het explosieve karakter van het vulkanisme op White Island.",
      bronnen: [bron2025tv1("bron6")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["grondwater", "contact"],
        ["gasgehalte", "ontgast", "stroperig", "viscositeit", "taai"]
      ],
      formuleerhint: "Lees de laatste zin van de eerste alinea in bron 6 goed. Bedenk daarnaast een eigenschap van het magma zelf bij subductievulkanen.",
      scorepunten: [
        { punten: 1, beschrijving: "Het magma staat in contact met het grondwater (uit bron 6)." },
        { punten: 1, beschrijving: "Een andere juiste oorzaak uit: het magma heeft een hoog gasgehalte / ontgast moeilijk; het magma is stroperig / heeft een hoge viscositeit." }
      ],
      modelantwoord:
        "• Met bron 6: het [[magma]] staat in contact met het [[grondwater]] (wat explosief verdampt).\n• Andere oorzaak: het magma is [[stroperig / heeft een hoge viscositeit]] (of heeft een [[hoog gasgehalte]] / ontgast moeilijk).",
      examentip: "Als een vraag zegt 'met bron 6', haal dat punt dan ook echt letterlijk uit bron 6."
    },
    {
      id: "havo-2025-tv1-vr18",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Taupo Vulkanische Zone in Nieuw-Zeeland",
      vraagnummer: 18,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 6 en 7 en het kaartenkatern. Sinds de uitbarsting van White Island in 1914 komt er zwavel in zee terecht. Ook het klimaat in Nieuw-Zeeland draagt eraan bij dat dat gebeurt.",
      vraagtekst:
        "Geef aan\n• waardoor sinds de uitbarsting in 1914 zwavel in zee terecht kan komen;\n• op welke manier het klimaat in Nieuw-Zeeland eraan bijdraagt dat er zwavel in zee terecht komt.",
      bronnen: [bron2025tv1("bron6"), bron2025tv1("bron7"), kaartenkatern2025tv1("kaart Aarde Klimaatgebieden / Zeestromen (p. 11).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["kraterrand", "niet meer", "afgesloten", "zee gegleden", "open"],
        ["regent", "neerslag", "afstromen"]
      ],
      formuleerhint: "Kijk scherp naar de luchtfoto van White Island in bron 7 (waar stroomt het gele water langs?) en check het klimaat van Nieuw-Zeeland op kaart p. 11.",
      scorepunten: [
        { punten: 1, beschrijving: "Na de uitbarsting van 1914 wordt de krater niet meer helemaal door een kraterrand afgesloten / tijdens de uitbarsting van 1914 is de kraterrand in zee gegleden." },
        { punten: 1, beschrijving: "Het regent veel / vaak (waardoor zwavel kan afstromen naar zee)." }
      ],
      modelantwoord:
        "• Uitbarsting 1914: de krater wordt sindsdien [[niet meer helemaal door een kraterrand afgesloten]] (de kraterrand is deels in zee gegleden).\n• Klimaat: in Nieuw-Zeeland [[regent het veel / vaak]], {{waardoor}} zwavel van het eiland naar zee kan [[afstromen]].",
      examentip: "Zoek bij bron 7 niet te ver: het gele spoor op de luchtfoto loopt rechtstreeks uit de open kant van de krater de zee in."
    },

    // OPGAVE 4 — Porto Central, een nieuwe haven in Brazilië (Gebieden | 8 punten)
    {
      id: "havo-2025-tv1-vr19",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Porto Central, een nieuwe haven in Brazilië",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 8 tot en met 10. Havenbedrijf Rotterdam heeft besloten om te investeren in havens in Brazilië en niet in een haven in Chili.",
      vraagtekst:
        "Geef voor Havenbedrijf Rotterdam\n• met bron 8 een argument om in havens in Brazilië te investeren en niet in een haven in Chili;\n• een argument waarom binnen Brazilië juist voor Porto Central gekozen is.",
      bronnen: [bron2025tv1("bron8"), bron2025tv1("bron9"), bron2025tv1("bron10")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["bereikbaar", "dichterbij", "atlantische", "panamakanaal"],
        ["kerngebied", "meeste mensen", "zuidoost", "rio", "sao paulo"]
      ],
      formuleerhint: "Kijk op de wereldkaart in bron 8 naar de vaarroute van Rotterdam naar Brazilië vs. Chili, en denk bij Porto Central (500 km ten N van Rio) aan de ruimtelijke opbouw van Brazilië.",
      scorepunten: [
        { punten: 1, beschrijving: "Een haven in Brazilië is vanuit Rotterdam / Nederland beter bereikbaar (dan een haven in Chili) (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Porto Central ligt vlak bij het economische kerngebied van Brazilië — OF: Porto Central ligt in de regio waar de meeste mensen in Brazilië wonen." }
      ],
      modelantwoord:
        "• Brazilië vs. Chili (bron 8): een haven in Brazilië is vanuit Rotterdam [[beter bereikbaar]] {{dan}} een haven in Chili (kortere vaarroute over de Atlantische Oceaan).\n• Keuze Porto Central: deze haven ligt vlak bij het [[economische kerngebied]] van Brazilië / de regio waar de [[meeste mensen]] wonen.",
      examentip: "Gebruik bij het tweede bolletje je domeinkennis van Brazilië: het Zuidoosten (driehoek Rio de Janeiro – São Paulo – Belo Horizonte) is het economische en demografische kerngebied."
    },
    {
      id: "havo-2025-tv1-vr20",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Porto Central, een nieuwe haven in Brazilië",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik de bronnen 9 en 10. De haven Porto Central vormt niet alleen een bedreiging voor de biodiversiteit op lokale schaal, maar ook voor de biodiversiteit van verder landinwaarts gelegen gebieden in Brazilië.",
      vraagtekst:
        "Beschrijf in drie stappen dat de haven Porto Central ook een bedreiging vormt voor de biodiversiteit van verder landinwaarts gelegen gebieden.\nBegin je beschrijving met het soort goederen waarvoor deze haven vooral aangelegd is.",
      bronnen: [bron2025tv1("bron9"), bron2025tv1("bron10")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["grondstoffen", "ijzererts", "soja", "agribulk"],
        ["aangetast", "ontgonnen", "infrastructuur", "leefgebieden", "landschap"],
        ["soortenrijkdom", "biodiversiteit", "neemt af", "daalt"]
      ],
      formuleerhint: "Bouw precies 3 schakels achter elkaar: (1) welke goederen (zie bron 9/10)? → (2) wat gebeurt er landinwaarts om die te winnen en aan te voeren? → (3) wat betekent dat voor flora, fauna en soortenrijkdom?",
      scorepunten: [
        { punten: 1, beschrijving: "Porto Central wordt een haven voor de export van grondstoffen (zoals soja / agribulk / ijzererts)." },
        { punten: 1, beschrijving: "Voor de winning van grondstoffen worden leefgebieden van flora en fauna aangetast / wordt het landschap aangetast / worden gebieden ontgonnen / wordt infrastructuur aangelegd." },
        { punten: 1, beschrijving: "Door de aantasting van leefgebieden van flora en fauna kan de soortenrijkdom afnemen." }
      ],
      modelantwoord:
        "1. Porto Central wordt vooral een haven voor de export van [[grondstoffen]] (zoals [[ijzererts]] en [[soja / agribulk]]).\n2. Voor de winning en aanvoer daarvan worden landinwaarts gebieden [[ontgonnen]] en [[infrastructuur]] aangelegd, {{waardoor}} [[leefgebieden]] van flora en fauna worden aangetast.\n3. {{Hierdoor}} neemt de [[soortenrijkdom]] (biodiversiteit) af.",
      examentip: "Als een vraag 'in drie stappen' vraagt, nummer ze dan ook duidelijk (1, 2, 3) en begin echt bij het gevraagde startpunt (het soort goederen)."
    },
    {
      id: "havo-2025-tv1-vr21",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Porto Central, een nieuwe haven in Brazilië",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 8 tot en met 11. In bron 11 staan vier toekomstscenario's voor de handel van Brazilië met andere landen. Bij de aanleg van de haven van Porto Central is rekening gehouden met scenario 1. Dat is een gunstig scenario voor de haven van Rotterdam. Voor Brazilië zou scenario 2 juist gunstiger zijn. Er zijn ook ontwikkelingen die kunnen leiden tot de scenario’s 3 en 4.",
      vraagtekst:
        "Geef\n• een reden waarom scenario 1 gunstig is voor de haven van Rotterdam;\n• een reden waarom scenario 2 juist gunstiger is voor Brazilië;\n• een ontwikkeling die kan leiden tot de scenario’s 3 en 4.",
      bronnen: [bron2025tv1("bron8"), bron2025tv1("bron9"), bron2025tv1("bron10"), bron2025tv1("bron11")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["opslag", "doorvoer", "grondstoffen", "waarde toevoegen", "faciliteiten"],
        ["halffabricaten", "eindproducten", "waardevol", "toegevoegde waarde"],
        ["minder afhankelijk", "recycling", "raken op", "uitgeput"]
      ],
      formuleerhint: "Lees in bron 11 eerst goed wat de 4 scenario's betekenen: scenario 1 = meer export met zelfde grondstoffen; scenario 2 = meer export met andere samenstelling; 3 & 4 = dalende export.",
      scorepunten: [
        { punten: 1, beschrijving: "Scenario 1 gunstig voor Rotterdam: goede faciliteiten voor / gespecialiseerd in opslag en doorvoer van grondstoffen — OF: meer grondstoffen waaraan Rotterdam zelf waarde kan toevoegen." },
        { punten: 1, beschrijving: "Scenario 2 gunstiger voor Brazilië: export van steeds waardevollere halffabricaten / eindproducten / grondstoffen waaraan waarde is toegevoegd." },
        { punten: 1, beschrijving: "Ontwikkeling voor scenario's 3 en 4 uit: landen willen minder afhankelijk zijn van anderen voor grondstoffen; meer inzet op recycling (minder grondstoffen nodig); grondstoffen in Brazilië raken op." }
      ],
      modelantwoord:
        "• Scenario 1 (Rotterdam): de Rotterdamse haven is gespecialiseerd in de [[opslag / doorvoer van grondstoffen]] (of kan er zelf [[waarde aan toevoegen]]).\n• Scenario 2 (Brazilië): Brazilië kan waardevollere [[halffabricaten / eindproducten]] exporteren (meer toegevoegde waarde in eigen land).\n• Scenario's 3 en 4: meer [[recycling]] (minder grondstoffen nodig), landen willen [[minder afhankelijk]] zijn, of grondstoffen in Brazilië [[raken op]].",
      examentip: "Gebruik hier het kernbegrip 'toegevoegde waarde': grondstoffen leveren relatief weinig op, halffabricaten en eindproducten veel meer."
    },

    // OPGAVE 5 — Ilha de Marajó (Gebieden | 9 punten)
    {
      id: "havo-2025-tv1-vr22",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Ilha de Marajó",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Neem",
      context:
        "Gebruik de bronnen 12 en 13. Ilha de Marajó is een eiland met verschillende vegetatietypen. De drie foto's in bron 13 zijn gemaakt op de in bron 12 aangegeven locaties.",
      vraagtekst:
        "Neem onderstaande tabel over op je antwoordblad en vul deze verder in.\nlocatie 1 | foto ... | vegetatietype ...\nlocatie 2 | foto ... | vegetatietype ...\nlocatie 3 | foto ... | vegetatietype: mangrove",
      bronnen: [bron2025tv1("bron12"), bron2025tv1("bron13")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["b", "tropisch regenwoud", "selva"],
        ["c", "savanne", "cerrado"],
        ["a", "mangrove"]
      ],
      formuleerhint: "Kijk op het satellietbeeld (bron 12) naar de kleur en ligging van 1 (donkergroen binnenland), 2 (lichter/open deel) en 3 (kuststrook). Gebruik daarna de Braziliaanse of algemene namen voor de landschappen.",
      scorepunten: [
        { punten: 1, beschrijving: "Drie foto's aan de juiste locatie gekoppeld: locatie 1 = foto b, locatie 2 = foto c, locatie 3 = foto a." },
        { punten: 1, beschrijving: "Selva / tropisch regenwoud aan foto b gekoppeld." },
        { punten: 1, beschrijving: "Cerrado / savanne aan foto c gekoppeld." }
      ],
      modelantwoord:
        "• Locatie 1: foto [[b]] — [[tropisch regenwoud / selva]]\n• Locatie 2: foto [[c]] — [[savanne / cerrado]]\n• Locatie 3: foto [[a]] — [[mangrove]]",
      examentip: "Mangrove herken je direct aan de bovengrondse luchtwortels langs het water (foto a)."
    },
    {
      id: "havo-2025-tv1-vr23",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Ilha de Marajó",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Mangrovebossen worden vaak gekapt om kuststroken toegankelijker te maken. Het kappen van mangrovebossen heeft echter negatieve gevolgen voor de biodiversiteit.",
      vraagtekst: "Geef twee andere negatieve gevolgen van het kappen van mangrovebossen.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["kusterosie", "sediment", "afslag"],
        ["golven", "tsunami", "stormvloed", "koolstofdioxide", "co2"]
      ],
      formuleerhint: "Noem twee functies van mangrovebossen aan de kust die verdwijnen als ze gekapt worden (niet opnieuw biodiversiteit noemen!).",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste gevolg uit: kusterosie neemt toe / minder sediment vastgehouden; golven van tsunami/stormvloed worden niet meer gebroken; minder koolstofdioxide (CO₂) uit de lucht gehaald." },
        { punten: 1, beschrijving: "Tweede juiste (andere) gevolg uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. De [[kusterosie]] neemt toe / er wordt minder [[sediment]] vastgehouden.\n2. Golven van een [[tsunami / stormvloed]] worden niet meer gebroken (of: er wordt minder [[koolstofdioxide / CO₂]] uit de lucht gehaald).",
      examentip: "Mangrovebossen beschermen de kust én slaan veel CO₂ op; noem niet meer dan twee gevolgen."
    },
    {
      id: "havo-2025-tv1-vr24",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Ilha de Marajó",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 1,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon",
      context:
        "Gebruik bron 12. De aanleg van cacao- en sojaplantages in het stroomgebied van de Amazone en de Tocantins leidt tot een toename van sedimentafvoer in deze rivieren.",
      vraagtekst:
        "Waaraan kan je in bron 12 zien dat de Amazone en de Tocantins veel sediment afvoeren?",
      bronnen: [bron2025tv1("bron12")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["bruin", "kleur", "modderig", "troebel"]],
      formuleerhint: "Beschrijf heel concreet wat je met eigen ogen aan het rivierwater op het satellietbeeld (bron 12) ziet.",
      scorepunten: [
        { punten: 1, beschrijving: "Uit het antwoord moet blijken dat de Amazone en de Tocantins bruin van kleur zijn." }
      ],
      modelantwoord:
        "De Amazone en de Tocantins zijn in bron 12 duidelijk [[bruin van kleur]] (in plaats van donkerblauw).",
      examentip: "Houd het bij 'waaraan zie je...' simpel en feitelijk: noem direct het zichtbare kleurkenmerk."
    },
    {
      id: "havo-2025-tv1-vr25",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Ilha de Marajó",
      vraagnummer: 25,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 14 en het kaartenkatern. De Pororoca is een bijzonder natuurverschijnsel in de Amazone en de Tocantins dat wordt veroorzaakt door de vloedstroom die vanuit de Atlantische Oceaan ver landinwaarts reikt.",
      vraagtekst:
        "Geef drie oorzaken waardoor deze vloedstroom in de Amazone en de Tocantins ver landinwaarts kan reiken.",
      bronnen: [bron2025tv1("bron14"), kaartenkatern2025tv1("kaart Brazilië (p. 7) en Aarde Luchtdruk en wind (p. 12).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["getijverschil", "verhang", "laag", "vlak"],
        ["stuwdam", "waterkering", "passaat", "oostenwind"],
        ["meanders", "bochten", "trechtervorm"]
      ],
      formuleerhint: "Kijk op kaart Brazilië (p. 7) naar vorm, hoogte/verhang, bochten en obstakels van de benedenloop, én op kaart p. 12 naar de overheersende windrichting op de evenaar.",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste oorzaak uit: groot getijverschil in mondingsgebied; nauwelijks verhang in benedenloop; geen stuwdammen/waterkeringen; passaatwinden/sterke oostenwinden; geen scherpe meanders/bochten; trechtervorm van het mondingsgebied." },
        { punten: 1, beschrijving: "Tweede juiste (andere) oorzaak uit dezelfde lijst." },
        { punten: 1, beschrijving: "Derde juiste (andere) oorzaak uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. De Amazone en Tocantins hebben nauwelijks [[verhang]] in de benedenloop.\n2. De mondingsgebieden hebben een [[trechtervorm]] (en een groot [[getijverschil]]).\n3. De [[passaatwinden / oostenwinden]] blazen de vloedgolven verder landinwaarts (ook goed: geen [[stuwdammen / waterkeringen]] en geen scherpe [[meanders]]).",
      examentip: "Geef maximaal drie oorzaken: alleen de eerste drie worden door een corrector meegeteld."
    },

    // OPGAVE 6 — Droogtebestrijding in Nederland (Leefomgeving | 8 punten)
    {
      id: "havo-2025-tv1-vr26",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Droogtebestrijding in Nederland",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik bron 15. In bron 15 staan naast droogtebestrijding nog vijf voorbeelden van wettelijke taken aangegeven:\na Afvalwater zuiveren.\nb De veiligheidsnorm van de Afsluitdijk vaststellen.\nc De kwaliteit van het zwemwater controleren.\nd De stormvloedkeringen onderhouden.\ne De waterstand in sloten regelen met gemalen en sluizen.",
      vraagtekst:
        "Noteer de letters a tot en met e van deze wettelijke taken onder elkaar op je antwoordblad.\nSchrijf achter elke letter of dit een taak van de waterschappen of een taak van Rijkswaterstaat is.",
      bronnen: [bron2025tv1("bron15")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["waterschappen"],
        ["rijkswaterstaat"]
      ],
      aanvulling:
        "Officiële tweede CvTE-aanvulling (HA-0131-a-25-1-c-A2): bij taak c (de kwaliteit van het zwemwater controleren) is 'waterschappen' vervangen door 'waterschappen / Rijkswaterstaat'. Score: 5 juist = 2 pt, 4 juist = 1 pt, <4 juist = 0 pt.",
      formuleerhint: "Rijkswaterstaat gaat over rijkswateren, stormvloedkeringen en landelijke veiligheidsnormen; waterschappen over regionaal/lokaal waterbeheer, zuivering en sloten.",
      scorepunten: [
        { punten: 1, beschrijving: "Vier juiste antwoorden uit: a = waterschappen, b = Rijkswaterstaat, c = waterschappen / Rijkswaterstaat (CvTE A2), d = Rijkswaterstaat, e = waterschappen (4 juist = 1 pt; <4 juist = 0 pt)." },
        { punten: 1, beschrijving: "Alle vijf antwoorden juist (5 juist = 2 pt totaal)." }
      ],
      modelantwoord:
        "a: [[waterschappen]]\nb: [[Rijkswaterstaat]]\nc: [[waterschappen / Rijkswaterstaat]] (CvTE-aanvulling A2)\nd: [[Rijkswaterstaat]]\ne: [[waterschappen]]",
      examentip: "Grote landelijke waterwerken (Afsluitdijk, stormvloedkeringen) = Rijkswaterstaat; sloten, gemalen en afvalwaterzuivering = waterschappen."
    },
    {
      id: "havo-2025-tv1-vr27",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Droogtebestrijding in Nederland",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 15 en 16. In bron 16 staan klimaatadaptieve maatregelen die genomen kunnen worden bij de inrichting van een gebied. Een van die maatregelen is het loskoppelen van regenpijpen van het riool.",
      vraagtekst:
        "Bij welke twee draaiknoppen in bron 15 past het loskoppelen van regenpijpen van het riool?",
      bronnen: [bron2025tv1("bron15"), bron2025tv1("bron16")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["afvoeren"],
        ["infiltreren"]
      ],
      formuleerhint: "Waar gaat regenwater NIET meer snel naartoe als je een regenpijp loskoppelt, en waar zakt het dan wél in?",
      scorepunten: [
        { punten: 1, beschrijving: "Draaiknop (minder) afvoeren én draaiknop (meer) infiltreren. Opmerking CV: het scorepunt alleen toekennen wanneer beide draaiknoppen juist zijn." }
      ],
      modelantwoord:
        "Draaiknop [[(minder) afvoeren]] en draaiknop [[(meer) infiltreren]].",
      examentip: "Je krijgt bij deze 1-puntsvraag alleen het punt als állebei de draaiknoppen goed zijn."
    },
    {
      id: "havo-2025-tv1-vr28",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Droogtebestrijding in Nederland",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 16. Volgens de toekomstscenario's van het IPCC en het KNMI zal in Nederland het neerslagregiem veranderen. Bij de inrichting van het landschap worden daarom klimaatadaptieve maatregelen genomen.",
      vraagtekst:
        "Beschrijf met een voorbeeld uit bron 16 in twee stappen dat bij de inrichting van het landschap rekening wordt gehouden met dit veranderende neerslagregiem.",
      bronnen: [bron2025tv1("bron16")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["bufferzone", "buffergebied", "meander", "stuw", "vasthouden", "opgeslagen"],
        ["droge periodes", "droogte", "gebruiken", "natte periodes"]
      ],
      formuleerhint: "Kies één maatregel uit bron 16 en koppel de twee extremen van het veranderende neerslagregiem: (1) wat gebeurt er in natte periodes? (2) waarvoor dient dat in droge periodes?",
      scorepunten: [
        { punten: 1, beschrijving: "Met bijvoorbeeld bufferzones of het weer laten meanderen van rivieren wordt (regen)water uit natte periodes opgeslagen / vastgehouden." },
        { punten: 1, beschrijving: "Om dit water vervolgens tijdens droge periodes te kunnen gebruiken." }
      ],
      modelantwoord:
        "1. Met bijvoorbeeld [[buffergebieden]] (of het weer laten [[meanderen]] van de beek) wordt regenwater uit [[natte periodes]] opgeslagen / vastgehouden.\n2. {{Om}} dit water vervolgens tijdens [[droge periodes]] te kunnen gebruiken.",
      examentip: "Het veranderende neerslagregiem betekent in Nederland zowel nattere pieken als drogere zomers — benoem ze dus allebei!"
    },
    {
      id: "havo-2025-tv1-vr29",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Droogtebestrijding in Nederland",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 16. De klimaatadaptieve maatregelen in bron 16 zijn genomen in het kader van integraal waterbeheer.",
      vraagtekst:
        "Geef voor twee klimaatadaptieve maatregelen uit bron 16 aan waarom dit maatregelen zijn die passen bij integraal waterbeheer.",
      bronnen: [bron2025tv1("bron16")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["buffergebied", "meander", "beschaduwing"],
        ["biodiversiteit", "natuur", "recreatie", "infiltratie", "vertragingstijd", "verdamping"]
      ],
      formuleerhint: "Integraal waterbeheer betekent meerdere functies tegelijk combineren. Noem dus bij ELKE maatregel minstens TWEE opbrengsten (bijv. water + natuur/recreatie).",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste maatregel met twee elementen van integraal waterbeheer, bijv.: buffergebieden → infiltratie + hogere biodiversiteit; meanders → langere vertragingstijd/lagere piekafvoer + waardevoller landschap/natuur/recreatie; beschaduwing → minder verdamping + hogere biodiversiteit." },
        { punten: 1, beschrijving: "Tweede juiste (andere) maatregel met twee elementen. Opmerking CV: alleen 1 scorepunt toekennen wanneer een antwoord twee elementen van integraal waterbeheer bevat." }
      ],
      modelantwoord:
        "1. [[Buffergebieden]] zorgen niet alleen voor [[infiltratie]] van regenwater, {{maar}} dragen ook bij aan een hogere [[biodiversiteit]].\n2. [[Meanders]] zorgen niet alleen voor een langere [[vertragingstijd / lagere piekafvoer]], {{maar}} ook voor hogere [[natuurwaarden / recreatiemogelijkheden]].",
      examentip: "Gebruik het patroon 'niet alleen…, maar ook…' zodat je zeker weet dat je per maatregel twee functies noemt."
    },
    {
      id: "havo-2025-tv1-vr30",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Droogtebestrijding in Nederland",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Welk",
      context:
        "Gebruik de bronnen 16 en 17 en het kaartenkatern. Bron 16 is gemaakt door een van de waterschappen voor hun eigen beheergebied.",
      vraagtekst:
        "Welk waterschap heeft bron 16 gemaakt?\nKies uit:\nA waterschap Aa en Maas (19)\nB waterschap Fryslân (2)\nC waterschap Schieland en Krimpenerwaard (13)\nD waterschap Zuiderzeeland (21)",
      bronnen: [bron2025tv1("bron16"), bron2025tv1("bron17"), kaartenkatern2025tv1("kaart Nederland Reliëf (p. 13) en Nederland (p. 8).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["a", "aa en maas", "19"]],
      formuleerhint: "Kijk naar de landschapskenmerken in bron 16 (reliëf, vrij afwaterende beek, stuwen, geen polderdijken op zeeklei). Welk waterschap ligt in Hoger Nederland?",
      scorepunten: [
        { punten: 1, beschrijving: "A: waterschap Aa en Maas (19)." }
      ],
      modelantwoord:
        "[[A]] — waterschap [[Aa en Maas]] (19).",
      examentip: "Aa en Maas ligt in het oosten van Noord-Brabant op hogere zandgronden met meanderende beken — de andere drie liggen in Laag-Nederland."
    },

    // OPGAVE 7 — Den Helder (Leefomgeving | 9 punten)
    {
      id: "havo-2025-tv1-vr31",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Den Helder",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 18 en 19. Hieronder staan drie uitspraken over de bronnen 18 en 19.\nUitspraak 1: tijdens de aanleg van Nieuw Den Helder werden vooral eengezinswoningen gebouwd met voor- en achtertuinen.\nUitspraak 2: de transformatie van de Golfstroombuurt is een voorbeeld van herstructurering.\nUitspraak 3: in Den Helder bestaat een duidelijk verband tussen economische en demografische bewonerskenmerken.",
      vraagtekst: "Geef voor elk van de uitspraken aan of deze juist of onjuist is.",
      bronnen: [bron2025tv1("bron18"), bron2025tv1("bron19")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["juist", "onjuist"]],
      aanvulling:
        "Officiële CvTE-aanvulling (HA-0131-a-25-1-c-A1): uitspraak 1 is veranderd van 'onjuist' naar 'juist / onjuist'. Toelichting: de stelling is multi-interpretabel. In de periode van wederopbouw werden in Nederland vooral portiekflats gebouwd, maar in Den Helder zijn in die periode ook eengezinswoningen met voor- en achtertuinen gebouwd.",
      formuleerhint: "Check de definitie van herstructurering (sloop/nieuwbouw uit bron 18) en vergelijk voor uitspraak 3 de kolommen '% hoge inkomens' en 'leeftijd' in de tabel van bron 19.",
      scorepunten: [
        { punten: 1, beschrijving: "Twee juiste antwoorden uit: uitspraak 1 = juist / onjuist (CvTE A1), uitspraak 2 = juist, uitspraak 3 = onjuist (2 juist = 1 pt; <2 juist = 0 pt)." },
        { punten: 1, beschrijving: "Alle drie de uitspraken juist (3 juist = 2 pt totaal)." }
      ],
      modelantwoord:
        "Uitspraak 1: [[juist / onjuist]] (CvTE-aanvulling A1)\nUitspraak 2: [[juist]]\nUitspraak 3: [[onjuist]]",
      examentip: "Golfstroombuurt (9% hoge inkomens) en Huisduinen (33% hoge inkomens) hebben vrijwel hetzelfde aandeel 65+ (30,6% vs. 29,9%): daarom is uitspraak 3 onjuist."
    },
    {
      id: "havo-2025-tv1-vr32",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Den Helder",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 18 en 19. Bij de transformatie van de Golfstroombuurt is rekening gehouden met demografische krimp.",
      vraagtekst:
        "Geef aan\n• waaruit blijkt dat bij de transformatie van de Golfstroombuurt rekening gehouden is met demografische krimp;\n• waarom de transformatie van de Golfstroombuurt kan leiden tot ruimtelijke en sociale segregatie.",
      bronnen: [bron2025tv1("bron18"), bron2025tv1("bron19")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["minder huizen", "minder woningen", "gesloopt", "parkachtig"],
        ["scheiding", "sociaaleconomische", "koopwoningen", "inkomen", "klassen"]
      ],
      formuleerhint: "Lees in de laatste alinea van bron 18 wat er voor de gesloopte flats in de plaats kwam (aantal en type woningen).",
      scorepunten: [
        { punten: 1, beschrijving: "Bij de transformatie van (een deel van) de Golfstroombuurt zijn minder huizen gebouwd dan er zijn gesloopt (of een antwoord van gelijke strekking)." },
        { punten: 1, beschrijving: "Door de grote / nieuwe (koop)huizen in de Golfstroombuurt kan een scheiding ontstaan tussen mensen uit verschillende sociaaleconomische klassen." }
      ],
      modelantwoord:
        "• Demografische krimp: er zijn in de Golfstroombuurt [[minder huizen gebouwd dan gesloopt]] (plaats voor koopwoningen in een parkachtige omgeving).\n• Segregatie: door de nieuwe/grotere koopwoningen kan een [[scheiding]] ontstaan tussen mensen uit verschillende [[sociaaleconomische klassen]].",
      examentip: "Koppel bij 'segregatie' altijd zowel het ruimtelijke deel (aparte buurt/woningen) als het sociale deel (verschillende inkomens/klassen)."
    },
    {
      id: "havo-2025-tv1-vr33",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Den Helder",
      vraagnummer: 33,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context:
        "Demografische krimp in Den Helder is een risico voor de leefbaarheid in de stad.",
      vraagtekst:
        "Leg dit risico uit aan de hand van het begrip drempelwaarde.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["drempelwaarde", "klanten", "bevolking", "afname"],
        ["leegstand", "sluit", "voorzieningenniveau", "leefbaarheid"]
      ],
      formuleerhint: "Gebruik de keten: bevolkingsafname → drempelwaarde / aantal klanten → wat gebeurt er met winkels en voorzieningen (leefbaarheid)?",
      scorepunten: [
        { punten: 1, beschrijving: "Door een afname van de bevolking zullen (sommige) voorzieningen niet meer voldoende klanten hebben (om te blijven bestaan) / de drempelwaarde niet meer halen (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor winkels leeg komen te staan / het voorzieningenniveau achteruitgaat (en de leefbaarheid achteruitgaat) (gevolg)." }
      ],
      modelantwoord:
        "{{Door}} een afname van de bevolking halen (sommige) voorzieningen hun [[drempelwaarde]] niet meer (te weinig klanten om te blijven bestaan), {{waardoor}} winkels leeg komen te staan en het [[voorzieningenniveau]] en de [[leefbaarheid]] achteruitgaan.",
      examentip: "Leg het begrip 'drempelwaarde' altijd in één korte bijzin uit (voldoende klanten om te blijven bestaan)."
    },
    {
      id: "havo-2025-tv1-vr34",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Den Helder",
      vraagnummer: 34,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 18 en 19 en het kaartenkatern. De economie van Den Helder is kwetsbaar. Toerisme biedt kansen om de economie van Den Helder te versterken.",
      vraagtekst:
        "Geef met bron 18 aan waardoor de economie van Den Helder kwetsbaar is.",
      bronnen: [bron2025tv1("bron18"), bron2025tv1("bron19"), kaartenkatern2025tv1("kaart Noord-Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["afhankelijk", "een sector", "marine", "koninklijke marine"]],
      formuleerhint: "Lees in de tweede alinea van bron 18 wie de grootste werkgever in de stad is.",
      scorepunten: [
        { punten: 1, beschrijving: "Uit het antwoord moet blijken dat de werkgelegenheid in Den Helder voor een groot deel afhankelijk is van één sector / de Koninklijke Marine." }
      ],
      modelantwoord:
        "De werkgelegenheid in Den Helder is voor een groot deel [[afhankelijk van één sector]], namelijk de [[Koninklijke Marine]] (eenzijdige economische structuur).",
      examentip: "Als een stad van één grote werkgever afhankelijk is en die krimpt of vertrekt, vallen er meteen veel banen weg."
    },
    {
      id: "havo-2025-tv1-vr35",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Den Helder",
      vraagnummer: 35,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 18 en 19 en het kaartenkatern. De economie van Den Helder is kwetsbaar. Toerisme biedt kansen om de economie van Den Helder te versterken.",
      vraagtekst:
        "Geef twee kenmerken van Den Helder die kunnen bijdragen aan het versterken van toerisme in de stad.",
      bronnen: [bron2025tv1("bron18"), bron2025tv1("bron19"), kaartenkatern2025tv1("kaart Noord-Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["forten", "erfgoed", "militair", "maritiem", "binnenstad"],
        ["texel", "strand", "duin", "kust"]
      ],
      formuleerhint: "Kijk in zowel de tekst en luchtfoto van bron 18/19 als op kaart Noord-Nederland (p. 9): wat trekt toeristen qua cultuur/geschiedenis én qua ligging/natuur?",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste kenmerk uit: (militair / maritiem) cultureel erfgoed (zoals oude forten); de historische binnenstad; de nabijheid van Texel; de nabijheid van stranden / duingebieden." },
        { punten: 1, beschrijving: "Tweede juiste (andere) kenmerk uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. Het [[(militair / maritiem) cultureel erfgoed]], zoals de oude [[forten]] (beschermd stadsgezicht).\n2. De ligging nabij [[stranden / duingebieden]] en [[Texel]] (ook goed: de historische binnenstad).",
      examentip: "Combineer gerust één cultureel kenmerk (forten/erfgoed) met één natuurlijk/liggingskenmerk (strand, duinen of Texel)."
    },

    // ========================================================================
    // CE HAVO 2025 TIJDVAK 2 (HA-0131-a-25-2) — 32 vragen, 65 punten
    // ========================================================================

    // OPGAVE 1 — De demografie van China (Wereld | 7 punten)
    {
      id: "havo-2025-tv2-vr01",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De demografie van China",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 1 en 2. De grafiek in bron 1 toont de demografische ontwikkeling van China. In bron 2 staan in willekeurige volgorde de bevolkingsdiagrammen van 1965, 1980, 2005 en 2025.",
      vraagtekst: "Noteer de letters van deze bevolkingsdiagrammen in de juiste chronologische volgorde van vroeger naar later.",
      bronnen: [bron2025tv2("bron1"), bron2025tv2("bron2")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["c - b - d - a", "cbda", "c, b, d, a"]],
      formuleerhint: "Kijk in elk diagram naar de breedte van de onderste leeftijdsgroepen (0–4 en 5–9 jaar) en schuif de geboortegolven stap voor stap naar boven.",
      scorepunten: [
        { punten: 1, beschrijving: "Opmerking CV: als door het weglaten van één foutief geplaatste letter een verder complete en foutloze reeks ontstaat, 1 punt." },
        { punten: 1, beschrijving: "Volledige reeks juist: c - b - d - a (totaal 2 punten)." }
      ],
      modelantwoord: "Chronologische volgorde (1965 → 1980 → 2005 → 2025): [[c - b - d - a]].",
      examentip: "Bij reeksvragen helpt het om eerst alleen het oudste (breedste basis = c) en het jongste (smalste basis/meeste vergrijzing = a) diagram vast te leggen."
    },
    {
      id: "havo-2025-tv2-vr02",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De demografie van China",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 1. Ondanks de eenkindpolitiek groeide de Chinese bevolking tussen 1980 en 2023 nog steeds. Dat hing samen met de leeftijdsopbouw.",
      vraagtekst: "Geef twee oorzaken waardoor de leeftijdsopbouw van China in die periode ervoor zorgde dat de bevolking toch toenam.",
      bronnen: [bron2025tv2("bron1")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["vruchtbare leeftijd", "grote groep", "veel kinderen"],
        ["jonge bevolking", "sterftecijfer", "levensverwachting"]
      ],
      formuleerhint: "Bevolkingsgroei hangt af van zowel het aantal geboorten als het aantal sterfgevallen. Hoe werkte de jonge opbouw op beide cijfers door?",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste oorzaak uit: veel Chinezen in de vruchtbare leeftijd (veel geboorten); jonge bevolkingsopbouw → laag sterftecijfer; stijgende levensverwachting." },
        { punten: 1, beschrijving: "Tweede juiste (andere) oorzaak uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. Door het grote aantal Chinezen in de [[vruchtbare leeftijd]] bleven er relatief veel kinderen geboren worden.\n2. Door de [[jonge bevolkingsopbouw]] was het [[sterftecijfer]] laag (ook goed: de [[levensverwachting]] nam toe).",
      examentip: "Dit heet demografisch momentum: zelfs bij weinig kinderen per vrouw groeit een jonge bevolking nog tientallen jaren door."
    },
    {
      id: "havo-2025-tv2-vr03",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De demografie van China",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 3 en het kaartenkatern. De provincies Ningxia, Tibet en Qinghai liggen in regio west.\nKenmerk 1: autonome provincie met vooral Chinese moslims (Hui-Chinezen).\nKenmerk 2: zeer dunbevolkte provincie in de Gobiwoestijn.\nKenmerk 3: provincie met lange regionale autonomie in een hooggebergte.",
      vraagtekst: "Geef bij elk kenmerk aan over welke provincie het gaat.",
      bronnen: [bron2025tv2("bron3"), kaartenkatern2025tv2("kaart China Administratieve indeling / Etnische groepen en regionale autonomie (p. 14) en Oost-Azië (p. 7).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["ningxia"], ["qinghai"], ["tibet"]],
      formuleerhint: "Leg de kaarten op p. 14 (provincies + etnische groepen) en p. 7 (hoogte en woestijn) naast elkaar.",
      scorepunten: [
        { punten: 1, beschrijving: "Alle drie juist: kenmerk 1 = Ningxia, kenmerk 2 = Qinghai, kenmerk 3 = Tibet." }
      ],
      modelantwoord: "Kenmerk 1: [[Ningxia]]\nKenmerk 2: [[Qinghai]]\nKenmerk 3: [[Tibet]]",
      examentip: "Controleer zowel de provincienaam als de geografische ligging op kaart p. 14; voor deze 1-puntsvraag moeten alle drie goed zijn."
    },
    {
      id: "havo-2025-tv2-vr04",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De demografie van China",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 3 en het kaartenkatern. Het stroomdiagram laat binnenlandse migratie (2010–2015) zien. In regio midden veranderde dat patroon daarna.",
      vraagtekst: "Geef aan\n• welke verandering optrad in het migratiepatroon in regio midden na de periode 2010 - 2015;\n• waardoor het migratiepatroon veranderde.",
      bronnen: [bron2025tv2("bron3"), kaartenkatern2025tv2("kaart China Mijnbouw, industrie en dienstverlening (p. 15) en Oost-Azië (p. 7).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["vertrekregio", "vestigingsregio", "omgekeerd"],
        ["economische activiteit", "werkgelegenheid", "industrie", "toegenomen"]
      ],
      formuleerhint: "Kijk in bron 3 wat regio midden in 2010–2015 vooral was (vertrek of vestiging?) en bedenk welk economisch pull-effect dit omkeerde.",
      scorepunten: [
        { punten: 1, beschrijving: "Regio midden veranderde van een vertrekregio naar een vestigingsregio." },
        { punten: 1, beschrijving: "De economische activiteit / werkgelegenheid is in regio midden toegenomen." }
      ],
      modelantwoord:
        "• Verandering: regio midden veranderde van een [[vertrekregio]] naar een [[vestigingsregio]].\n• Oorzaak: in regio midden is de [[economische activiteit / werkgelegenheid]] toegenomen.",
      examentip: "Gebruik bij migratievraagstukken de exacte begrippen 'vertrekregio' en 'vestigingsregio'."
    },

    // OPGAVE 2 — Pedego Electric Bikes (Wereld | 9 punten)
    {
      id: "havo-2025-tv2-vr05",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Pedego Electric Bikes",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik bron 4. Kies uit deze acht begrippen:\nde-industrialisatie, handelsbelemmering, industrialisatie, internationale arbeidsverdeling, offshoring, reshoring, ruilvoet, vrijhandel.",
      vraagtekst: "Noteer de letters a tot en met c uit bron 4 op je antwoordblad en schrijf achter elke letter het juiste begrip.",
      bronnen: [bron2025tv2("bron4")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["offshoring"], ["internationale arbeidsverdeling"], ["vrijhandel"]],
      formuleerhint: "Lees in bron 4 telkens de zin direct vóór ...a..., ...b... en ...c... om precies het passende begrip te kiezen.",
      scorepunten: [
        { punten: 1, beschrijving: "a = offshoring." },
        { punten: 1, beschrijving: "b = internationale arbeidsverdeling." },
        { punten: 1, beschrijving: "c = vrijhandel." }
      ],
      modelantwoord: "a: [[offshoring]]\nb: [[internationale arbeidsverdeling]]\nc: [[vrijhandel]]",
      examentip: "Verwar offshoring (verplaatsen naar het buitenland) niet met reshoring (terughalen naar het eigen land)."
    },
    {
      id: "havo-2025-tv2-vr06",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Pedego Electric Bikes",
      vraagnummer: 6,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "De mondiale productieketen van Pedego-fietsen kon ontstaan door tijd-ruimtecompressie.",
      vraagtekst: "Geef met twee verschillende technologische ontwikkelingen aan dat tijd-ruimtecompressie heeft geleid tot mondialisering van deze productieketen.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["transport", "containerschip", "vliegtuig", "goedkoop"],
        ["ict", "communicatie", "internet", "mobiel"]
      ],
      formuleerhint: "Tijd-ruimtecompressie rust op twee pijlers: hoe beweeg je spullen snel/goedkoop over de wereld en hoe stem je dat digitaal af?",
      scorepunten: [
        { punten: 1, beschrijving: "Transporttechnologie (bijv. containerschepen / vliegtuigen): goederen/grondstoffen kunnen goedkoop wereldwijd vervoerd worden." },
        { punten: 1, beschrijving: "Informatie- en communicatietechnologie (bijv. mobiele telefonie / internet): mondiale communicatie is makkelijker geworden." }
      ],
      modelantwoord:
        "1. [[Transporttechnologie]] (zoals containerschepen/vliegtuigen) maakt goedkoop vervoer van onderdelen en grondstoffen mogelijk.\n2. [[ICT]] (zoals internet en mobiele telefonie) maakt snelle mondiale communicatie en aansturing mogelijk.",
      examentip: "Noem naast de techniek (bijv. containerschepen) altijd ook het effect (goedkoper/sneller wereldwijd vervoer)."
    },
    {
      id: "havo-2025-tv2-vr07",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Pedego Electric Bikes",
      vraagnummer: 7,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 5. De grafiek toont het marktaandeel elektrische fietsen in vier landen.",
      vraagtekst: "Geef voor de stijging van het aandeel elektrische fietsen in Nederland en Duitsland\n• een demografische oorzaak;\n• een economische oorzaak.",
      bronnen: [bron2025tv2("bron5")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["vergrijz", "ouderen"],
        ["welvaart", "prijs", "gedaald", "concurrentie"]
      ],
      formuleerhint: "Welke leeftijdsgroep groeit sterk in zowel Nederland als Duitsland, en wat maakt een e-bike voor hen betaalbaar?",
      scorepunten: [
        { punten: 1, beschrijving: "Demografisch: Nederland en Duitsland hebben te maken met een vergrijzende bevolking." },
        { punten: 1, beschrijving: "Economisch: hoge welvaart (onder ouderen) — OF: prijs van elektrische fietsen is (door concurrentie) gedaald." }
      ],
      modelantwoord:
        "• Demografisch: Nederland en Duitsland hebben een [[vergrijzende bevolking]].\n• Economisch: de [[welvaart]] (onder ouderen) is hoog (of: de [[prijs]] van e-bikes is door concurrentie gedaald).",
      examentip: "Zorg dat elk bolletje echt bij de gevraagde dimensie past."
    },
    {
      id: "havo-2025-tv2-vr08",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Pedego Electric Bikes",
      vraagnummer: 8,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 4. In 2018 verhoogde de VS de importbelasting op elektrische fietsen uit China tot 25% om werkgelegenheid in eigen land te stimuleren.",
      vraagtekst: "Beredeneer waarom het verhogen van deze importbelasting kan leiden tot meer werkgelegenheid in de Verenigde Staten.",
      bronnen: [bron2025tv2("bron4")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["duurder", "import", "importbelasting"],
        ["in de verenigde staten", "produceren", "eigen land", "werkgelegenheid"]
      ],
      formuleerhint: "Gebruik een oorzaak-gevolgketen: hogere importbelasting → wat gebeurt er met de prijs? → welke keuze maken fabrikanten dan?",
      scorepunten: [
        { punten: 1, beschrijving: "Door hogere importbelasting worden geïmporteerde elektrische fietsen duurder in de VS." },
        { punten: 1, beschrijving: "Zodat fietsfabrikanten gestimuleerd/gedwongen worden om in de VS zelf te gaan produceren (extra werkgelegenheid)." }
      ],
      modelantwoord:
        "{{Door}} de hogere importbelasting worden geïmporteerde e-bikes in de VS [[duurder]], {{zodat}} fabrikanten worden verleid of gedwongen om in de [[Verenigde Staten te gaan produceren]] (wat banen oplevert).",
      examentip: "Sla de tussenstap 'geïmporteerde fietsen worden duurder' niet over."
    },

    // OPGAVE 3 — De Nyiragongo (Aarde | 8 punten)
    {
      id: "havo-2025-tv2-vr09",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · De Nyiragongo",
      vraagnummer: 9,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Gebruik de bronnen 6 en 7 en de kaart Aarde Platentektoniek. De Nyiragongo ligt in een slenk in Oost-Afrika.",
      vraagtekst: "Beschrijf in drie stappen het ontstaan van deze slenk. Begin je beschrijving met de plaatbeweging in dit gebied.",
      bronnen: [bron2025tv2("bron6"), bron2025tv2("bron7"), kaartenkatern2025tv2("kaart Aarde Platentektoniek (p. 10).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["rek", "divergent", "afrikaanse plaat"],
        ["afschuivingsbreuk", "breuken"],
        ["naar beneden", "lager", "schuiven", "aardkorst"]
      ],
      formuleerhint: "Nummer je drie schakels: (1) welk type beweging? (2) wat gebeurt er met de gesteentelaag? (3) hoe verplaatst een blok aardkorst langs de breuk?",
      scorepunten: [
        { punten: 1, beschrijving: "Er vindt rek / divergente plaatbeweging plaats in de Afrikaanse plaat." },
        { punten: 1, beschrijving: "Daardoor ontstaan (afschuivings)breuken." },
        { punten: 1, beschrijving: "Stukken van de aardkorst schuiven langs deze breuken naar beneden (komen lager te liggen)." }
      ],
      modelantwoord:
        "1. In de Afrikaanse plaat vindt [[rek / een divergente plaatbeweging]] plaats.\n2. {{Hierdoor}} ontstaan [[(afschuivings)breuken]].\n3. Stukken van de [[aardkorst]] schuiven langs die breuken [[naar beneden]], zodat een slenk ontstaat.",
      examentip: "Bij een slenk is het exacte woord 'afschuivingsbreuk' (rek → afschuiving) een sterk vakbegrip."
    },
    {
      id: "havo-2025-tv2-vr10",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · De Nyiragongo",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 6. Bij effusieve uitbarstingen van de Nyiragongo komen meestal weinig aardbevingen vooraf.",
      vraagtekst: "Geef een kenmerk van de lava waardoor uitbarstingen van de Nyiragongo effusief zijn.",
      bronnen: [bron2025tv2("bron6")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["vloeibaar", "lage viscositeit", "dun", "ontgast makkelijk"]],
      formuleerhint: "Wat is het tegenovergestelde van taaie, stroperige lava bij explosieve vulkanen?",
      scorepunten: [
        { punten: 1, beschrijving: "De lava is zeer vloeibaar / heeft een lage viscositeit — OF: de lava ontgast makkelijk." }
      ],
      modelantwoord: "De lava is [[zeer vloeibaar]] (heeft een [[lage viscositeit]]) / [[ontgast makkelijk]].",
      examentip: "Eén kenmerk is genoeg voor 1 punt."
    },
    {
      id: "havo-2025-tv2-vr11",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · De Nyiragongo",
      vraagnummer: 11,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik bron 6.",
      vraagtekst: "Leg uit waardoor uitbarstingen van de Nyiragongo nauwelijks vooraf worden gegaan door aardbevingen.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron6")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["open verbinding", "niet afgedekt", "lavameer"],
        ["geen druk", "magmakamer", "opgebouwd"]
      ],
      formuleerhint: "Kijk naar de kraterfoto in bron 6: zit er een dichte 'kurk' op de vulkaan of is het systeem open naar de lucht?",
      scorepunten: [
        { punten: 1, beschrijving: "Het lavameer is niet afgedekt door gesteentelagen / staat in open verbinding met de lucht (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor er geen druk wordt opgebouwd in de magmakamer (en dus geen aardbevingen ontstaan) (gevolg)." }
      ],
      modelantwoord:
        "Het [[lavameer]] in de krater is [[niet afgedekt]] en staat in [[open verbinding met de lucht]], {{waardoor}} er [[geen druk]] wordt opgebouwd in de magmakamer (en dus vrijwel geen aardbevingen ontstaan).",
      examentip: "Let erop dat de oorzaak ('open/niet afgedekt') en het gevolg ('geen drukopbouw') beide expliciet verbonden zijn."
    },
    {
      id: "havo-2025-tv2-vr12",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · De Nyiragongo",
      vraagnummer: 12,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik de bronnen 6 en 7 en het kaartenkatern. De Nyiragongo stoot vrijwel constant giftige gassen en dampen uit.",
      vraagtekst: "Leg uit dat de inwoners van Goma daar normaal gesproken weinig last van hebben.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron6"), bron2025tv2("bron7"), kaartenkatern2025tv2("kaart Aarde Luchtdruk en Wind (p. 12).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["zuidoostpassaat", "passaat"],
        ["goma", "vandaan", "ten zuiden", "weggeblazen"]
      ],
      formuleerhint: "Check de ligging van Goma t.o.v. de vulkaan (bron 6) en lees de windrichting nabij de evenaar af op kaart p. 12.",
      scorepunten: [
        { punten: 1, beschrijving: "In dit gebied overheerst de zuidoostpassaat (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor de gassen/dampen van de ten zuiden van de vulkaan gelegen stad Goma vandaan worden geblazen (gevolg)." }
      ],
      modelantwoord:
        "Rond de Nyiragongo overheerst de [[zuidoostpassaat]], {{waardoor}} giftige gassen en dampen van de (ten zuiden van de vulkaan gelegen) stad [[Goma vandaan worden geblazen]].",
      examentip: "Gebruik altijd de volledige windnaam (zuidoostpassaat) in plaats van alleen 'de wind'."
    },

    // OPGAVE 4 — Monument Valley (Aarde | 8 punten)
    {
      id: "havo-2025-tv2-vr13",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Monument Valley",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 8. Monument Valley bestaat vooral uit dikke lagen zandsteen.",
      vraagtekst: "Geef aan\n• tot welke hoofdgroep van gesteenten zandsteen behoort;\n• door welk proces in de gesteentekringloop zandsteen ontstaat.",
      bronnen: [bron2025tv2("bron8")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["sedimentgesteente"],
        ["samengedrukt", "sedimentatie", "verhard"]
      ],
      formuleerhint: "Check in bron 8 welke stap na het afzetten van zandlagen volgt om er hard gesteente van te maken.",
      scorepunten: [
        { punten: 1, beschrijving: "Zandsteen behoort tot de sedimentgesteenten." },
        { punten: 1, beschrijving: "Zand wordt samengedrukt tot zandsteen (sedimentvorming/verharding)." }
      ],
      modelantwoord:
        "• Hoofdgroep: [[sedimentgesteente]].\n• Proces: zandlagen worden [[samengedrukt]] (en verkit) tot zandsteen.",
      examentip: "Lees het woord 'samengedrukt' direct uit de toelichting van bron 8."
    },
    {
      id: "havo-2025-tv2-vr14",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Monument Valley",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik bron 8.",
      vraagtekst: "Leg uit waardoor verwering tot de opvallende vorm van de rotsformaties in Monument Valley geleid heeft.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron8")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["niet even hard", "hardheid", "verschillende"],
        ["even snel", "op dezelfde manier", "verweren"]
      ],
      formuleerhint: "Waarom ontstaan er trappen, steile randen en losstaande torens in een gelaagd gesteente?",
      scorepunten: [
        { punten: 1, beschrijving: "De gesteentelagen zijn niet allemaal even hard (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor de lagen niet allemaal even snel / niet op dezelfde manier verweren (gevolg)." }
      ],
      modelantwoord:
        "De gesteentelagen in Monument Valley zijn [[niet allemaal even hard]], {{waardoor}} ze [[niet even snel]] (of niet op dezelfde manier) [[verweren]].",
      examentip: "Koppel 'verschil in hardheid' direct met 'waardoor' aan 'verschil in verweringssnelheid'."
    },
    {
      id: "havo-2025-tv2-vr15",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Monument Valley",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 8 en het kaartenkatern.",
      vraagtekst: "Geef aan\n• in welke landschapszone Monument Valley ligt;\n• waardoor verweringsmateriaal in deze landschapszone minder goed wordt vastgehouden dan in de gematigde zone.",
      bronnen: [bron2025tv2("bron8"), kaartenkatern2025tv2("kaart Aarde Landschapszones (p. 13) en Noord-Amerika zuidelijk deel en Midden-Amerika (p. 6).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["aride", "semi-aride", "steppe", "woestijn", "halfwoestijn"],
        ["vegetatie", "begroeiing", "planten"]
      ],
      formuleerhint: "Lees de landschapszone in het zuidwesten van de VS af op kaart p. 13 en vergelijk de begroeiing met de gematigde zone.",
      scorepunten: [
        { punten: 1, beschrijving: "(Semi-aride en) aride zone / steppe / woestijn en halfwoestijn." },
        { punten: 1, beschrijving: "Er is weinig / geen vegetatie (die verweringsmateriaal met wortels vasthoudt)." }
      ],
      modelantwoord:
        "• Landschapszone: de [[(semi-aride en) aride zone]] (steppe / woestijn en halfwoestijn).\n• Oorzaak: er is nauwelijks of geen [[vegetatie]] om verweringsmateriaal vast te houden.",
      examentip: "De naam van de kaart (Aarde Landschapszones) geeft het precieze antwoord voor het eerste punt."
    },
    {
      id: "havo-2025-tv2-vr16",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Monument Valley",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik de bronnen 9 en 10. Ten noorden van Monument Valley liggen diepe meanders in de rivier de San Juan.",
      vraagtekst: "Leg uit waardoor meanders in de San Juan zich minder makkelijk verleggen dan meanders in de Amazone.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron9"), bron2025tv2("bron10")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["hard gesteente", "sediment", "debiet", "stroomsnelheid"],
        ["erosie", "buitenbochten", "langzamer"]
      ],
      formuleerhint: "Vergelijk beide foto's (bron 9 en 10): waarin snijdt de rivier zich in, óf hoe groot is de waterafvoer/stroomsnelheid, en wat betekent dat voor erosie in buitenbochten?",
      scorepunten: [
        { punten: 1, beschrijving: "San Juan is uitgesleten in (hard) gesteente en de Amazone in sediment — OF: het debiet/de stroomsnelheid van de San Juan is lager dan bij de Amazone (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor de erosie (in buitenbochten) bij de San Juan langzamer gaat dan bij de Amazone (gevolg)." }
      ],
      modelantwoord:
        "De meanders in de San Juan zijn in [[hard gesteente]] uitgesleten, {{terwijl}} die in de Amazone in los [[sediment]] liggen (of: de San Juan heeft een lager [[debiet / stroomsnelheid]]), {{waardoor}} [[erosie]] in de buitenbochten bij de San Juan [[langzamer]] gaat.",
      examentip: "Gebruik beide rivieren in je vergelijking ('terwijl') zodat je de relatie volledig maakt."
    },

    // OPGAVE 5 — Inheemse talen in Brazilië (Gebieden | 8 punten)
    {
      id: "havo-2025-tv2-vr17",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Inheemse talen in Brazilië",
      vraagnummer: 17,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik bron 11 en het kaartenkatern. In het noordwesten van Brazilië ontstonden veel verschillende talen.",
      vraagtekst: "Leg uit dat juist daar veel verschillende talen konden ontstaan.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron11"), kaartenkatern2025tv2("kaart Aarde Landschapszones (p. 13) en Brazilië (p. 8).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["regenwoud", "ondoordringbaar", "moeilijk begaanbaar"],
        ["weinig contact", "geen contact", "geisoleerd", "talen"]
      ],
      formuleerhint: "Wat voor landschap ligt in Noordwest-Brazilië en wat betekent dat voor het contact tussen verschillende inheemse groepen?",
      scorepunten: [
        { punten: 1, beschrijving: "Noordwest-Brazilië bestaat uit ondoordringbaar / moeilijk begaanbaar (regen)woud (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor inheemse groepen onderling weinig/geen contact hadden en aparte talen ontstonden (gevolg)." }
      ],
      modelantwoord:
        "Het noordwesten van Brazilië bestaat uit moeilijk begaanbaar, ondoordringbaar [[(regen)woud]], {{waardoor}} inheemse bevolkingsgroepen onderling [[weinig contact]] hadden en er veel verschillende talen ontstonden.",
      examentip: "Het begrip 'isolatie' / 'weinig onderling contact' vormt de brug tussen fysieke geografie (regenwoud) en cultuur (taal)."
    },
    {
      id: "havo-2025-tv2-vr18",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Inheemse talen in Brazilië",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Tijdens de koloniale periode veranderde het aantal talen in Brazilië sterk.",
      vraagtekst: "Geef een oorzaak waardoor het aantal talen in Brazilië\n• in het begin van de koloniale periode toenam;\n• later tijdens de koloniale periode juist afnam.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["portugees", "europese talen", "afrikaanse talen", "geintroduceerd"],
        ["lingua franca", "onderdrukt", "ziekten", "uitgestorven"]
      ],
      formuleerhint: "Denk bij het begin aan nieuwe bevolkingsgroepen die naar Brazilië kwamen, en later aan overheersing, taalbeleid en ziektes.",
      scorepunten: [
        { punten: 1, beschrijving: "Begin koloniale periode: Europese talen / Portugees / Afrikaanse talen werden geïntroduceerd." },
        { punten: 1, beschrijving: "Later: Portugees werd lingua franca / inheemse talen onderdrukt — OF: inheemse groepen stierven uit door (Europese) ziekten." }
      ],
      modelantwoord:
        "• Toename (begin): [[Europese / Afrikaanse talen]] (zoals Portugees) werden in Brazilië geïntroduceerd.\n• Afname (later): Portugees werd de [[lingua franca]] en inheemse talen werden onderdrukt (of: inheemse groepen stierven uit door [[Europese ziekten]]).",
      examentip: "Gebruik hier het vakbegrip 'lingua franca' voor de gemeenschappelijke voertaal."
    },
    {
      id: "havo-2025-tv2-vr19",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Inheemse talen in Brazilië",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 11. De stippenkaart in bron 11 toont geen volledig beeld van de culturele diversiteit in Brazilië.",
      vraagtekst: "Geef\n• hiervoor een reden vanuit de sociaal-culturele dimensie;\n• een reden waarom deze stippenkaart geen geschikte kaartvorm is om de spreiding van talen weer te geven.",
      bronnen: [bron2025tv2("bron11")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["andere culturele aspecten", "religie", "identificeren"],
        ["aantal mensen", "sprekers", "taalfamilies", "niet-inheemse"]
      ],
      formuleerhint: "Kijk naast taal ook naar andere cultuurkenmerken, en let op wat een stip in de legenda van bron 11 precies wél en níét laat zien.",
      scorepunten: [
        { punten: 1, beschrijving: "Sociaal-cultureel: mensen kunnen zich op basis van andere culturele aspecten dan taal (zoals religie) identificeren met een groep." },
        { punten: 1, beschrijving: "Kaartkritiek: de stippen geven niet het aantal sprekers aan (alleen de spreiding) — OF: de kaart toont taalfamilies i.p.v. aantallen (niet-inheemse) talen." }
      ],
      modelantwoord:
        "• Sociaal-cultureel: cultuur omvat ook [[andere aspecten dan taal]] (zoals [[religie]]).\n• Kaartvorm: de stippen laten [[niet zien hoeveel mensen]] een taal spreken (alleen dát de taal er voorkomt; of: het gaat om taalfamilies, niet om alle niet-inheemse talen).",
      examentip: "Bij vragen over kaartkritiek loont het altijd om te checken: missen er aantallen of schaalverschillen?"
    },
    {
      id: "havo-2025-tv2-vr20",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · Inheemse talen in Brazilië",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 12. Stelling: de voorlichting en workshops van de Pataxó in Paraty dragen bij aan een betere beeldvorming van inheemse bevolkingsgroepen in Brazilië.",
      vraagtekst: "Geef een argument\n• voor deze stelling;\n• tegen deze stelling.",
      bronnen: [bron2025tv2("bron12")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["kennis", "leren", "gebruiken", "toeristen", "schoolkinderen"],
        ["stereotype", "pretpark", "geld verdienen", "klein", "een van de vele"]
      ],
      formuleerhint: "Geef één duidelijk positief effect (voorlichting/kennis) én één kritische kanttekening uit bron 12 (representativiteit of beeldvorming voor toeristen).",
      scorepunten: [
        { punten: 1, beschrijving: "Voor: door toeristen / schoolkinderen te leren over traditionele gebruiken neemt de kennis over de Pataxó toe." },
        { punten: 1, beschrijving: "Tegen: het kan als stereotypen / 'pretparkervaring' worden gezien — OF: de Pataxó is relatief klein / slechts één van de vele inheemse groepen." }
      ],
      modelantwoord:
        "• Voor: bezoekers en schoolkinderen leren over traditionele gebruiken, {{waardoor}} de [[kennis]] over de Pataxó toeneemt.\n• Tegen: het risico bestaat op [[stereotypen / een 'pretparkervaring']] voor toeristen (of: de Pataxó-gemeenschap is slechts [[één van de vele]] inheemse volken).",
      examentip: "Gebruik bij een stellingvraag nooit alleen je mening; onderbouw beide kanten met een concreet argument."
    },

    // OPGAVE 6 — De cerrado, de Braziliaanse savanne (Gebieden | 9 punten)
    {
      id: "havo-2025-tv2-vr21",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · De cerrado, de Braziliaanse savanne",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 13 en het kaartenkatern. De cerrado heeft naast savanne ook kenmerken van twee andere landschappen.",
      vraagtekst: "Geef\n• van de cerrado de letters van het klimaat volgens het klimaatsysteem van Köppen;\n• de Braziliaanse namen van de twee andere landschappen waarvan de cerrado ook kenmerken heeft.",
      bronnen: [bron2025tv2("bron13"), kaartenkatern2025tv2("kaart Aarde Klimaatgebieden en zeestromen (p. 11) en Brazilië (p. 8).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["aw"], ["selva", "caatinga"]],
      formuleerhint: "Check de tweelettercode van het savanneklimaat op kaart p. 11 en bedenk welke Braziliaanse namen horen bij tropisch regenwoud en droog struik-/grasland.",
      scorepunten: [
        { punten: 1, beschrijving: "Köppen-letters: Aw." },
        { punten: 1, beschrijving: "Twee Braziliaanse landschapsnamen: selva en caatinga." }
      ],
      modelantwoord: "• Klimaat (Köppen): [[Aw]].\n• Braziliaanse namen: [[selva]] en [[caatinga]].",
      examentip: "Let op het verschil tussen de algemene namen (regenwoud/steppe) en de gevraagde Braziliaanse namen (selva/caatinga)."
    },
    {
      id: "havo-2025-tv2-vr22",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · De cerrado, de Braziliaanse savanne",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik de bronnen 13 tot en met 15. De overgang van cerradão naar campo limpo zie je op nationaal en op lager schaalniveau.",
      vraagtekst: "Geef aan waardoor de overgang van cerradão naar campo limpo veroorzaakt wordt\n• op nationaal schaalniveau;\n• op een lager schaalniveau.",
      bronnen: [bron2025tv2("bron13"), bron2025tv2("bron14"), bron2025tv2("bron15")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["neerslag", "hoeveelheid neerslag"],
        ["rivier", "hoogteligging", "relief"]
      ],
      formuleerhint: "Wat verandert er op landelijk niveau van zuidwest naar noordoost, en wat zie je lokaal in het landschap op de foto in bron 15?",
      scorepunten: [
        { punten: 1, beschrijving: "Nationaal schaalniveau: verschillen in de hoeveelheid neerslag." },
        { punten: 1, beschrijving: "Lager schaalniveau: aanwezigheid van rivieren — OF: verschillen in hoogteligging / reliëf." }
      ],
      modelantwoord:
        "• Nationaal schaalniveau: de [[hoeveelheid neerslag]] neemt af richting het noordoosten.\n• Lager schaalniveau: de [[aanwezigheid van rivieren]] (of verschillen in [[hoogteligging / reliëf]]).",
      examentip: "Op bron 15 zie je direct donkere stroken bomen langs de beken/rivieren en op de hellingen."
    },
    {
      id: "havo-2025-tv2-vr23",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · De cerrado, de Braziliaanse savanne",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Gebruik bron 16 en het kaartenkatern. Brasília heeft een duidelijke droge periode (mei–september).",
      vraagtekst: "Beschrijf in drie stappen het ontstaan van deze periode met weinig neerslag. Begin je beschrijving met de ligging van de ITCZ in deze periode.",
      bronnen: [bron2025tv2("bron16"), kaartenkatern2025tv2("kaart Aarde Luchtdruk en Wind (p. 12) en Brazilië (p. 8).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["itcz", "ten noorden", "evenaar"],
        ["hogedruk", "dalende lucht", "opwarmt"],
        ["wolken oplossen", "meer waterdamp", "geen condensatie"]
      ],
      formuleerhint: "Bouw precies 3 schakels: (1) waar ligt de ITCZ? → (2) welk luchtdrukgebied / verticale beweging heerst dan bij Brasília? → (3) wat doet opwarmende lucht met wolken/waterdamp?",
      scorepunten: [
        { punten: 1, beschrijving: "De ITCZ ligt in deze periode ten noorden van de evenaar / in het noorden van Brazilië." },
        { punten: 1, beschrijving: "Daardoor staat de cerrado onder invloed van een hogedrukgebied / dalende luchtstromen (waarin lucht opwarmt)." },
        { punten: 1, beschrijving: "In opwarmende lucht lossen wolken op / kan de lucht meer waterdamp bevatten (geen neerslag)." }
      ],
      modelantwoord:
        "1. In de droge periode ligt de [[ITCZ ten noorden van de evenaar]] / in het noorden van Brazilië.\n2. {{Waardoor}} de cerrado onder invloed komt van een [[hogedrukgebied / dalende luchtstromen]], waarin lucht [[opwarmt]].\n3. In opwarmende lucht lossen [[wolken op]] (en kan lucht meer waterdamp bevatten), {{zodat}} er weinig neerslag valt.",
      examentip: "Dit is een vaste 3-stappenketen op het examen: schuiven ITCZ → dalende lucht/hogedruk → opwarming/wolken oplossen."
    },
    {
      id: "havo-2025-tv2-vr24",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · De cerrado, de Braziliaanse savanne",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D · Brazilië",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "De cerrado wordt steeds vaker omgezet voor sojateelt.",
      vraagtekst: "Leg uit welk effect de teelt van soja op de biodiversiteit in de cerrado heeft.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["oorspronkelijke vegetatie", "verwijderd", "een type gewas", "monocultuur"],
        ["soortenrijkdom", "biodiversiteit", "neemt af"]
      ],
      formuleerhint: "Koppel de verandering van het landschap (wat vervangt wat?) met 'waardoor' aan het gevolg voor de variatie aan soorten.",
      scorepunten: [
        { punten: 1, beschrijving: "Oorspronkelijke vegetatie maakt plaats voor één type gewas / eentonige begroeiing (soja) (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor de soortenrijkdom / variatie / biodiversiteit afneemt (gevolg)." }
      ],
      modelantwoord:
        "Voor de teelt van soja wordt de oorspronkelijke vegetatie vervangen door [[één type gewas]] (eentonige [[monocultuur]]), {{waardoor}} de [[soortenrijkdom / biodiversiteit]] in de cerrado afneemt.",
      examentip: "Leg het woord 'monocultuur' altijd even uit ('één gewas op grote schaal')."
    },

    // OPGAVE 7 — Het Reevediep bij Kampen (Leefomgeving | 8 punten)
    {
      id: "havo-2025-tv2-vr25",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Het Reevediep bij Kampen",
      vraagnummer: 25,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Menselijk handelen in stroomgebieden beïnvloedt de vertragingstijd, het regiem en de afvoer.",
      vraagtekst: "Geef twee voorbeelden van menselijk handelen in stroomgebieden die geleid hebben tot een kortere vertragingstijd, een onregelmatiger regiem en een verhoogde piekafvoer.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [["verstening"], ["ontbossing"], ["kanalisatie"], ["ontwatering"]],
      formuleerhint: "Noem twee ingrepen waardoor regenwater minder goed in de grond zakt of sneller naar de rivier stroomt.",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste voorbeeld uit: verstening, ontbossing, kanalisatie, ontwatering." },
        { punten: 1, beschrijving: "Tweede juiste (andere) voorbeeld uit dezelfde lijst." }
      ],
      modelantwoord: "1. [[Verstening]] (en/of [[ontbossing]]).\n2. [[Kanalisatie]] (en/of [[ontwatering]]).",
      examentip: "Gebruik niet meer dan twee voorbeelden; alleen de eerste twee worden beoordeeld."
    },
    {
      id: "havo-2025-tv2-vr26",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Het Reevediep bij Kampen",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 17 en het kaartenkatern. De hoogwatergeul het Reevediep ligt ten zuiden van Kampen.",
      vraagtekst: "Geef twee redenen waarom het Reevediep juist ten zuiden van Kampen aangelegd is.",
      bronnen: [bron2025tv2("bron17"), kaartenkatern2025tv2("kaart Midden-Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["voordat", "wateroverlast", "minder gevoelig"],
        ["weinig mensen", "weinig bebouwing", "kortste", "vossemeer"]
      ],
      formuleerhint: "Let op de stroomrichting van de IJssel, de hoeveelheid bebouwing ten zuiden van de stad en de afstand naar het Vossemeer/IJsselmeer.",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juiste reden uit: water wordt afgevoerd vóórdat het Kampen bereikt (minder wateroverlast); ten zuiden van Kampen weinig bebouwing/inwoners; kortste route naar Vossemeer / IJsselmeer." },
        { punten: 1, beschrijving: "Tweede juiste (andere) reden uit dezelfde lijst." }
      ],
      modelantwoord:
        "1. Overtollig IJsselwater wordt al afgevoerd [[vóórdat het Kampen bereikt]], zodat de stad minder risico op wateroverlast loopt.\n2. Ten zuiden van Kampen ligt [[relatief weinig bebouwing]] (ook goed: dit is de [[kortste route]] naar het Vossemeer/IJsselmeer).",
      examentip: "Combineer gerust één waterveiligheidsreden met één ruimtelijk argument (bebouwing/route)."
    },
    {
      id: "havo-2025-tv2-vr27",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Het Reevediep bij Kampen",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 1,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon",
      context: "Gebruik de bronnen 17 en 18.",
      vraagtekst: "Toon met de bronnen aan waardoor de aanleg van het Reevediep een voorbeeld is van integraal waterbeheer.",
      bronnen: [bron2025tv2("bron17"), bron2025tv2("bron18")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["afvoeren", "vertragingstijd", "piekafvoer"],
        ["natuur", "recreatie", "vasthouden", "landschap"]
      ],
      formuleerhint: "Noem expliciet TWEE verschillende doelen/functies die in bron 17 en 18 zichtbaar gecombineerd worden.",
      scorepunten: [
        { punten: 1, beschrijving: "Combineert twee elementen van integraal waterbeheer, bijv.: waterafvoer + vasthouden in uiterwaarden, OF lagere piekafvoer + hogere natuurwaarden/recreatie. (Opmerking CV: alleen 1 pt bij twee elementen!)" }
      ],
      modelantwoord:
        "De aanleg van het Reevediep zorgt niet alleen voor een langere [[vertragingstijd / lagere piekafvoer]] (of afvoer van overtollig water), {{maar}} ook voor hogere [[natuurwaarden]] en [[recreatiemogelijkheden]] (zichtbaar op bron 18).",
      examentip: "Gebruik 'niet alleen…, maar ook…' zodat beide elementen van integraal waterbeheer erin staan."
    },
    {
      id: "havo-2025-tv2-vr28",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Het Reevediep bij Kampen",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Gebruik bron 17 en het kaartenkatern. In de winter van 2023 stroomde het Reevediep tijdens een noordwesterstorm vol.",
      vraagtekst: "Beschrijf in drie stappen waardoor het Reevediep juist toen volstroomde met water.",
      bronnen: [bron2025tv2("bron17"), kaartenkatern2025tv2("kaart Midden-Nederland (p. 9).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["winter", "veel water", "ijssel"],
        ["noordwesterstorm", "opgestuwd", "oostelijke oever", "vossemeer", "ijsselmeer", "ketelmeer"],
        ["extra hoog", "overtollig water", "reevediep"]
      ],
      formuleerhint: "Koppel de twee natuurfactoren uit de vraagstelling: (1) rivierafvoer in de winter; (2) windeffect op het meer; (3) het gecombineerde gevolg voor de waterstand.",
      scorepunten: [
        { punten: 1, beschrijving: "In de winter voert de IJssel veel water af." },
        { punten: 1, beschrijving: "Een noordwesterstorm stuwt water op tegen de oostelijke oever van het IJsselmeer/Vossemeer/Ketelmeer (in de monding van de IJssel)." },
        { punten: 1, beschrijving: "Door de combinatie wordt de waterstand extra hoog, zodat het Reevediep overtollig water opvangt/afvoert." }
      ],
      modelantwoord:
        "1. In de winterperiode voert de IJssel [[veel water]] af.\n2. Tijdens een [[noordwesterstorm]] wordt water tegen de oostelijke oever van het [[IJsselmeer / Ketelmeer / Vossemeer]] opgestuwd.\n3. Door die combinatie stijgt de [[waterstand]] extra hoog, {{waardoor}} het Reevediep volstroomt om overtollig water af te voeren.",
      examentip: "Bij dubbele pieksituaties (rivier + stormopzet) moet je beide kanten afzonderlijk benoemen én samenvoegen."
    },

    // OPGAVE 8 — De Afrikaanderwijk in Rotterdam (Leefomgeving | 8 punten)
    {
      id: "havo-2025-tv2-vr29",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · De Afrikaanderwijk in Rotterdam",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 19. De Afrikaanderwijk behoorde tot de eerste multiculturele wijken in Nederland.",
      vraagtekst: "Geef aan waarom juist in Rotterdam een van de eerste multiculturele wijken ontstond.",
      bronnen: [bron2025tv2("bron19")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["werkgelegenheid", "havens", "arbeidsmigranten"]],
      formuleerhint: "Welke economische activiteit in Rotterdam trok in de jaren zestig en zeventig veel werknemers uit het buitenland?",
      scorepunten: [
        { punten: 1, beschrijving: "Er was toen veel werkgelegenheid in de havens waarvoor arbeidsmigranten werden geworven." }
      ],
      modelantwoord:
        "In Rotterdam was destijds veel [[werkgelegenheid in de havens]], waarvoor [[arbeidsmigranten]] werden geworven.",
      examentip: "Koppel de havenfunctie expliciet aan het werven van arbeidsmigranten."
    },
    {
      id: "havo-2025-tv2-vr30",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · De Afrikaanderwijk in Rotterdam",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik de bronnen 19 tot en met 23.",
      vraagtekst: "Geef aan waarom de Afrikaanderwijk geschikt is voor transformatie door in te gaan op\n• de ligging van de Afrikaanderwijk;\n• twee verschillende woningkenmerken.",
      bronnen: [bron2025tv2("bron19"), bron2025tv2("bron20"), bron2025tv2("bron21"), bron2025tv2("bron22"), bron2025tv2("bron23")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["centrum", "kop van zuid", "oude havens", "industrieterrein"],
        ["vooroorlogs", "ouderdom", "woonstandaard", "verhuur", "eigendom", "portiek", "klein"]
      ],
      formuleerhint: "Kijk bij de ligging naar bron 20 en bij de twee woningkenmerken naar ouderdom, eigendom (huur/koop) en woningtype in bron 19 en 22.",
      scorepunten: [
        { punten: 1, beschrijving: "Ligging: nabij het centrum van Rotterdam / Kop van Zuid — OF: in een gebied met oude havens / industrieterreinen." },
        { punten: 1, beschrijving: "Eerste juiste woningkenmerk uit: vooroorlogse (arbeiders)woningen / voldoen niet aan huidige woonstandaard; overwegend huurwoningen (niet van bewoners zelf); portiekwoningen / kleine appartementen. (Opmerking CV: het type woningkenmerk hoeft niet expliciet benoemd te worden.)" },
        { punten: 1, beschrijving: "Tweede juiste (andere) woningkenmerk uit dezelfde lijst." }
      ],
      modelantwoord:
        "• Ligging: de wijk ligt nabij het [[centrum / Kop van Zuid]] (of bij oude havens/industrieterreinen).\n• Woningkenmerk 1: vooral [[vooroorlogse (arbeiders)woningen]] die niet meer voldoen aan de huidige woonstandaard.\n• Woningkenmerk 2: vooral [[huurwoningen]] (eigendom niet bij bewoners; ook goed: kleine [[portiekwoningen]]).",
      examentip: "Gebruik bij woningen altijd kenmerken uit verschillende categorieën: ouderdom, eigendom of woningtype."
    },
    {
      id: "havo-2025-tv2-vr31",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · De Afrikaanderwijk in Rotterdam",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik de bronnen 20 tot en met 23. De gemeente wil de zuidoever van de Maas een grootstedelijke functie geven.",
      vraagtekst: "Beredeneer waarom deze beleidsvisie van de gemeente Rotterdam kan botsen met de belangen van de bewoners van de Afrikaanderwijk.",
      bronnen: [bron2025tv2("bron20"), bron2025tv2("bron21"), bron2025tv2("bron22"), bron2025tv2("bron23")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["verandering", "woningvoorraad", "duurder", "transformatie"],
        ["verhuizen", "gedwongen", "niet terug", "financieel"]
      ],
      formuleerhint: "Wat doet een grootstedelijke upgrade met de woningen en huur-/koopprijzen, en wat betekent dat voor de huidige bewoners?",
      scorepunten: [
        { punten: 1, beschrijving: "De transformatie leidt tot een verandering van de woningvoorraad in de Afrikaanderwijk." },
        { punten: 1, beschrijving: "Zodat bewoners gedwongen worden te verhuizen / financieel niet meer kunnen terugkeren naar de wijk." }
      ],
      modelantwoord:
        "De grootstedelijke transformatie leidt tot een verandering (duurdere woningen) van de [[woningvoorraad]], {{zodat}} huidige bewoners gedwongen moeten [[verhuizen]] en financieel niet meer naar de wijk kunnen [[terugkeren]].",
      examentip: "Dit verschijnsel van verdringing door duurdere woningen heet gentrificatie."
    },
    {
      id: "havo-2025-tv2-vr32",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · De Afrikaanderwijk in Rotterdam",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik de bronnen 22 en 23. Sociale veiligheid hangt samen met openbare ruimte en sociale cohesie.",
      vraagtekst: "Geef een oorzaak waardoor de sociale veiligheid na de transformatie van de Afrikaanderwijk\n• kan toenemen;\n• kan afnemen.",
      bronnen: [bron2025tv2("bron22"), bron2025tv2("bron23")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["binnentuin", "gezamenlijk", "appartementen"],
        ["sociale netwerken", "elkaar niet kennen", "nieuwe bewoners", "vertrek"]
      ],
      formuleerhint: "Kijk voor de toename naar het ontwerp van het bouwblok in bron 23, en voor de afname naar wat er met de buurtbewoners en hun onderlinge band gebeurt.",
      scorepunten: [
        { punten: 1, beschrijving: "Toenemen: appartementencomplexen zijn gebouwd rondom een gezamenlijke binnentuin (sociale controle)." },
        { punten: 1, beschrijving: "Afnemen: bestaande sociale netwerken worden verbroken door vertrek — OF: nieuwe bewoners kennen elkaar (nog) niet." }
      ],
      modelantwoord:
        "• Toenemen: in bron 23 staan de appartementen rondom een [[gezamenlijke binnentuin]] (bevordert contact en sociale controle).\n• Afnemen: oorspronkelijke [[sociale netwerken]] vallen uit elkaar en [[nieuwe bewoners kennen elkaar (nog) niet]].",
      examentip: "Koppel fysieke inrichting (binnentuin) aan de pluskant en sociale cohesie (elkaar kennen) aan de minkant."
    }
  ];
})();
