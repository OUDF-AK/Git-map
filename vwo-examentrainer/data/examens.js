/**
 * ============================================================================
 * VWO Aardrijkskunde Eindexamentrainer — Databestand (data/examens.js)
 * ============================================================================
 *
 * FASE 2 (huidige staat):
 * Bevat alle officiële vragen van vier Centraal Examens Aardrijkskunde VWO:
 * - 2026 Tijdvak 1 (VW-0131-a-26-1): 33 vragen, 68 punten (incl. CvTE-aanvulling
 *   vraag 21a en letterlijke bronteksten uit het Bronnenboekje).
 * - 2026 Tijdvak 2 (VW-0131-a-26-2): 34 vragen, 66 punten (8 opgaven, met zuivere
 *   bronverwijzingen naar Bronnenboekje en Kaartenkatern 2026 tijdvak 2).
 * - 2025 Tijdvak 1 (VW-0131-a-25-1): 32 vragen, 67 punten (7 opgaven, incl.
 *   letterlijke bronteksten en tabellen uit het Bronnenboekje 2025 tijdvak 1).
 * - 2025 Tijdvak 2 (VW-0131-a-25-2): 35 vragen, 69 punten (8 opgaven, incl.
 *   CvTE-erratumblad VW-0131-a-25-2-b-E bij bron 12 / vraag 18).
 * Totaal: 134 officiële CE-vragen, 270 punten.
 *
 * Opmerking:
 * - Dit bestand wordt geladen via <script src="./data/examens.js"></script>,
 *   zodat de app zowel lokaal via file:// als op GitHub Pages zonder CORS-fouten werkt.
 * - Optionele uitgesneden bronafbeeldingen kunnen later in ./bronnen/ geplaatst
 *   en per bron eenmalig hieronder bij `BRONNEN_2026_TV1`, `BRONNEN_2026_TV2` of
 *   `BRONNEN_2025_TV1` gekoppeld worden via `afbeelding: "./bronnen/..."`.
 *
 * Markup in `modelantwoord`:
 * - [[vakbegrip]]    -> wordt visueel uitgelicht als vakbegrip (groen/teal)
 * - {{signaalwoord}} -> wordt visueel uitgelicht als structuur-/signaalwoord (amber)
 */
(function () {
  "use strict";

  const BRONNEN_2026_TV1 = {
    bron1: {
      titel: "Bron 1 · De route van de New York City Marathon door de vijf stadsdelen",
      afbeelding: "./bronnen/2026-tv1/bron-p02.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 2) — tekst, routekaart (Start op Staten Island, Finish in Central Park/Manhattan) en kaart met de vijf stadsdelen van New York.",
      tekstLabel: "Lees brontekst & legenda (Bron 1)",
      tekst:
        "De New York City Marathon is een jaarlijks terugkerend hardloopevenement in New York. Elk jaar doen ruim 55.000 deelnemers uit meer dan 100 landen mee. Elke deelnemer die de finish bereikt, heeft 42,195 kilometer afgelegd.\n" +
        "De eerste New York City Marathon werd in 1970 georganiseerd. Om het tweehonderdjarig bestaan van de Verenigde Staten in 1976 te vieren, werd een route door alle vijf de stadsdelen van New York uitgestippeld. Sindsdien is de route niet meer gewijzigd.\n\n" +
        "Legenda kaart 'De vijf stadsdelen van New York':\n" +
        "1 Manhattan (New York County)\n" +
        "2 Brooklyn (Kings County)\n" +
        "3 Queens\n" +
        "4 The Bronx\n" +
        "5 Staten Island (Richmond County)"
    },
    bron2: {
      titel: "Bron 2 · Finish van de New York City Marathon",
      afbeelding: "./bronnen/2026-tv1/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 3) — foto van de finish in Central Park (Manhattan) met op de achtergrond de wolkenkrabbers van New York."
    },
    bron3: {
      titel: "Bron 3 · Leefgebied van de Sami",
      afbeelding: "./bronnen/2026-tv1/bron-p04.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 4) — tekst en kaart 'Aan de Sami toegekende weidegronden' (lente/herfst, zomer, winter, heel het jaar, Zweedse graasrechten in Noorwegen, grens leefgebied Sami).",
      tekstLabel: "Lees brontekst & legenda (Bron 3)",
      tekst:
        "Lapland of Samenland is een regio in het noorden van Scandinavië, die wordt bewoond door de Sami. De Sami hechten veel waarde aan traditionele leefgewoonten en spreken meerdere eigen talen, maar hebben geen eigen staat.\n" +
        "De rendierhouderij speelt van oudsher een belangrijke rol in het leven van de Sami. De kuddes rendieren zwerven, afhankelijk van het seizoen, rond over de verschillende weidegronden. Tegenwoordig is toerisme de belangrijkste bron van inkomsten voor de Sami. In de winter maken toeristen tochten met sneeuwscooters en sledehonden. In de zomer is Lapland een populaire bestemming voor wandelaars en mountainbikers.\n" +
        "Het leefgebied van de Sami is rijk aan grondstoffen zoals ijzererts, goud, nikkel en zeldzame aardmetalen (zie bron 6).\n\n" +
        "Legenda kaart 'Aan de Sami toegekende weidegronden':\n" +
        "• weidegronden lente / herfst\n" +
        "• weidegronden zomer\n" +
        "• weidegronden winter\n" +
        "• weidegronden heel het jaar\n" +
        "• Zweedse graasrechten in Noorwegen\n" +
        "• grens leefgebied Sami"
    },
    bron4: {
      titel: "Bron 4a & 4b · Seizoenen in het leefgebied van de Sami",
      afbeelding: "./bronnen/2026-tv1/bron-p05.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 5) — foto's: 4a 'Rendieren van de sami in de herfst, Zweden' (sneeuwvrije toendra) en 4b 'Hondensledetocht in de winter, Zweden' (sneeuwbedekking)."
    },
    bron5: {
      titel: "Bron 5 · IJzerertsmijn van Kiruna",
      afbeelding: "./bronnen/2026-tv1/bron-p06.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 6) — tekst, overzichtskaart 'Spoorlijn Narvik Kiruna Luleå' en dwarsdoorsnede 'Winning van de Kiruna-ertsen' (open mijn tot 1965, schachten daarna).",
      tekstLabel: "Lees brontekst (Bron 5)",
      tekst:
        "In het noorden van Zweeds Lapland liggen de Kiruna-ertsen. Dit ijzerertslichaam is 4 kilometer lang, 80 meter breed en 2 kilometer diep. Het ijzererts werd zo’n 1,6 miljard jaar geleden gevormd door vulkanische activiteit. In 1898 werd begonnen met het winnen van ijzererts in een open mijn. Vanaf 1965 zijn schachten gegraven om het ijzererts naar boven te halen. Om het ijzererts te exporteren, werd een spoorlijn naar Luleå en het Noorse Narvik aangelegd."
    },
    bron6: {
      titel: "Bron 6 · Zeldzame aardmetalen in het leefgebied van de Sami",
      afbeelding: "./bronnen/2026-tv1/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 7) — tekst en 4-fasen schema 'Ontstaan van winbare zeldzame aardmetalen'.",
      tekstLabel: "Lees brontekst & fasen 1 t/m 4 (Bron 6)",
      tekst:
        "Het leefgebied van de Sami blijkt rijk aan zeldzame aardmetalen te zijn. Deze aardmetalen spelen een cruciale rol in de energietransitie en zijn onmisbaar in communicatie- en navigatieapparatuur. De winning van zeldzame aardmetalen in Lapland is voor Europa van groot economisch en geopolitiek belang.\n\n" +
        "Ontstaan van winbare zeldzame aardmetalen:\n" +
        "• Fase 1: door verwering van graniet ontstaat een verweringslaag met zeldzame aardmetalen die door infiltratie van regenwater oplossen en uitspoelen naar onderliggende lagen.\n" +
        "• Fase 2 en 3: als de verweringslaag door erosie verdwijnt, komt het gebied omhoog. Hierdoor komt steeds nieuw graniet aan het aardoppervlak te liggen.\n" +
        "• Fase 4: de fasen 1 tot en met 3 blijven zich herhalen totdat winbare concentraties zeldzame aardmetalen ontstaan zijn."
    },
    bron7: {
      titel: "Bron 7 · Plaatgrenzen nabij Zuid-Azië",
      afbeelding: "./bronnen/2026-tv1/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 8) — kaart met plaatgrenzen nabij Zuid-Azië en locaties a, b en c."
    },
    bron8: {
      titel: "Bron 8 · Beweging van de Indische plaat",
      afbeelding: "./bronnen/2026-tv1/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 8) — kaart met posities van de Indische plaat 70, 55, 38 en 10 miljoen jaar geleden."
    },
    bron9: {
      titel: "Bron 9 · De Mount Everest",
      afbeelding: "./bronnen/2026-tv1/bron-p09.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 9) — tekst over kalksteen met fossielen op de top en de Yellow Band uit marmer eronder.",
      tekstLabel: "Lees brontekst (Bron 9)",
      tekst:
        "De Mount Everest is met 8.849 meter de hoogste berg op aarde. De Mount Everest ligt in het noordoosten van Nepal op de grens met China. De top van de Mount Everest bestaat uit kalksteen. In het kalksteen worden fossielen gevonden die tot 400 miljoen jaar oud zijn. De geologische laag eronder, de Yellow Band, bestaat uit marmer."
    },
    bron10: {
      titel: "Bron 10 · Dwarsdoorsnede van de Mount Everest en omgeving",
      afbeelding: "./bronnen/2026-tv1/bron-p09.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 9) — foto/schets en geologische dwarsdoorsnede van Lhotse-Nuptse, Mount Everest, Changtse en Changzheng."
    },
    bron11: {
      titel: "Bron 11 · Natuurkundige overzichtskaart Peru",
      afbeelding: "./bronnen/2026-tv1/bron-p10.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 10) — hoogtekaart met Iquitos, Pacaya-Samiria-reservaat, Ucayali, Trujillo, Lima, Cusco, Arequipa en de Andes."
    },
    bron12: {
      titel: "Bron 12 · Klimaatdiagrammen van vier plaatsen uit bron 11",
      afbeelding: "./bronnen/2026-tv1/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 11) — vier klimaatdiagrammen (a, b, c en d) behorend bij Arequipa, Cusco, Iquitos en Trujillo."
    },
    bron13: {
      titel: "Bron 13 · Zuid-Amerika, temperatuur en neerslag",
      afbeelding: "./bronnen/2026-tv1/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 12) — kaarten van temperatuur en neerslag in Zuid-Amerika in januari en juli."
    },
    bron14: {
      titel: "Bron 14 · Het Pacaya-Samiria-reservaat",
      afbeelding: "./bronnen/2026-tv1/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 13) — tekst en satellietbeeld van de rivieren Marañon en Ucayali.",
      tekstLabel: "Lees brontekst (Bron 14)",
      tekst:
        "Het Pacaya-Samiria-reservaat ligt ten zuidwesten van Iquitos (zie bron 11). Het reservaat ligt tussen de rivieren Marañon en Ucayali. Waar deze rivieren samenkomen, stroomt het water verder als de Amazone."
    },
    bron15: {
      titel: "Bron 15 · Miljoenen Venezolanen gaan naar het buitenland",
      afbeelding: "./bronnen/2026-tv1/bron-p14.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 14) — brontekst met de letters (a), (b), (c) en (d) achter de betreffende zinnen.",
      tekstLabel: "Lees volledige brontekst met (a)–(d) (Bron 15)",
      tekst:
        "In 1999 werd Hugo Chávez als president van Venezuela gekozen. Zijn overwinning was kenmerkend voor de linkse politiek van veel Zuid-Amerikaanse landen in die tijd. Tijdens zijn regeerperiode steeg de aardolieprijs van ongeveer tien dollar per vat naar meer dan 50 dollar in 2006. In 2011 kostte een vat aardolie (tijdelijk) zelfs meer dan 100 dollar. Met aardoliehandel werd veel geld verdiend. Chávez gebruikte dat geld voor een beleid waarbij iedereen toegang kreeg tot gezondheidszorg en onderwijs, arme Venezolanen voedselhulp kregen en fabrieken door de staat werden onteigend (a).\n\n" +
        "In maart 2013 overleed Chávez en werd hij opgevolgd door Nicolás Maduro. In die tijd daalde de aardolieprijs. Hierdoor daalden de inkomsten uit export (b). De staatsuitgaven bleven echter hoog. De staatsschuld groeide, de inflatie nam toe, de werkloosheid steeg en de armoede trof steeds meer mensen. De inkomensongelijkheid steeg in 2017 tot 0,68 en was daarmee het hoogst van alle Zuid-Amerikaanse landen (c).\n\n" +
        "Bij de overheid was veel corruptie en door stijgende criminaliteit nam de veiligheid op straat af. Er ontstond een kleine groep extreem rijke mensen die ook de politieke macht hadden, terwijl de nationale welvaart daalde (d).\n\n" +
        "Dit alles leidde vanaf 2017 tot een vluchtelingenstroom van miljoenen Venezolanen naar het buitenland."
    },
    bron16: {
      titel: "Bron 16 · Venezolanen in Latijns-Amerika (mei 2022)",
      afbeelding: "./bronnen/2026-tv1/bron-p15.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 15) — kaart met aantallen Venezolaanse migranten per land in Latijns-Amerika."
    },
    bron17: {
      titel: "Bron 17 · Bebouwing op het strand",
      afbeelding: "./bronnen/2026-tv1/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 16) — foto van strandhuisjes direct voor de zeereep/duinen."
    },
    bron18: {
      titel: "Bron 18 · Het westelijk deel van Schouwen-Duiveland",
      afbeelding: "./bronnen/2026-tv1/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 16) — kaart met Brouwersdam, Grevelingenmeer, Renesse, Burgh-Haamstede, Roggenplaat en Oosterscheldekering."
    },
    bron19: {
      titel: "Bron 19 · Levensverwachting in Utrecht",
      afbeelding: "./bronnen/2026-tv1/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 17) — tekst en wijkkaart 'Levensverwachting per wijk in Utrecht, 2022'.",
      tekstLabel: "Lees brontekst & wijkwaarden (Bron 19)",
      tekst:
        "De gemiddelde levensverwachting in de stad Utrecht is 81,3 jaar. Uit geografische analyses van de stad Utrecht blijkt dat er tussen wijken grote verschillen bestaan in levensverwachting. Deze verschillen zijn onder andere te verklaren door sociaal-economische verschillen tussen de wijken.\n" +
        "Doordat grootschalige herstructureringsprojecten uitgevoerd zijn, wordt aanbevolen om deze onderzoeken niet meer op wijkniveau uit te voeren, maar op een ander schaalniveau.\n\n" +
        "Levensverwachting per wijk in Utrecht, 2022 (in jaren):\n" +
        "• Overvecht: 78,6\n" +
        "• Zuidwest: 78,9\n" +
        "• Noord-West: 80,3\n" +
        "• Leidsche Rijn: 80,7\n" +
        "• Oost: 81,8\n" +
        "• West: 82,2\n" +
        "• Binnenstad: 82,3\n" +
        "• Zuid: 82,9\n" +
        "• Vleuten-De Meern: 83,3\n" +
        "• Noordoost: 83,7"
    },
    bron20: {
      titel: "Bron 20 · De grens tussen Overvecht-Zuid en Tuindorp",
      afbeelding: "./bronnen/2026-tv1/bron-p18.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 18) — luchtfoto van de grens tussen Overvecht-Zuid (wijk Overvecht) en Tuindorp (wijk Noordoost)."
    },
    bron21: {
      titel: "Bron 21 · De stad als gezonde leefomgeving",
      afbeelding: "./bronnen/2026-tv1/bron-p19.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 19) — tekst over VNG & Omgevingswet en infographic 'Gezondheidswinst door beschermen én bevorderen'.",
      tekstLabel: "Lees brontekst & kernpunten infographic (Bron 21)",
      tekst:
        "De Vereniging van Nederlandse Gemeenten (VNG) is de belangenorganisatie en het kennisplatform voor alle Nederlandse gemeenten. De VNG helpt gemeenten om de Omgevingswet uit te voeren door advies te geven over het nemen van maatregelen (zie bron 22). De Omgevingswet heeft onder andere als doel het beschermen en het bevorderen van een gezonde leefomgeving.\n\n" +
        "Infographic 'De stad als gezonde leefomgeving — Gezondheidswinst door beschermen én bevorderen':\n" +
        "• Doel beschermen: PM₂,₅ en Milieunormen\n" +
        "• Doel bevorderen: Bewegen, Ontspannen en Ontmoeten"
    },
    bron22: {
      titel: "Bron 22 · Samenwerken aan een gezonde leefomgeving (VNG)",
      afbeelding: "./bronnen/2026-tv1/bron-p20.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 20) — infographic en overzicht van maatregelen 1 t/m 25 in de leefomgeving.",
      tekstLabel: "Lees lijst maatregelen 1 t/m 25 (Bron 22)",
      tekst:
        "Maatregelen in de leefomgeving (VNG):\n" +
        "1. verkeersveiligheid\n" +
        "2. brede en veilige (snel)fiets- en voetpaden\n" +
        "3. oriëntatie vanuit woning op de straat (veilige leefomgeving)\n" +
        "4. toegankelijke ontmoetingsplekken (buurthuis, publieke bankjes)\n" +
        "5. kwalitatief hoogwaardig groen met wateropvang\n" +
        "6. bouwen met CO₂ absorberend materiaal\n" +
        "7. ruimte voor sport en spel (speeltuin/beweegplein)\n" +
        "8. bescherming tegen schadelijke verkeerseffecten (geluid, lucht, geur)\n" +
        "9. rookvrije woonomgeving (inclusief haardvuur)\n" +
        "10. faciliteren en stimuleren elektrisch vervoer\n" +
        "11. gezond binnenmilieu in woningen en schoolgebouwen\n" +
        "12. schone en veilige leefomgeving\n" +
        "13. openbare ruimte die uitnodigt om te lopen\n" +
        "14. nabijheid van voorzieningen\n" +
        "15. voorzieningen op begane grond\n" +
        "16. beweegvriendelijke openbare ruimte en toegankelijke gebouwen\n" +
        "17. groene daken\n" +
        "18. rustige verblijfplek bij de woning\n" +
        "19. volksmoestuin/stadslandbouw\n" +
        "20. gezonde schoolomgeving\n" +
        "21. lokale (digitale) steunpunten\n" +
        "22. stimuleren en faciliteren maatschappelijke initiatieven\n" +
        "23. goed bereikbare OV-voorzieningen\n" +
        "24. fruitbomen langs de straat\n" +
        "25. monitoring indicatoren gezonde leefomgeving"
    }
  };

  function bron(key, overrides) {
    return Object.assign({}, BRONNEN_2026_TV1[key], overrides || {});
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
      titel: "Bron 1 · Territoriale en internationale wateren",
      afbeelding: "./bronnen/2026-tv2/bron-p02.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 2) — territoriale en internationale wateren, regelgeving en VN-verdrag 2023."
    },
    bron2: {
      titel: "Bron 2 · Exclusieve economische zones (EEZ)",
      afbeelding: "./bronnen/2026-tv2/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 3) — overzicht van territoriale wateren en exclusieve economische zones, o.a. rond de Spratly-eilanden."
    },
    bron3: {
      titel: "Bron 3 · Productieketen van zonnepanelen",
      afbeelding: "./bronnen/2026-tv2/bron-p04.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 4) — stappen in de productieketen van zonnepanelen: polysilicium/siliciumstaven, wafers, zonnecellen en assemblage."
    },
    bron4: {
      titel: "Bron 4 · Mondiale spreiding productie van zonnepanelen",
      afbeelding: "./bronnen/2026-tv2/bron-p05.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 5) — gegevens over de productie en vraag naar zonnepanelen vanaf 2010."
    },
    bron5: {
      titel: "Bron 5 · Vulkaanuitbarstingen op Reykjanes",
      afbeelding: "./bronnen/2026-tv2/bron-p06.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 6) — foto en tekst over vulkaantoerisme bij de uitbarstingen op het schiereiland Reykjanes, IJsland."
    },
    bron6: {
      titel: "Bron 6 · Kaart schiereiland Reykjanes",
      afbeelding: "./bronnen/2026-tv2/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 7) — topografische kaart van het schiereiland Reykjanes (omgeving Grindavík) met geomorfologische verschijnselen."
    },
    bron7: {
      titel: "Bron 7 · De Illhorn, Illgraben en Illbach",
      afbeelding: "./bronnen/2026-tv2/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 8) — de hellingen en dalen van de Illgraben en Illbach bij de Illhorn in Zwitserland."
    },
    bron8: {
      titel: "Bron 8 · Het Rhônedal",
      afbeelding: "./bronnen/2026-tv2/bron-p09.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 9) — kaart van het stroomgebied van de Rhône van Zwitserland naar Frankrijk."
    },
    bron9: {
      titel: "Bron 9 · Gletsjers in Patagonië / Perito Moreno",
      afbeelding: "./bronnen/2026-tv2/bron-p10.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 10) — de gletsjers in Patagonië en de Perito Moreno-gletsjer."
    },
    bron10: {
      titel: "Bron 10 · De Perito Moreno-gletsjer, Lago Argentino en Brazo Rico",
      afbeelding: "./bronnen/2026-tv2/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 11) — satellietbeeld en waterhuishouding van Lago Argentino, Brazo Rico en Laguna de Los Témpanos."
    },
    bron11: {
      titel: "Bron 11 · Laguna de Los Témpanos en gletsjermeren",
      afbeelding: "./bronnen/2026-tv2/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 11) — dwarsdoorsnede van Laguna de Los Témpanos en omliggende gletsjermeren."
    },
    bron12: {
      titel: "Bron 12 · Herkomst van de bevolking in vier Zuid-Amerikaanse landen",
      afbeelding: "./bronnen/2026-tv2/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 12) — diagrammen a t/m d over de herkomst van de bevolking in Argentinië, Bolivia, Brazilië en Peru."
    },
    bron13: {
      titel: "Bron 13 · Ontwikkeling werkgelegenheid en beleid in Argentinië",
      afbeelding: "./bronnen/2026-tv2/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 12) — gegevens over het politieke beleid en de werkgelegenheid in de secundaire sector in Argentinië rond en na 1970."
    },
    bron14: {
      titel: "Bron 14 · Exportpakket van Argentinië",
      afbeelding: "./bronnen/2026-tv2/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 13) — exportsamenstelling van Argentinië (2023)."
    },
    bron15: {
      titel: "Bron 15 · Samenwerkingsverbanden tussen gemeenten in Nederland",
      afbeelding: "./bronnen/2026-tv2/bron-p14.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 14) — kaart van gemeentelijke samenwerkingsverbanden in Nederland, o.a. in de Randstad, Noord-Brabant en Drenthe."
    },
    bron16: {
      titel: "Bron 16 · Nationaal Park Zuid-Kennemerland",
      afbeelding: "./bronnen/2026-tv2/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 16) — kaart en tekst over windsleuven en kustbeheer in Nationaal Park Zuid-Kennemerland."
    },
    bron17: {
      titel: "Bron 17 · Resultaten windsleuven Nationaal Park Zuid-Kennemerland",
      afbeelding: "./bronnen/2026-tv2/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2026 TV2 (p. 17) — vergelijking van de vijf windsleuven kort na aanleg in 2012 en in 2023."
    }
  };

  function bron2026tv2(key, overrides) {
    return Object.assign({}, BRONNEN_2026_TV2[key], overrides || {});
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
      titel: "Bron 1 · De samenwerkingsverbanden BRICS en G7",
      afbeelding: "./bronnen/2025-tv1/bron-p02.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 2) — tekst en wereldkaart (G7-landen, oorspronkelijke BRICS-landen en nieuwe BRICS-landen).",
      tekstLabel: "Lees brontekst & legenda (Bron 1)",
      tekst:
        "BRICS is een samenwerkingsverband van tien landen die zich in een vergelijkbaar stadium van economische ontwikkeling bevinden. De naam is ontleend aan de eerste letters van de vijf landen die BRICS oorspronkelijk opgericht hebben. Op 1 januari 2024 werden Egypte, Ethiopië, Iran, Saudi-Arabië en de Verenigde Arabische Emiraten ook lid van BRICS.\n" +
        "De economische en politieke invloed van de BRICS-landen neemt mondiaal toe. De groep presenteert zich als een alternatief voor gevestigde samenwerkingsverbanden zoals de G7.\n" +
        "De G7 is een samenwerkingsverband tussen zeven belangrijke industriële landen: Canada, Duitsland, Frankrijk, Italië, Japan, de Verenigde Staten en het Verenigd Koninkrijk. Bij de bijeenkomsten van de G7 wordt de Europese Unie ook uitgenodigd.\n\n" +
        "Legenda wereldkaart 'BRICS en G7':\n" +
        "• G7-landen\n" +
        "• oorspronkelijke BRICS-landen\n" +
        "• nieuwe BRICS-landen"
    },
    bron2: {
      titel: "Bron 2 · Top 10 landen met het hoogste bbp, in miljard dollar",
      afbeelding: "./bronnen/2025-tv1/bron-p03.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 3) — twee tabellen: in 2023 en in 2050 (verwacht).",
      tekstLabel: "Bekijk tabellen bbp 2023 en 2050 (Bron 2)",
      tekst:
        "Top 10 landen met het hoogste bbp, in miljard dollar\n\n" +
        "In 2023:\n" +
        "1. Verenigde Staten — 28.781\n" +
        "2. China — 18.532\n" +
        "3. Duitsland — 4.591\n" +
        "4. Japan — 4.110\n" +
        "5. … X … — 3.937\n" +
        "6. Verenigd Koninkrijk — 3.495\n" +
        "7. Frankrijk — 3.130\n" +
        "8. Brazilië — 2.331\n" +
        "9. Italië — 2.328\n" +
        "10. Canada — 2.242\n\n" +
        "In 2050 (verwacht):\n" +
        "1. China — 49.853\n" +
        "2. Verenigde Staten — 34.102\n" +
        "3. … X … — 28.021\n" +
        "4. Indonesië — 7.275\n" +
        "5. Japan — 6.779\n" +
        "6. Brazilië — 6.532\n" +
        "7. Duitsland — 6.138\n" +
        "8. Mexico — 5.563\n" +
        "9. Verenigd Koninkrijk — 5.369\n" +
        "10. Rusland — 5.127"
    },
    bron3: {
      titel: "Bron 3 · Raketlanceringen naar de ruimte",
      afbeelding: "./bronnen/2025-tv1/bron-p04.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 4) — tekst en gestapelde staafgrafiek 1957–2018 (boven as: niet-commerciële raketlanceringen; onder as: commerciële raketlanceringen; legenda: landen in Europa, Verenigde Staten, India, China, Sovjet-Unie / Rusland, Japan, overige landen).",
      tekstLabel: "Lees brontekst (Bron 3)",
      tekst:
        "Het ruimtetijdperk begon in 1957 met een door de Sovjet-Unie gelanceerde raket. Deze onbemande raket bracht de eerste satelliet de ruimte in: de Sputnik. Inmiddels zijn ruimtevaarttechnologie en satellietdata voor overheden onmisbaar geworden op het gebied van infrastructuur, klimaat, wetenschap en veiligheid. Naast deze niet-commerciële toepassingen zijn er ook steeds meer commerciële activiteiten in de ruimte zoals telecommunicatie via satellieten en ruimtetoerisme."
    },
    bron4: {
      titel: "Bron 4 · Budget voor raketlanceringen per land en van de Europese Unie in 2021 (in miljoenen dollars)",
      afbeelding: "./bronnen/2025-tv1/bron-p05.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 5) — cirkeldiagram/overzicht (o.a. VS 54.589, China 10.286, Japan 4.214, Frankrijk 3.952, Rusland 3.567, EU 2.574, Duitsland 2.377, India 1.963, Italië 1.481, VK 1.464)."
    },
    bron5: {
      titel: "Bron 5 · De uitbarsting van La Soufrière op Saint Vincent",
      afbeelding: "./bronnen/2025-tv1/bron-p06.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 6) — tekst, foto aswolk en kaart 'Verspreiding van de vulkanische assen bij de uitbarsting van La Soufrière in april 2021' (hoogte asdeeltjes ≤10, 15, ≥20 km; oostwaarts over Barbados).",
      tekstLabel: "Lees brontekst (Bron 5)",
      tekst:
        "In april 2021 barstte op het Caribische eiland Saint-Vincent de vulkaan La Soufrière uit. De uitbarsting was zo krachtig dat de vulkanische assen tot in de straalstroom en zelfs tot in de stratosfeer werden geblazen. De dag voor de uitbarsting was een deel van de bevolking al met cruiseschepen geëvacueerd naar andere eilanden. Er vielen dan ook geen slachtoffers bij de uitbarsting."
    },
    bron6: {
      titel: "Bron 6 · Vijf fasen in het ontstaan van explosief vulkanisme bij La Soufrière (in willekeurige volgorde)",
      afbeelding: "./bronnen/2025-tv1/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 7) — vijf fasen (a t/m e) in willekeurige volgorde.",
      tekstLabel: "Lees de vijf fasen a t/m e (Bron 6)",
      tekst:
        "a  De oceanische korst neemt water op.\n" +
        "b  De oceanische lithosfeer wordt door slab pull de mantel ingetrokken.\n" +
        "c  De smelttemperatuur van gesteenten in de asthenosfeer gaat omlaag.\n" +
        "d  Er ontstaat taai magma dat veel gas bevat.\n" +
        "e  Water komt vrij uit de onderduikende plaat."
    },
    bron7: {
      titel: "Bron 7 · Bathymetrische kaart Caribisch gebied (zeediepte)",
      afbeelding: "./bronnen/2025-tv1/bron-p07.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 7) — kaart met Puerto Rico trog, Puerto Rico, St. Vincent, Barbados, Tobago, Trinidad en zeediepte (0 tot -3.000 m)."
    },
    bron8: {
      titel: "Bron 8 · Midden-Amerika Tektoniek en vulkanisme",
      afbeelding: "./bronnen/2025-tv1/bron-p08.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 8) — kaart (Grote Bosatlas 56e, 197a) met Caribische plaat, Zuid-Amerikaanse plaat, Noord-Amerikaanse plaat, Cocosplaat en subductiezone ten oosten van St. Vincent/La Soufrière."
    },
    bron9: {
      titel: "Bron 9 · Iceberg Alley",
      afbeelding: "./bronnen/2025-tv1/bron-p10.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 10) — tekst, overzichtskaart (plaatsen 1 t/m 4, Iceberg Alley, locatie Titanic) en foto 'IJsberg voor de kust van Newfoundland'.",
      tekstLabel: "Lees brontekst (Bron 9)",
      tekst:
        "In het oosten van Canada ligt Newfoundland. Elk jaar trekt de kust van Newfoundland veel bezoekers vanwege de honderden ijsbergen die in mei en juni in Iceberg Alley in zee voorbij drijven.\n" +
        "De ijsbergen ontstaan als stukken ijs van gletsjers op Groenland afbreken. Om geen ijsbergen tegen te komen voer het schip de Titanic in 1912 ver ten zuiden van Iceberg Alley. Toch voer de Titanic tegen een ijsberg aan en zonk."
    },
    bron10: {
      titel: "Bron 10 · Klimaatgrafieken van de vier aangegeven plaatsen op de kaart in bron 9 (in willekeurige volgorde)",
      afbeelding: "./bronnen/2025-tv1/bron-p11.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 11) — klimaatgrafieken a, b, c en d."
    },
    bron11: {
      titel: "Bron 11 · Geologische kaart van Brazilië",
      afbeelding: "./bronnen/2025-tv1/bron-p12.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 12) — kaart met sedimentgesteenten (Kwartair t/m Paleozoïcum) en stollings- en metamorfe gesteenten (Mesozoïcum, Paleozoïsche intrusies, Precambrium)."
    },
    bron12: {
      titel: "Bron 12 · De Roraima tafelberg",
      afbeelding: "./bronnen/2025-tv1/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 13) — tekst en foto van Mount Roraima.",
      tekstLabel: "Lees brontekst (Bron 12)",
      tekst:
        "Mount Roraima is met een hoogte van 2.810 meter de hoogste tafelberg ter wereld. De tafelberg ligt op het drielandenpunt van Venezuela, Guyana en Brazilië."
    },
    bron13: {
      titel: "Bron 13 · Goudafzettingen in een deel van Zuid-Amerika",
      afbeelding: "./bronnen/2025-tv1/bron-p13.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 13) — kaart van Venezuela, Guyana, Suriname, Frans-Guyana en Brazilië met grote/kleine hoeveelheid goudafzetting."
    },
    bron14: {
      titel: "Bron 14 · De Atacamawoestijn: fast fashion desert",
      afbeelding: "./bronnen/2025-tv1/bron-p14.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 14) — tekst en foto 'Gedumpte kleding in de Atacamawoestijn'.",
      tekstLabel: "Lees brontekst (Bron 14)",
      tekst:
        "Een van de droogste plekken ter wereld, de Atacamawoestijn, wordt tegenwoordig ook wel de fast fashion desert genoemd. Chileense handelaren kopen in centrumlanden onverkochte en afgedankte kleding op en verschepen deze kleding naar de haven van Iquique. Een groot deel van deze geïmporteerde kleding blijkt niet geschikt voor verkoop en wordt illegaal gedumpt in de Atacamawoestijn. Veel landen in Zuid-Amerika beschermen met een invoerverbod hun eigen textielproductie, maar Chili is een van de weinige landen die de invoer van kleding accepteert."
    },
    bron15: {
      titel: "Bron 15 · Verandering van de ruimtelijke inrichting tussen 1996 en 2015 in de Randstad",
      afbeelding: "./bronnen/2025-tv1/bron-p16.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 16) — kaart met Zandmotor, VINEX-wijken (Ypenburg, Oosterheem, Leidsche Rijn) en legenda (bebouwing in 1996; ingericht tussen 1996 en 2015: bebouwd gebied, bedrijfsterrein, semi-bebouwd gebied, natuurgebied, agrarisch gebied, recreatiegebied, glastuinbouw)."
    },
    bron16: {
      titel: "Bron 16 · Twee toekomstscenario’s voor de Randstad in 2050",
      afbeelding: "./bronnen/2025-tv1/bron-p17.jpg",
      omschrijving:
        "Bronnenboekje 2025 TV1 (p. 17) — kaarten 'groen land' en 'mondiaal ondernemend' met legenda (stad en regio, economie, klimaatadaptatie incl. reservering piekafvoer rivieren, waterwinning, zoet-zoutovergang, water vasthouden, vernatting veenweidegebieden, en landelijk gebied)."
    }
  };

  function bron2025tv1(key, overrides) {
    return Object.assign({}, BRONNEN_2025_TV1[key], overrides || {});
  }

  function kaartenkatern2025tv1(toelichting) {
    return {
      titel: "Kaartenkatern 2025 TV1",
      kaartenkaternKey: "2025|Tijdvak 1",
      omschrijving: "Kaartenkatern 2025 TV1 — " + toelichting
    };
  }

  const BRONNEN_2025_TV2 = {
    bron1: { titel: "Bron 1 · Import en export van Sri Lanka (2021)", afbeelding: "./bronnen/2025-tv2/bron-p02.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 2) — tabellen top 5 import-/exportproducten en handelspartners van Sri Lanka." },
    bron2: { titel: "Bron 2 · Hambantota International Port", afbeelding: "./bronnen/2025-tv2/bron-p03.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 3) — tekst over Chinese investeringen, luchtfoto en liggingskaart aan de Indische Oceaan." },
    bron3: { titel: "Bron 3 · Energieverbruik wereldwijd", afbeelding: "./bronnen/2025-tv2/bron-p04.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 4, boven) — wereldkaart energieverbruik per inwoner (2018)." },
    bron4: { titel: "Bron 4 · Energiebalans wereldwijd", afbeelding: "./bronnen/2025-tv2/bron-p04.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 4, onder) — wereldkaart energietekort en -overschot (2018)." },
    bron5: { titel: "Bron 5 · Verstedelijkingsgraad", afbeelding: "./bronnen/2025-tv2/bron-p05.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 5, boven) — lijngrafiek (1960–2020) voor VS, EU, China en Sub-Sahara Afrika." },
    bron6: { titel: "Bron 6 · Elektriciteitsverbruik", afbeelding: "./bronnen/2025-tv2/bron-p05.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 5, onder) — lijngrafiek kWh per inwoner (1965–2020) voor VS, EU, China en Sub-Sahara Afrika." },
    bron7: { titel: "Bron 7 · Energietransitie in Sub-Sahara Afrika", afbeelding: "./bronnen/2025-tv2/bron-p06.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 6) — tekst over kleinschalige zonne-energie en foto uit Nigeria." },
    bron8: { titel: "Bron 8 · Rotsboog Azure Window (Malta)", afbeelding: "./bronnen/2025-tv2/bron-p07.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 7) — tekst over instorting van de kalkstenen boog en foto's vóór en ná 2017." },
    bron9: { titel: "Bron 9 · Vier landschapszones", afbeelding: "./bronnen/2025-tv2/bron-p08.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 8) — vier landschapsfoto's uit verschillende mondiale zones." },
    bron10a: { titel: "Bron 10a · Klimaatgebieden (1980–2016)", afbeelding: "./bronnen/2025-tv2/bron-p09.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 9) — wereldkaart Köppen-klimaatzones 1980–2016." },
    bron10b: { titel: "Bron 10b · Klimaatgebieden (2071–2100)", afbeelding: "./bronnen/2025-tv2/bron-p10.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 10) — toekomstkaart Köppen-klimaatzones 2071–2100." },
    bron11: { titel: "Bron 11 · Ligging drie plaatsen in de Andes", afbeelding: "./bronnen/2025-tv2/bron-p11.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 11, boven) — reliëfkaart met Antofagasta (1), San Pedro de Atacama (2) en Fuerte Esperanza (3)." },
    bron12: { titel: "Bron 12 · Klimaatgrafieken a, b en c", afbeelding: "./bronnen/2025-tv2/bron-p11.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 11, onder) — klimaatgrafieken van de drie plaatsen in bron 11 (erratum VW-0131-a-25-2-b-E: in het boekje stond abusievelijk 'bron 12')." },
    bron13: { titel: "Bron 13 · Kledingdump in de Atacamawoestijn", afbeelding: "./bronnen/2025-tv2/bron-p12.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 12) — foto van gedumpte kleding in de droge woestijn." },
    bron14: { titel: "Bron 14 · Vrijhandel en transport in het Amazonegebied", afbeelding: "./bronnen/2025-tv2/bron-p13.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 13) — tekst over ZFM Manaus en infrastructuurkaart van het Amazonegebied." },
    bron15: { titel: "Bron 15 · Stadsherstel Amsterdam", afbeelding: "./bronnen/2025-tv2/bron-p14.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 14) — tekst over burgerinitiatief en De Hallen, plus foto uit 1955." },
    bron16: { titel: "Bron 16 · De Hallen vóór en ná transformatie", afbeelding: "./bronnen/2025-tv2/bron-p15.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 15) — twee foto's van de tramremise vóór en ná renovatie." },
    bron17: { titel: "Bron 17 · Stormvloedkeringen in Nederland", afbeelding: "./bronnen/2025-tv2/bron-p16.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 16) — tekst en overzichtskaart met de zeven stormvloedkeringen (1 t/m 7)." },
    bron18: { titel: "Bron 18 · Foto's vier stormvloedkeringen", afbeelding: "./bronnen/2025-tv2/bron-p17.jpg", omschrijving: "Bronnenboekje 2025 TV2 (p. 17) — foto's van Maeslantkering, Oosterscheldekering, Ramspol en Kromme Nol." }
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
      url: "https://www.examenblad.nl/vak/aardrijkskunde-vwo/2026",
      label: "Examenblad.nl · CE 2026 TV1",
      bronnenboekjeCode: "VW-0131-a-26-1-b",
      kaartenkaternCode: "VW-0131-a-26-1-k"
    },
    "2026|Tijdvak 2": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-vwo/2026",
      label: "Examenblad.nl · CE 2026 TV2",
      bronnenboekjeCode: "VW-0131-a-26-2-b",
      kaartenkaternCode: "VW-0131-a-26-2-k"
    },
    "2025|Tijdvak 1": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-vwo-2025/2025/vwo",
      label: "Examenblad.nl · CE 2025 TV1",
      bronnenboekjeCode: "VW-0131-a-25-1-b",
      kaartenkaternCode: "VW-0131-a-25-1-k"
    },
    "2025|Tijdvak 2": {
      url: "https://www.examenblad.nl/vak/aardrijkskunde-vwo/2025",
      label: "Examenblad.nl · CE VWO 2025 TV2",
      bronnenboekjeCode: "VW-0131-a-25-2-b",
      kaartenkaternCode: "VW-0131-a-25-2-k"
    }
  };

  window.KAARTENKATERN_DATA = {
    "2026|Tijdvak 1": {
      titel: "Kaartenkatern 2026 · Tijdvak 1",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2026-tv1/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2026-tv1/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2026-tv1/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Zuid-Amerika Natuurkundig", afbeelding: "./bronnen/2026-tv1/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Zuid-Amerika Staatkundig", afbeelding: "./bronnen/2026-tv1/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Noord-Europa", afbeelding: "./bronnen/2026-tv1/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Nederland", afbeelding: "./bronnen/2026-tv1/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Zuid-Nederland", afbeelding: "./bronnen/2026-tv1/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Aarde Platentektoniek", afbeelding: "./bronnen/2026-tv1/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Klimaatgebieden / Zeestromen", afbeelding: "./bronnen/2026-tv1/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Europa Economie", afbeelding: "./bronnen/2026-tv1/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · New York Bevolking", afbeelding: "./bronnen/2026-tv1/kaart-p13.jpg" }
      ]
    },
    "2026|Tijdvak 2": {
      titel: "Kaartenkatern 2026 · Tijdvak 2",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2026-tv2/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2026-tv2/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2026-tv2/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Zuidoost-Azië", afbeelding: "./bronnen/2026-tv2/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Zuid-Amerika Natuurkundig", afbeelding: "./bronnen/2026-tv2/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Zuid-Amerika Staatkundig", afbeelding: "./bronnen/2026-tv2/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Alpen", afbeelding: "./bronnen/2026-tv2/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Nederland", afbeelding: "./bronnen/2026-tv2/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Midden-Nederland", afbeelding: "./bronnen/2026-tv2/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Platentektoniek", afbeelding: "./bronnen/2026-tv2/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Luchtdruk en wind", afbeelding: "./bronnen/2026-tv2/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Zuid-Amerika Temperatuur en neerslag", afbeelding: "./bronnen/2026-tv2/kaart-p13.jpg" },
        { pagina: 14, titel: "p. 14 · Europa Energie", afbeelding: "./bronnen/2026-tv2/kaart-p14.jpg" }
      ]
    },
    "2025|Tijdvak 1": {
      titel: "Kaartenkatern 2025 · Tijdvak 1",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2025-tv1/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2025-tv1/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2025-tv1/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Noord-Amerika", afbeelding: "./bronnen/2025-tv1/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Zuid-Amerika Natuurkundig", afbeelding: "./bronnen/2025-tv1/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Zuid-Amerika Staatkundig", afbeelding: "./bronnen/2025-tv1/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Midden-Amerika", afbeelding: "./bronnen/2025-tv1/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Nederland", afbeelding: "./bronnen/2025-tv1/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Midden-Nederland", afbeelding: "./bronnen/2025-tv1/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Platentektoniek", afbeelding: "./bronnen/2025-tv1/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Luchtdruk en wind", afbeelding: "./bronnen/2025-tv1/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Aarde Klimaatgebieden en zeestromen", afbeelding: "./bronnen/2025-tv1/kaart-p13.jpg" },
        { pagina: 14, titel: "p. 14 · Zuid-Amerika Landschappen", afbeelding: "./bronnen/2025-tv1/kaart-p14.jpg" }
      ]
    },
    "2025|Tijdvak 2": {
      titel: "Kaartenkatern VWO 2025 · Tijdvak 2",
      paginas: [
        { pagina: 1, titel: "p. 1 · Inhoudsopgave", afbeelding: "./bronnen/2025-tv2/kaart-p01.jpg" },
        { pagina: 3, titel: "p. 3 · Wereld", afbeelding: "./bronnen/2025-tv2/kaart-p03.jpg" },
        { pagina: 4, titel: "p. 4 · Europa", afbeelding: "./bronnen/2025-tv2/kaart-p04.jpg" },
        { pagina: 5, titel: "p. 5 · Afrika", afbeelding: "./bronnen/2025-tv2/kaart-p05.jpg" },
        { pagina: 6, titel: "p. 6 · Zuid-Amerika", afbeelding: "./bronnen/2025-tv2/kaart-p06.jpg" },
        { pagina: 7, titel: "p. 7 · Midden-Oosten en Zuid-Azië", afbeelding: "./bronnen/2025-tv2/kaart-p07.jpg" },
        { pagina: 8, titel: "p. 8 · Middellandse Zeegebied", afbeelding: "./bronnen/2025-tv2/kaart-p08.jpg" },
        { pagina: 9, titel: "p. 9 · Nederland", afbeelding: "./bronnen/2025-tv2/kaart-p09.jpg" },
        { pagina: 10, titel: "p. 10 · Aarde Platentektoniek", afbeelding: "./bronnen/2025-tv2/kaart-p10.jpg" },
        { pagina: 11, titel: "p. 11 · Aarde Luchtdruk en wind", afbeelding: "./bronnen/2025-tv2/kaart-p11.jpg" },
        { pagina: 12, titel: "p. 12 · Aarde Landschapszones", afbeelding: "./bronnen/2025-tv2/kaart-p12.jpg" },
        { pagina: 13, titel: "p. 13 · Zuid-Amerika Landschappen", afbeelding: "./bronnen/2025-tv2/kaart-p13.jpg" },
        { pagina: 14, titel: "p. 14 · Zuid-Amerika Natuur", afbeelding: "./bronnen/2025-tv2/kaart-p14.jpg" }
      ]
    }
  };

  window.EXAMEN_DATA = [
    // ========================================================================
    // OPGAVE 1 — De marathon van New York (Domein: Wereld | B1 | 9 punten)
    // ========================================================================
    {
      id: "2026-tv1-vr01",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De marathon van New York",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 1 en 2. De marathon van New York kan worden gezien als een kosmopolitisch evenement. Door de finish in Manhattan te plaatsen, wordt het stereotiepe beeld van de stad New York versterkt.",
      vraagtekst:
        "Geef aan\n• waarom de marathon van New York kan worden gezien als een kosmopolitisch evenement;\n• waarom het plaatsen van de finish in Manhattan het stereotiepe beeld van New York versterkt.",
      bronnen: [bron("bron1"), bron("bron2")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "100 landen",
          "diverse nationaliteiten",
          "verschillende nationaliteiten",
          "veel landen",
          "nationale identiteit overstijgt",
          "wereldburgers"
        ],
        [
          "wolkenkrabbers",
          "iconische gebouwen",
          "skyline",
          "hoogbouw",
          "central park",
          "bekende gebouwen"
        ]
      ],
      formuleerhint:
        "Beantwoord beide gedachtestreepjes apart met een korte koppeling naar de bron: koppel eerst het begrip 'kosmopolitisch' aan een concreet getal of feit uit bron 1, en koppel daarna het 'stereotiepe beeld' aan wat er zichtbaar is op bron 2.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat bij de marathon van New York veel mensen met diverse nationaliteiten samenkomen / dat de marathon van New York een evenement is dat de eigen nationale identiteit overstijgt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat het laatste deel van de marathon langs iconische gebouwen / wolkenkrabbers gaat en dat dit beeld overeenkomt met het stereotiepe beeld van New York (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• De marathon is een [[kosmopolitisch]] evenement, {{omdat}} volgens [[bron 1]] ruim 55.000 deelnemers uit meer dan 100 landen samenkomen en het evenement {{daardoor}} de eigen nationale identiteit overstijgt.\n• De finish in Manhattan versterkt het stereotiepe beeld, {{doordat}} het laatste deel volgens [[bron 2]] langs [[wolkenkrabbers]] en iconische gebouwen gaat, {{wat}} precies overeenkomt met het bekende beeld dat mensen van New York hebben.",
      examentip:
        "Vergeet bij het tweede punt niet om expliciet te benoemen dát het beeld van wolkenkrabbers/iconische gebouwen overeenkomt met het stereotiepe beeld van New York."
    },
    {
      id: "2026-tv1-vr02",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De marathon van New York",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef ... aan",
      context:
        "Gebruik bron 1 en het kaartenkatern. De marathon van New York gaat door de vijf stadsdelen van New York. Over elk stadsdeel staat hieronder een uitspraak.\nUitspraak 1: dit stadsdeel heeft de meest homogene etnische bevolkingssamenstelling.\nUitspraak 2: in dit stadsdeel ligt de wijk met het grootste aandeel mensen met voorouders uit Sub-Sahara Afrika.\nUitspraak 3: in dit stadsdeel liggen de meeste wijken met een grote Aziatische minderheid.\nUitspraak 4: in dit stadsdeel is de secundaire sector bijna helemaal verdwenen.\nUitspraak 5: dit is het enige stadsdeel dat op het Amerikaanse vasteland ligt.",
      vraagtekst: "Geef voor elke uitspraak aan over welk stadsdeel die gaat.",
      bronnen: [bron("bron1"), kaartenkatern("kaarten van New York (etnische samenstelling en economische sectoren).")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["staten island", "richmond county"],
        ["brooklyn", "kings county"],
        ["queens"],
        ["manhattan", "new york county"],
        ["bronx", "the bronx"]
      ],
      formuleerhint:
        "Zet de nummers 1 t/m 5 overzichtelijk onder elkaar met daarachter steeds precies één van de vijf stadsdelen uit bron 1. Controleer elk stadsdeel zorgvuldig in de legenda's van het kaartenkatern.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "3 of 4 uitspraken juist gekoppeld aan de officiële stadsdelen: 1 = Staten Island (Richmond County), 2 = Brooklyn (Kings County), 3 = Queens (County), 4 = Manhattan (New York County), 5 = Bronx (County)."
        },
        {
          punten: 1,
          beschrijving:
            "Alle 5 uitspraken juist (dus 5 juist = 2 pt; 4 of 3 juist = 1 pt; minder dan 3 juist = 0 pt)."
        }
      ],
      modelantwoord:
        "1: [[Staten Island]] (Richmond County)\n2: [[Brooklyn]] (Kings County)\n3: [[Queens]] (County)\n4: [[Manhattan]] (New York County)\n5: [[Bronx]] (County)",
      examentip:
        "Let bij dit type koppelvraag op de puntentelling: 1 foutje (4 goed) kost meteen 1 punt, maar pas bij 3 goed krijg je 1 punt. Check vooral uitspraak 5: kijk op de kaart welk stadsdeel niet op een eiland ligt."
    },
    {
      id: "2026-tv1-vr03",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De marathon van New York",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik het kaartenkatern. New York is een stad waarin op verschillende schaalniveaus sprake is van ruimtelijke segregatie.",
      vraagtekst:
        "Beredeneer dat er binnen New York op verschillende schaalniveaus sprake is van ruimtelijke segregatie.",
      bronnen: [kaartenkatern("kaarten van New York (etnische bevolkingssamenstelling per stadsdeel en per wijk).")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "gescheiden",
          "segregatie",
          "aparte wijken",
          "bevolkingsgroepen",
          "etniciteit",
          "etnische"
        ],
        [
          "tussen",
          "binnen",
          "schaalniveau",
          "schaalniveaus",
          "stadsdelen",
          "wijken"
        ]
      ],
      formuleerhint:
        "Leg eerst uit wat ruimtelijke segregatie concreet betekent voor waar bevolkingsgroepen wonen, en koppel dat vervolgens expliciet aan twee verschillende schaalniveaus binnen de stad (zowel tussen stadsdelen als daarbinnen).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit de redenering moet blijken dat in New York bevolkingsgroepen met een verschillende etniciteit (grotendeels) gescheiden van elkaar leven (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit de redenering moet blijken dat er daardoor zowel tussen als binnen de stadsdelen verschillen in bevolkingssamenstelling bestaan (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Uit het [[kaartenkatern]] blijkt dat bevolkingsgroepen met een verschillende [[etniciteit]] in New York grotendeels [[gescheiden]] van elkaar leven, {{zodat}} er zowel [[tussen de stadsdelen]] als [[binnen de stadsdelen]] (op wijkniveau) duidelijke verschillen in [[bevolkingssamenstelling]] bestaan.",
      examentip:
        "Als een vraag expliciet om 'verschillende schaalniveaus' vraagt, noem ze dan altijd allebei (hier: tussen stadsdelen én binnen stadsdelen)."
    },
    {
      id: "2026-tv1-vr04",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · De marathon van New York",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 3,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef ... aan",
      context:
        "Aan de marathon van New York doen meer mensen mee dan aan de marathons van Los Angeles en Washington DC samen. Dit heeft onder andere te maken met de status van New York als wereldstad.",
      vraagtekst:
        "Geef voor New York, Los Angeles en Washington DC aan vanuit welke dimensie of dimensies de stad een wereldstad is. Ga in je antwoord in op alle drie de steden.",
      bronnen: [],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["new york", "wall street", "verenigde naties", "vn"],
        ["los angeles", "hollywood", "filmindustrie", "westkust"],
        ["washington", "witte huis", "capitool"],
        ["economisch", "economische"],
        ["sociaal-cultureel", "sociaal-culturele", "cultureel", "culturele"],
        ["politiek", "politieke"]
      ],
      formuleerhint:
        "Werk de drie steden systematisch naast elkaar af en kies steeds exact uit de drie dimensies van een wereldstad (economisch, sociaal-cultureel en politiek). Geef per stad bij voorkeur een kort herkenbaar voorbeeld.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "New York vervult een mondiale functie vanuit de economische (Wall Street), sociaal-culturele (theaters / mode) en politieke (Verenigde Naties) dimensie (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Los Angeles vervult (alleen) een mondiale functie vanuit de economische ('hoofdstad' van de westkust) en sociaal-culturele (Hollywood / filmindustrie) dimensie (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Washington DC vervult (alleen) een mondiale functie vanuit de politieke dimensie (Witte Huis / Capitool) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "[[New York]] vervult een mondiale functie vanuit de [[economische]] (Wall Street), [[sociaal-culturele]] (theaters/mode) en [[politieke]] (Verenigde Naties) dimensie, {{terwijl}} [[Los Angeles]] alleen een mondiale functie heeft vanuit de [[economische]] ('hoofdstad' van de westkust) en [[sociaal-culturele]] (Hollywood) dimensie, {{en}} [[Washington DC]] alleen vanuit de [[politieke]] dimensie (Witte Huis/Capitool).",
      examentip:
        "Zet er bij Los Angeles en Washington DC duidelijk bij dat ze 'alleen' die dimensies hebben, zodat je niet onbedoeld suggereert dat alle drie de steden dezelfde brede functie hebben."
    },

    // ========================================================================
    // OPGAVE 2 — Het leefgebied van de Sami (Domein: Wereld & Aarde | 16 pt)
    // ========================================================================
    {
      id: "2026-tv1-vr05",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 3. Door weidegronden voor verschillende seizoenen aan de Sami toe te kennen, wordt rekening gehouden met hun traditionele levenswijze.",
      vraagtekst:
        "Geef nog een andere aanwijzing uit bron 3 waaruit blijkt dat bij het toekennen van weidegronden rekening gehouden is met de traditionele levenswijze van de Sami.",
      bronnen: [bron("bron3")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "zweedse graasrechten",
          "noors grondgebied",
          "noorwegen",
          "buiten het leefgebied",
          "grensoverschrijdend",
          "landsgrens"
        ]
      ],
      formuleerhint:
        "Kijk scherp naar de legenda en de grenzen op de kaart in bron 3: wat valt je op aan de landsgrenzen of aan de grens van het leefgebied van de Sami?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Voorbeelden van een juiste aanwijzing: In Noorwegen zijn aan Zweedse Sami graasrechten toegekend op Noors grondgebied. / Er zijn (binnen Noorwegen, Zweden en Finland) ook weidegronden toegekend in gebieden die buiten het leefgebied van de Sami liggen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Uit [[bron 3]] blijkt dat aan [[Zweedse Sami]] [[graasrechten op Noors grondgebied]] zijn toegekend (en er zijn ook weidegronden toegekend buiten de grens van het leefgebied van de Sami).",
      examentip:
        "Lees bij een 'Geef nog een andere aanwijzing'-vraag de hele legenda: vaak zit het juiste punt verstopt in een opvallende categorie zoals 'Zweedse graasrechten in Noorwegen'."
    },
    {
      id: "2026-tv1-vr06",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 6,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context:
        "Gebruik de bronnen 3 en 4 en het kaartenkatern. Bij het toekennen van graasrechten aan de Sami is rekening gehouden met het klimaat.",
      vraagtekst:
        "Toon met een klimaatfactor aan waarom bij het toekennen van de graasrechten onderscheid tussen zomer- en winterweidegronden gemaakt is.",
      bronnen: [
        bron("bron3"),
        bron("bron4"),
        kaartenkatern("reliëf-/klimaatkaart van Noord-Scandinavië / Lapland.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "bergen",
          "hoger gelegen",
          "lager gelegen",
          "hoogteligging",
          "gebergte",
          "laagvlakte",
          "reliëf"
        ],
        ["koud", "kouder", "sneeuw", "temperatuur", "vorst", "sneeuwbedekt"],
        ["winterweidegronden", "zomerweidegronden", "winter", "zomer"]
      ],
      formuleerhint:
        "Kies één duidelijke klimaatfactor (kijk naar de hoogteligging van de zomer- en winterweidegronden) en koppel die in twee stappen aan temperatuur/sneeuwbedekking en waar rendieren dus kunnen grazen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De bergen zijn in de winter (te) koud / (te) lang met sneeuw bedekt om rendieren te laten grazen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat (vooral) de lager gelegen gebieden als winterweidegronden toegekend zijn. (Opmerking CvTE: aan een juist antwoord dat uitgaat van de hoger gelegen zomerweidegronden dienen scorepunten toegekend te worden.)"
        }
      ],
      modelantwoord:
        "Volgens [[bron 3]] en het kaartenkatern zijn de hoger gelegen [[bergen]] in de winter (te) koud en lang met [[sneeuw]] bedekt om rendieren te laten grazen, {{zodat}} vooral de [[lager gelegen gebieden]] als [[winterweidegronden]] zijn toegekend (en de bergen als zomerweidegronden).",
      examentip:
        "Gebruik echt een klimaatfactor uit de leerstof (hoogteligging → lagere temperatuur / langere sneeuwbedekking) en leg direct de link met de ligging van de weidegronden."
    },
    {
      id: "2026-tv1-vr07",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 7,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg ... uit",
      context:
        "Gebruik de bronnen 3 en 4. Toerisme is tegenwoordig de belangrijkste bron van inkomsten voor de Sami. De toendra is in de zomer gevoeliger voor landdegradatie dan in de winter.",
      vraagtekst:
        "Leg vanuit de dimensie natuur uit waardoor de toendra juist in de zomer gevoeliger is voor landdegradatie. Je uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron3"), bron("bron4")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "niet bedekt met sneeuw",
          "geen sneeuw",
          "sneeuwvrij",
          "ontdooid",
          "bovenlaag",
          "permafrost"
        ],
        [
          "bodem",
          "vegetatie",
          "plantengroei",
          "aangetast",
          "beschadigd",
          "kwetsbaar",
          "erosie"
        ]
      ],
      formuleerhint:
        "Let op de eis 'dimensie natuur' én 'oorzaak-gevolgrelatie'. Vergelijk het oppervlak van de toendra in de zomer met de winter (kijk naar bron 4a en 4b) en beschrijf wat daardoor makkelijker gebeurt door toeristen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de toendra is in de zomer niet bedekt met sneeuw / de bovenlaag van de toendra is in de zomer ontdooid (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor de bodem / vegetatie makkelijker aangetast wordt door menselijke activiteiten (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de toendra in de zomer (zie [[bron 4a]]) niet bedekt is met [[sneeuw]] en de [[bovenlaag ontdooid]] is, {{wordt}} de kwetsbare [[bodem en vegetatie]] veel makkelijker aangetast door menselijke activiteiten zoals wandelen en mountainbiken.",
      examentip:
        "Als er staat 'Je uitleg moet een oorzaak-gevolgrelatie bevatten', schrijf de koppeling dan glashelder op met 'doordat ..., waardoor ...' — zonder de natuurkundige oorzaak (geen sneeuw/ontdooid) mis je punt 1."
    },
    {
      id: "2026-tv1-vr08",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 8,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "De ijzerertsmijn bij Kiruna ligt in het leefgebied van de Sami. Tot 1965 werd het ijzererts bij Kiruna gewonnen in open mijnen. Het ijzererts lag toen aan het aardoppervlak (zie bron 5).",
      vraagtekst:
        "Geef aan\n• door welk proces in de gesteentecyclus het ijzererts bij Kiruna ontstaan is;\n• door welke combinatie van een endogeen en een exogeen proces het ijzererts aan het aardoppervlak is komen te liggen.",
      bronnen: [bron("bron5")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["afkoelen", "afkoeling", "stollen", "stolling", "magma"],
        ["opheffing", "omhoogkomen", "omhooggekomen", "endogeen"],
        ["verwering", "erosie", "exogeen"]
      ],
      formuleerhint:
        "Lees bron 5 voor de aanwijzing hoe het erts 1,6 miljard jaar geleden gevormd werd. Bij het tweede punt heb je precies één endogeen én één exogeen proces nodig.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Afkoelen / stollen (van magma) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Opheffing / omhoogkomen én verwering / erosie. (Opmerking CvTE: het tweede scorepunt alleen toekennen als het endogene én het exogene proces juist zijn.)"
        }
      ],
      modelantwoord:
        "• Ontstaan in de gesteentecyclus: door het [[afkoelen / stollen van magma]] (vulkanische activiteit, [[bron 5]]).\n• Aan het aardoppervlak gekomen door de combinatie van [[opheffing]] (endogeen proces) en [[verwering / erosie]] (exogeen proces).",
      examentip:
        "Let op de strenge CvTE-regel bij het tweede punt: je krijgt het punt alléén als zowel het endogene proces (opheffing) als het exogene proces (verwering/erosie) juist is."
    },
    {
      id: "2026-tv1-vr09",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 9,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg ... uit",
      context:
        "Gebruik bron 5 en het kaartenkatern. Om de export van ijzererts het hele jaar mogelijk te maken, is de ijzerertsmijn van Kiruna niet alleen verbonden met de haven van Luleå, maar ook met de havenstad Narvik in Noorwegen.",
      vraagtekst:
        "Leg vanuit de dimensie natuur uit waardoor het vanuit Noorse havensteden wel mogelijk is om het hele jaar ijzererts te transporteren. Je uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron5"), kaartenkatern("kaart van Noord-Europa / Scandinavië met zeestromen.")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "warme zeestroom",
          "noord-atlantische drift",
          "golfstroom",
          "warme golfstroom"
        ],
        [
          "ijsvrij",
          "niet bevriest",
          "niet dichtvriest",
          "geen ijs",
          "bevroren",
          "open water"
        ]
      ],
      formuleerhint:
        "Gebruik het kaartenkatern om te zien welke natuurlijke factor langs de Noorse kust aanwezig is (in tegenstelling tot de Botnische Golf bij Luleå) en maak de oorzaak-gevolgrelatie expliciet.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: voor de kust van Noorwegen ligt een warme zeestroom (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor Noorse havensteden (zoals Narvik) (in tegenstelling tot de haven van Luleå) in de winter ijsvrij blijven en er dus het hele jaar door ijzererts getransporteerd kan worden (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} voor de kust van Noorwegen een [[warme zeestroom]] ligt, blijven Noorse havensteden zoals [[Narvik]] (in tegenstelling tot Luleå aan de Botnische Golf) in de winter [[ijsvrij]], {{waardoor}} er het hele jaar door ijzererts getransporteerd kan worden.",
      examentip:
        "Noem naast 'ijsvrij blijven' altijd expliciet de oorzaak 'warme zeestroom' — alleen 'het zeewater is warmer' is zonder de oorzaak niet genoeg."
    },
    {
      id: "2026-tv1-vr10",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context:
        "Gebruik bron 6. Uit de aanwezigheid van zeldzame aardmetalen kun je afleiden dat Lapland ooit een ander klimaat gehad heeft.",
      vraagtekst:
        "Toon met bron 6 in twee stappen aan dat Lapland ooit een ander klimaat gehad heeft.",
      bronnen: [bron("bron6")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["chemische verwering", "oplossen", "uitspoelen"],
        [
          "warm en vochtig",
          "tropisch",
          "nat en warm",
          "niet in een koud klimaat",
          "koud klimaat"
        ]
      ],
      formuleerhint:
        "Stap 1 haal je uit bron 6: welk type verwering vormt winbare concentraties zeldzame aardmetalen? Stap 2 haal je uit je vakkennis: in wat voor klimaat kan dát proces plaatsvinden?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "(Economisch winbare hoeveelheden) zeldzame aardmetalen ontstaan door langdurige chemische verwering (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "En chemische verwering treedt alleen op in een warm en vochtig (tropisch) klimaat / treedt niet op in een koud klimaat (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Stap 1: Uit [[bron 6]] blijkt dat winbare hoeveelheden zeldzame aardmetalen ontstaan door langdurige [[chemische verwering]] (oplossen en uitspoelen door regenwater).\nStap 2: {{Omdat}} chemische verwering alleen sterk optreedt in een [[warm en vochtig (tropisch) klimaat]] — en niet in een koud klimaat zoals het huidige — {{volgt hieruit}} dat Lapland ooit veel warmer en vochtiger was.",
      examentip:
        "Zeg niet alleen 'verwering', maar schrijf specifiek 'chemische verwering' (het oplossen en uitspoelen uit bron 6). Dat begrip verbindt de bron direct aan het tropische klimaat."
    },
    {
      id: "2026-tv1-vr11",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 11,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik het kaartenkatern. Op het schaalniveau van Europa heeft Lapland kenmerken die typerend zijn voor afgelegen perifere gebieden en kenmerken die typerend zijn voor centrumgebieden. Het hoge bruto regionale product van Lapland is bijvoorbeeld een kenmerk dat past bij centrumgebieden.",
      vraagtekst:
        "Geef van Lapland\n• nog een ander economisch kenmerk dat past bij centrumgebieden;\n• een demografisch kenmerk dat past bij afgelegen perifere gebieden.",
      bronnen: [kaartenkatern("thematische kaarten van Europa (beroepsbevolking per sector en bevolkingsdichtheid).")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "dienstensector",
          "tertiaire sector",
          "diensten",
          "grootste deel werkzaam"
        ],
        ["dunbevolkt", "lage bevolkingsdichtheid", "weinig mensen", "weinig inwoners"]
      ],
      formuleerhint:
        "Haal beide kenmerken rechtstreeks uit de kaarten van Europa in het kaartenkatern. Check streng of je eerste antwoord écht economisch is (en anders dan het BRP) en je tweede antwoord écht demografisch is.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Economisch kenmerk centrumgebied: het grootste deel van de bewoners van (Noors en Zweeds) Lapland is werkzaam in de dienstensector (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Demografisch kenmerk afgelegen perifeer gebied: Lapland is dunbevolkt / in Lapland wonen weinig mensen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Economisch kenmerk centrumgebied: het grootste deel van de beroepsbevolking van (Noors en Zweeds) Lapland is werkzaam in de [[dienstensector]].\n• Demografisch kenmerk afgelegen perifeer gebied: Lapland is erg [[dunbevolkt]] (lage bevolkingsdichtheid).",
      examentip:
        "Verwar 'economisch' (sectoren, inkomen, BRP) niet met 'demografisch' (bevolkingsdichtheid, spreiding, vergrijzing). Een kenmerk uit de verkeerde dimensie levert 0 punten op."
    },
    {
      id: "2026-tv1-vr12",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Het leefgebied van de Sami",
      vraagnummer: 12,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 3,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context: "Gebruik de bronnen 3 tot en met 6.",
      vraagtekst:
        "Toon met de bronnen aan dat in Lapland een concurrentiestrijd om de ruimte plaatsvindt. Ga in je antwoord in op\n• verschillende actoren;\n• hun belangen vanuit verschillende dimensies;\n• verschillende schaalniveaus.",
      bronnen: [bron("bron3"), bron("bron4"), bron("bron5"), bron("bron6")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "sami",
          "mijnbouwbedrijven",
          "mijnbouwbedrijf",
          "overheid",
          "europa",
          "toeristen"
        ],
        [
          "tradities",
          "rendieren",
          "cultureel",
          "economisch",
          "geopolitiek",
          "infrastructuur",
          "mijnen",
          "zeldzame aardmetalen"
        ],
        [
          "lokaal",
          "regionaal",
          "leefgebied",
          "nationaal",
          "europees",
          "continentaal",
          "mondiaal",
          "hoger schaalniveau"
        ]
      ],
      formuleerhint:
        "Zorg dat alle drie de bolletjes (1 punt per bolletje!) zichtbaar terugkomen in je antwoord: wie staan er tegenover elkaar, welke belangen botsen (kies twee verschillende dimensies) en op welk schaalniveau speelt elk belang?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Verschillende actoren juist benoemd (bijv. de Sami en mijnbouwbedrijven / de overheid) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Hun belangen vanuit verschillende dimensies juist toegepast (bijv. tradities van de Sami, zoals het vrij laten rondlopen van rendieren, botsen met aanleg van infrastructuur / mijnen door mijnbouwbedrijven / de overheid) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Verschillende schaalniveaus juist toegepast (bijv. de Sami komen op voor behoud van hun leefgebied / Lapland, terwijl mijnbouwbedrijven / overheid belangen hebben op een hoger / nationaal / Europees / continentaal schaalniveau) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "In Lapland botsen twee [[actoren]] ([[bron 3, 5 en 6]]): de [[Sami]] en [[mijnbouwbedrijven / de overheid]]. De Sami hebben een [[sociaal-cultureel]] belang (tradities zoals het vrij laten rondlopen van rendieren op de weidegronden), {{terwijl}} mijnbouwbedrijven en de overheid een [[economisch en geopolitiek]] belang hebben (winning van ijzererts en zeldzame aardmetalen en aanleg van mijnen/infrastructuur). {{Daarnaast}} verschillen de schaalniveaus: de Sami komen op voor het behoud van hun eigen [[regionale leefgebied]], {{terwijl}} mijnbouwbedrijven en overheden belangen behartigen op [[nationaal of Europees/continentaal schaalniveau]].",
      examentip:
        "Gebruik bij 3-puntsvragen met drie bolletjes een korte alinea per bolletje (actor, dimensie, schaalniveau). Zo kan de corrector elk punt direct en zonder twijfel toekennen."
    },

    // ========================================================================
    // OPGAVE 3 — De Indische plaat (Domein: Aarde | C1 | 8 punten)
    // ========================================================================
    {
      id: "2026-tv1-vr13",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Indische plaat",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik bron 7 en het kaartenkatern. In bron 7 staan met de letters a, b en c drie locaties aangegeven. De aardkorst op deze locaties is niet even oud.",
      vraagtekst:
        "Noteer de letters a, b en c in de juiste volgorde van oud naar jong op je antwoordblad.",
      bronnen: [bron("bron7"), kaartenkatern("kaart van platentektoniek en ouderdom van oceanische/continentale korst.")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [["c - b - a", "c-b-a", "c b a", "cba"]],
      formuleerhint:
        "Let goed op de gevraagde volgorde ('van oud naar jong') en vergelijk in het kaartenkatern de afstand van a, b en c tot de divergente plaatgrens (midoceanische rug).",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "Juiste volgorde van oud naar jong: c - b - a."
        }
      ],
      modelantwoord: "[[c - b - a]]",
      examentip:
        "Check bij volgordevragen altijd twee keer de richting: hier staat 'van oud naar jong' (niet andersom!)."
    },
    {
      id: "2026-tv1-vr14",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Indische plaat",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 7 en 8 en het kaartenkatern. Tot 40 miljoen jaar geleden bewoog de Indische plaat met ongeveer 15 centimeter per jaar naar het noordoosten. Daarna nam de bewegingssnelheid van de Indische plaat af.",
      vraagtekst:
        "Geef aan\n• welke tektonische kracht tot 40 miljoen jaar geleden zorgde voor de hoge bewegingssnelheid van de Indische plaat;\n• welke tektonische verandering plaatsvond waardoor de bewegingssnelheid van de Indische plaat afnam.",
      bronnen: [bron("bron7"), bron("bron8"), kaartenkatern("kaart van plaatgrenzen / beweging van platen.")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["slab pull", "trekkracht", "onderduikende plaat", "subductie"],
        [
          "oceanisch",
          "oceanische",
          "continentaal",
          "continentale",
          "botsing",
          "euraziatische plaat"
        ]
      ],
      formuleerhint:
        "Benoem bij het eerste bolletje de specifieke drijvende kracht van een snel subducerende plaat. Beschrijf bij het tweede bolletje wat er veranderde in het type aardkorst dat met de Euraziatische plaat botste.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De Indische plaat bewoog snel door de slab pull / trekkracht van de onderduikende plaat (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "De botsing van het oceanische deel van de Indische plaat (met de Euraziatische plaat) veranderde in een botsing van het continentale deel van de Indische plaat (met de Euraziatische plaat) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Tektonische kracht: de [[slab pull]] (trekkracht van de onderduikende oceanische plaat).\n• Tektonische verandering: de botsing van het [[oceanische deel]] van de Indische plaat met de Euraziatische plaat veranderde in een botsing van het [[continentale deel]] met de Euraziatische plaat.",
      examentip:
        "Noem bij de verandering zowel de situatie ervoor (oceanisch tegen continentaal) als erna (continentaal tegen continentaal). Alleen 'India botste tegen Azië' is te vaag."
    },
    {
      id: "2026-tv1-vr15",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Indische plaat",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik de bronnen 9 en 10. De top van de Mount Everest bestaat uit kalksteen. Daaronder ligt de Yellow Band, die bestaat uit marmer. Voor het ontstaan van marmer is kalksteen nodig.",
      vraagtekst:
        "Beschrijf in drie stappen het ontstaan van marmer. Begin je beschrijving met het afzettingsmilieu waarin kalksteen ontstaat.",
      bronnen: [bron("bron9"), bron("bron10")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["oceaan", "zee", "zeebodem", "oceaanbodem", "kalkhoudend", "sediment"],
        ["samengedrukt", "verhard", "gesteente", "kalksteen", "sedimentatie"],
        ["hoge druk", "hoge temperatuur", "temperatuur", "metamorf", "marmer", "plooiing"]
      ],
      formuleerhint:
        "Nummer je drie stappen 1, 2, 3. Begin precies bij het gevraagde afzettingsmilieu (waar ontstaan kalkhoudende sedimenten?), ga dan naar de vorming van kalksteen en eindig bij de omzetting tot marmer.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Op de bodem van de oceaan hoopten kalkhoudende sedimenten op (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Die (uiteindelijk) werden samengedrukt tot kalksteen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "En dit kalksteen vervormde (bij de plooiing / opheffing van de Himalaya) door hoge druk en/of temperatuur tot marmer (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Op de bodem van de [[oceaan]] hoopten [[kalkhoudende sedimenten]] op (zie de fossielen in [[bron 9]]).\n2. {{Daarna}} werden deze sedimenten [[samengedrukt]] tot het sedimentgesteente [[kalksteen]].\n3. {{Ten slotte}} vervormde dit kalksteen (bij de plooiing/opheffing van de Himalaya) door [[hoge druk en/of temperatuur]] tot het metamorfe gesteente [[marmer]].",
      examentip:
        "Noem bij stap 1 expliciet het afzettingsmilieu ('bodem van de oceaan' / 'zee'). Alleen 'kalk zakt naar beneden' mist de link met de Tethysoceaan en de fossielen uit bron 9."
    },
    {
      id: "2026-tv1-vr16",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De Indische plaat",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik de bronnen 9 en 10. De Yellow Band is niet alleen op de Mount Everest te zien, maar ook op de bergen Changtse en Changzheng. Op de Lhotse-Nuptse is de Yellow Band niet te zien.",
      vraagtekst:
        "Leg uit waardoor de Yellow Band op de Mount Everest, de Changtse en de Changzheng wel zichtbaar is, maar op de Lhotse-Nuptse niet. Je uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron9"), bron("bron10")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "endogene",
          "compressie",
          "plooiing",
          "scheefstelling",
          "hoger komen te liggen",
          "hoger lag",
          "hoger gelegen"
        ],
        ["exogene", "erosie", "verwering", "verdwenen", "weggesleten"]
      ],
      formuleerhint:
        "Volg de lijnen van de aardlagen in de dwarsdoorsnede van bron 10 naar links (richting Lhotse-Nuptse). Combineer daarna in één oorzaak-gevolgzin een endogeen proces (ligging van de laag) met een exogeen proces.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de Yellow Band is bij de Lhotse-Nuptse door endogene krachten / compressie / plooiing / scheefstelling hoger komen te liggen (dan bij de Mount Everest, de Changtse en de Changzheng) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor de Yellow Band op de Lhotse-Nuptse door exogene krachten / erosie en/of verwering verdwenen is (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Uit de dwarsdoorsnede in [[bron 10]] volgt dat de Yellow Band bij de Lhotse-Nuptse door [[endogene krachten]] (compressie/plooiing/scheefstelling) [[hoger]] is komen te liggen dan bij de Mount Everest, Changtse en Changzheng, {{waardoor}} de laag op de Lhotse-Nuptse door [[exogene krachten]] ([[erosie en/of verwering]]) al is verdwenen.",
      examentip:
        "Een klassieke CE-valkuil is om alleen 'erosie' te noemen: je moet eerst verklaren waarom die laag bij de Lhotse-Nuptse kon wegeroderen (hij lag daar hoger door endogene krachten/plooiing/scheefstelling)."
    },

    // ========================================================================
    // OPGAVE 4 — Fysische geografie van Peru (Domein: Gebieden | D1 | 9 pt)
    // ========================================================================
    {
      id: "2026-tv1-vr17",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Fysische geografie van Peru",
      vraagnummer: 17,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 11 tot en met 13. De klimaatdiagrammen in bron 12 horen bij de steden Arequipa, Cusco, Iquitos en Trujillo (zie bron 11).",
      vraagtekst:
        "Noteer de namen van deze vier steden onder elkaar op je antwoordblad. Schrijf achter elke stad de letter van het juiste klimaatdiagram.",
      bronnen: [bron("bron11"), bron("bron12"), bron("bron13")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["arequipa"],
        ["cusco"],
        ["iquitos"],
        ["trujillo"]
      ],
      formuleerhint:
        "Kijk op bron 11 naar de ligging (hoogte in de Andes, Amazonebekken of kustwoestijn) en gebruik bron 13 voor de gemiddelde temperatuur en neerslag per stad. Zet alle vier de namen duidelijk onder elkaar met één letter.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "2 of 3 combinaties juist: Arequipa - d, Cusco - c, Iquitos - a, Trujillo - b."
        },
        {
          punten: 1,
          beschrijving:
            "Alle 4 combinaties juist (4 juist = 2 pt; 3 of 2 juist = 1 pt; minder dan 2 juist = 0 pt)."
        }
      ],
      modelantwoord:
        "[[Arequipa]] - d\n[[Cusco]] - c\n[[Iquitos]] - a\n[[Trujillo]] - b",
      examentip:
        "Gebruik eerst de meest extreme stad om te elimineren: Iquitos ligt in het tropisch regenwoud (hoogste neerslag + constant warm → a), Cusco en Arequipa liggen hoog in de Andes (koeler), en Trujillo aan de droge kust."
    },
    {
      id: "2026-tv1-vr18",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Fysische geografie van Peru",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "In het noordoosten van Peru ligt een voorlandbekken. In dit voorlandbekken zijn fossiele energiebronnen ontdekt.",
      vraagtekst:
        "Beschrijf in drie stappen het ontstaan van deze fossiele energiebronnen in het voorlandbekken van Peru. Begin je beschrijving met het ontstaan van dit voorlandbekken.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["andes", "dalingsgebied", "voorlandbekken", "bekken", "ten oosten"],
        ["sedimenteerde", "sedimentatie", "organisch materiaal", "plantenresten", "resten"],
        ["hoge druk", "hoge temperatuur", "temperatuur", "omgezet", "fossiele"]
      ],
      formuleerhint:
        "Werk strikt in drie chronologische stappen: (1) hoe ontstaat een voorlandbekken ten oosten van een gebergte? (2) wat hoopt zich op in dat laaggelegen bekken? (3) onder welke omstandigheden wordt dat omgezet?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Bij het ontstaan van de Andes ontstond (ten oosten van de Andes) ook een dalingsgebied (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "In dit (voorland)bekken / laaggelegen gebied sedimenteerde (onder andere) organisch materiaal (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Dit organisch materiaal werd onder invloed van hoge druk / hoge temperatuur omgezet tot fossiele energiebronnen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Bij het ontstaan van de [[Andes]] ontstond ten oosten daarvan een [[dalingsgebied]] (het voorlandbekken).\n2. In dit laaggelegen bekken [[sedimenteerde]] (onder andere) [[organisch materiaal]].\n3. {{Daarna}} werd dit organisch materiaal onder invloed van [[hoge druk en/of hoge temperatuur]] omgezet tot [[fossiele energiebronnen]].",
      examentip:
        "Vergeet stap 1 niet: schrijf niet alleen 'in het voorlandbekken lag organisch materiaal', maar leg eerst uit hoe het bekken ontstond (dalingsgebied naast de Andes)."
    },
    {
      id: "2026-tv1-vr19",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Fysische geografie van Peru",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 11 en 14 en het kaartenkatern. Afhankelijk van het schaalniveau waarop je kijkt, kan de Ucayali in het Pacaya-Samiria-reservaat tot de benedenloop óf tot de bovenloop gerekend worden.",
      vraagtekst:
        "Geef\n• een kenmerk van de Ucayali in dit reservaat dat past bij de benedenloop van een rivier;\n• een argument waarom de Ucayali in dit reservaat ook tot de bovenloop gerekend kan worden.",
      bronnen: [bron("bron11"), bron("bron14"), kaartenkatern("overzichtskaart van Zuid-Amerika (loop van de Amazone).")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["meanders", "meanderen", "bochten", "laagvlakte", "moeras"],
        [
          "net uit de bergen",
          "andes",
          "ver van de zee",
          "duizenden kilometers",
          "monding",
          "ver van de monding"
        ]
      ],
      formuleerhint:
        "Zoom voor het eerste bolletje in op het satellietbeeld in bron 14 (vorm van de rivier en het landschap). Zoom voor het tweede bolletje juist uit op het hele stroomgebied van de Amazone in Zuid-Amerika.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Kenmerk benedenloop: de Ucayali in het reservaat heeft (grote) meanders / bochten. / De Ucayali ligt in een laagvlakte / moeras (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Argument bovenloop: de Ucayali komt in dit reservaat net uit de bergen. / De Ucayali ligt duizenden kilometers van de zee waarin de rivier uiteindelijk uitmondt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Kenmerk benedenloop ([[bron 14]]): de Ucayali heeft hier grote [[meanders]] (en ligt in een groene laagvlakte/moeras).\n• Argument bovenloop ([[kaartenkatern]]): de rivier komt in dit reservaat [[net uit de Andes]] en ligt nog [[duizenden kilometers van de monding/zee]].",
      examentip:
        "Dit is een typische 'zoomen'-vraag uit de syllabus: geef voor de benedenloop een lokaal zichtbaar rivierkenmerk (meanders) en voor de bovenloop een argument op continentaal schaalniveau (afstand tot bergen of monding)."
    },
    {
      id: "2026-tv1-vr20",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Fysische geografie van Peru",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik bron 11. Tijdens El Niño neemt het debiet van de rivieren in het Pacaya-Samiria-reservaat af. Dit komt doordat er in dit gebied tijdens El Niño minder neerslag valt.",
      vraagtekst:
        "Leg uit waardoor tijdens El Niño minder neerslag in dit gebied valt. Je uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron11")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "westen",
          "westelijke",
          "westenwind",
          "oostpassaat",
          "windrichting",
          "omdraait",
          "draait"
        ],
        ["lijzijde", "regenschaduw", "andes"]
      ],
      formuleerhint:
        "Vergelijk de normale windrichting (oostpassaat) met de windrichting tijdens El Niño. Kijk op bron 11 waar het Pacaya-Samiria-reservaat ligt ten opzichte van de hoge Andes.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de wind komt in dit gebied tijdens El Niño uit het westen (in plaats van de standaard waaiende oostpassaat) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor dit gebied aan de lijzijde / in de regenschaduw van de Andes komt te liggen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de wind in dit gebied tijdens [[El Niño]] uit het [[westen]] komt (in plaats van de normale oostpassaat), komt het Pacaya-Samiria-reservaat ([[bron 11]]) aan de [[lijzijde / in de regenschaduw van de Andes]] te liggen, {{waardoor}} er minder neerslag valt.",
      examentip:
        "Let goed op oost en west: normaal brengt de oostpassaat vochtige lucht naar het Amazonegebied; tijdens El Niño komt de lucht uit het westen en valt de neerslag juist aan de westkant van de Andes."
    },

    // ========================================================================
    // OPGAVE 5 — Migratie vanuit Venezuela (Domein: Gebieden | D1 | 9 pt)
    // ========================================================================
    {
      id: "2026-tv1-vr21",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Migratie vanuit Venezuela",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik bron 15. In bron 15 staan de letters a tot en met d. Elke letter is van toepassing op de zin die ervoor staat. Hieronder staan acht begrippen:\n- culturele diffusie    - informele sector\n- exportvalorisatie     - neoliberalisme\n- Gini-coëfficiënt      - oligarchie\n- handelsbalans         - socialisme",
      vraagtekst:
        "Noteer de letters a tot en met d uit bron 15 op je antwoordblad. Schrijf achter elke letter het juiste begrip. Let op: je gebruikt vier van de acht begrippen.",
      bronnen: [bron("bron15", { autoOpen: true })],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["socialisme"],
        ["handelsbalans"],
        ["gini-coefficient", "gini coefficient", "gini"],
        ["oligarchie"]
      ],
      formuleerhint:
        "Lees bij elke letter (a t/m d) in bron 15 precies de zin die eraan voorafgaat. Streep de vier begrippen die overduidelijk niet passen (bijv. over cultuur of vrije markt) eerst weg.",
      aanvulling:
        "Officiële aanvulling correctievoorschrift (CvTE 2026-1, VW-0131-a-26-1-c-A1): bij vraag 21 moeten bij a alle antwoorden, ook een blanco antwoord, goedgerekend worden.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "3 juiste combinaties: a - socialisme (LET OP: volgens de officiële CvTE-aanvulling wordt bij a élk antwoord, ook blanco, goedgerekend!), b - handelsbalans, c - Gini-coëfficiënt, d - oligarchie."
        },
        {
          punten: 1,
          beschrijving:
            "Alle 4 combinaties juist (4 juist = 2 pt; 3 juist = 1 pt; minder dan 3 juist = 0 pt; tel a altijd als goed mee)."
        }
      ],
      modelantwoord:
        "a - [[socialisme]] (volgens de officiële CvTE-aanvulling 2026-1 worden bij a alle antwoorden, ook blanco, goedgerekend)\nb - [[handelsbalans]]\nc - [[Gini-coëfficiënt]]\nd - [[oligarchie]]",
      examentip:
        "Let bij het nakijken goed op de officiële aanvulling van het CvTE: bij (a) krijg je sowieso goed gerekend, dus jouw score hangt af van b (handelsbalans), c (Gini-coëfficiënt) en d (oligarchie)."
    },
    {
      id: "2026-tv1-vr22",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Migratie vanuit Venezuela",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 15. De Venezolaanse regering deed weinig om de emigratie tegen te gaan.",
      vraagtekst:
        "Geef hiervoor een reden\n• vanuit de politieke dimensie;\n• vanuit de economische dimensie.",
      bronnen: [bron("bron15")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "tegenstanders",
          "politieke tegenstanders",
          "oppositie",
          "spanningen",
          "onrust",
          "protesten"
        ],
        [
          "werkloosheid",
          "werkzoekenden",
          "geen geld",
          "niet het geld",
          "sociale voorzieningen",
          "onderwijs",
          "gezondheidszorg",
          "staatsuitgaven"
        ]
      ],
      formuleerhint:
        "Bedenk bij beide dimensies welk voordeel of welke beperking de regering van Maduro had als ontevreden inwoners vertrokken. Check streng dat reden 1 politiek is en reden 2 economisch.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Politieke dimensie: vluchtelingen waren vooral politieke tegenstanders van het systeem. / Het tegengaan van emigratie zou de interne spanningen kunnen verergeren (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Economische dimensie: er was grote werkloosheid / een overschot aan werkzoekenden. / De overheid had niet het geld om de massale uittocht effectief te controleren of te stoppen. / Als mensen emigreren, hoeft de overheid de sociale voorzieningen (onderwijs / gezondheidszorg) voor deze mensen niet in stand te houden (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• [[Politieke dimensie]]: de vertrekkende inwoners waren vaak [[politieke tegenstanders]] van het regime, {{waardoor}} het tegenhouden van emigratie de interne spanningen zou kunnen vergroten.\n• [[Economische dimensie]]: er was grote [[werkloosheid]] (en hoge [[staatsuitgaven]] / tekort aan geld om de uittocht te stoppen of voor iedereen sociale voorzieningen te betalen).",
      examentip:
        "Blijf bij dit soort dimensievragen dicht bij bron 15: de tekst noemt expliciet hoge staatsuitgaven, stijgende werkloosheid, gezondheidszorg en onderwijs."
    },
    {
      id: "2026-tv1-vr23",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Migratie vanuit Venezuela",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 4,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 16 en het kaartenkatern. In de landen in het westen van Zuid-Amerika hebben zich meer Venezolanen gevestigd dan in de landen in het oosten van Zuid-Amerika.",
      vraagtekst:
        "Geef\n• twee redenen waarom zich in de landen in het westen van Zuid-Amerika meer Venezolanen gevestigd hebben;\n• twee redenen waarom Bolivia hierop een uitzondering is.",
      bronnen: [bron("bron16"), kaartenkatern("kaarten van Zuid-Amerika (taal, infrastructuur/wegen, welvaart en reliëf/hoogte).")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["spaans", "spaanstalig", "spaanstalige", "taal"],
        ["pan-american highway", "over de weg", "bereikbaar", "infrastructuur", "wegennet"],
        ["minder welvarend", "armer", "arm", "lage welvaart", "laag bbp"],
        ["hoge ligging", "hoogte", "hoogland", "andes", "gezondheidsproblemen", "hoogteziekte"]
      ],
      formuleerhint:
        "Gebruik het kaartenkatern voor vier verschillende kaartlagen over Zuid-Amerika: vergelijk voor de eerste twee redenen het westen met het oosten (cultuur en bereikbaarheid) en check voor Bolivia twee afwijkende kenmerken (economisch en fysisch).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Reden westen (1): alle landen in het westen van Zuid-Amerika zijn (net als Venezuela) Spaanstalige landen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Reden westen (2): de landen in het westen van Zuid-Amerika zijn goed bereikbaar over de weg / via de Pan-American Highway (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uitzondering Bolivia (1): Bolivia is een minder welvarend land (dan de andere landen in het westen van Zuid-Amerika) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uitzondering Bolivia (2): de hoge ligging van (delen van) Bolivia kan voor immigranten gezondheidsproblemen opleveren (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Twee redenen voor het westen van Zuid-Amerika:\n1. De westelijke landen zijn (net als Venezuela) [[Spaanstalig]] (itt. Brazilië).\n2. De westelijke landen zijn goed [[bereikbaar over de weg]] via de [[Pan-American Highway]].\n\nTwee redenen waarom Bolivia een uitzondering is:\n3. Bolivia is [[minder welvarend]] dan de andere westelijke landen.\n4. De [[hoge ligging]] van delen van Bolivia kan voor immigranten [[gezondheidsproblemen]] opleveren.",
      examentip:
        "Een 4-puntsvraag met 'twee + twee' vraagt om vier duidelijk losse argumenten. Zet ze onder elkaar met 1 t/m 4 en noem zowel de menselijke (taal, welvaart, infrastructuur) als de fysische factor (hoge ligging)."
    },
    {
      id: "2026-tv1-vr24",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Migratie vanuit Venezuela",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 1,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Niet alle Venezolaanse migranten bleven in Zuid-Amerika. Een deel migreerde naar Spanje.",
      vraagtekst:
        "Geef aan waarom de migratie van Venezolanen naar Spanje een vorm van selectieve migratie is.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        [
          "rijkeren",
          "rijken",
          "meer geld",
          "welvarend",
          "hogere inkomens",
          "vliegtuig",
          "vliegticket",
          "betalen"
        ]
      ],
      formuleerhint:
        "Wat betekent 'selectieve migratie'? Bedenk wélke specifieke groep Venezolanen een grote afstand over de oceaan naar Spanje kan overbruggen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat alleen rijkeren de mogelijkheid hebben om Venezuela per vliegtuig te verlaten (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Het is [[selectieve migratie]], {{omdat}} alleen [[rijkeren]] de financiële mogelijkheid hebben om Venezuela [[per vliegtuig]] (naar Spanje) te verlaten.",
      examentip:
        "Benoem bij selectieve migratie altijd het concrete kenmerk waarop geselecteerd wordt (hier: inkomen/rijkdom in combinatie met vliegreiskosten), niet alleen 'niet iedereen gaat mee'."
    },

    // ========================================================================
    // OPGAVE 6 — Bebouwing aan de Nederlandse kust (Domein: Leefomgeving | E1 | 8 pt)
    // ========================================================================
    {
      id: "2026-tv1-vr25",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Bebouwing aan de Nederlandse kust",
      vraagnummer: 25,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Het kustbeheer in Nederland is gericht op het handhaven van de basiskustlijn en wordt uitgevoerd door Rijkswaterstaat.",
      vraagtekst:
        "Geef de maatregel die Rijkswaterstaat neemt als de kustlijn zich landinwaarts verplaatst.",
      bronnen: [],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [["zandsuppletie", "zandsuppleties", "zand opspuiten"]],
      formuleerhint:
        "Eén kernbegrip uit het Nederlandse kustbeleid volstaat — let op de precieze vakterm voor het aanvullen van zand voor of op de kust.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat de basiskustlijn wordt gehandhaafd door zandsuppleties uit te voeren (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Rijkswaterstaat handhaaft de basiskustlijn door het uitvoeren van [[zandsuppleties]].",
      examentip:
        "Gebruik bij dit soort directe kennisvragen het exacte vakbegrip ('zandsuppletie') en ga niet onnodig uitweiden."
    },
    {
      id: "2026-tv1-vr26",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Bebouwing aan de Nederlandse kust",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik bron 17. Bebouwing op het strand verstoort natuurlijke processen in de duinen. Hierdoor kan de primaire functie van de duinen op termijn in gevaar komen.",
      vraagtekst:
        "Leg uit waardoor bebouwing op het strand de primaire functie van de duinen op termijn in gevaar kan brengen. Je uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron17")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["minder zand", "zand", "waaien", "verstuiving", "tegenhoudt", "blokkeert"],
        ["aangroeien", "aangroei", "duinvorming", "groeien", "herstellen"]
      ],
      formuleerhint:
        "Kijk op de foto in bron 17 waar de strandhuisjes precies staan (vlak voor de duinen). Beschrijf in een oorzaak-gevolgzin wat ze tegenhouden en welk effect dat op de duinen heeft.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: door de bebouwing op het strand kan minder zand naar het duingebied waaien (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor de duinen minder goed kunnen (blijven) aangroeien (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de bebouwing op het strand ([[bron 17]]) het aanwaaien van [[zand]] richting het duingebied belemmert, kunnen de duinen minder goed (blijven) [[aangroeien]], {{waardoor}} hun kustbeschermende functie op termijn in gevaar komt.",
      examentip:
        "Denk om het natuurlijke proces tussen strand en duin (verstuiving → aangroei). Noem expliciet dat er minder zand naar de duinen waait."
    },
    {
      id: "2026-tv1-vr27",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Bebouwing aan de Nederlandse kust",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg ... uit",
      context:
        "Gebruik bron 18. In het westen van Schouwen-Duiveland heeft zich strandtoerisme ontwikkeld. Ten noorden van Renesse is echter veel meer strandtoerisme dan bij de stranden ten westen van Burgh-Haamstede.",
      vraagtekst:
        "Leg vanuit de dimensie natuur uit dat strandtoerisme ten noorden van Renesse veiliger is dan strandtoerisme ten westen van Burgh-Haamstede. Je uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron("bron18")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["luwte", "lijzijde", "beschut", "afgeschermd"],
        [
          "rustiger",
          "minder sterke stroming",
          "minder stroming",
          "minder golfslag",
          "lagere golven",
          "minder golven"
        ]
      ],
      formuleerhint:
        "Vergelijk de ligging van beide stranden op bron 18 met de overheersende (zuid)westenwind in Nederland. Maak de oorzaak-gevolgrelatie én het contrast tussen Renesse en Burgh-Haamstede expliciet.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de zee ten noorden van Renesse ligt (in tegenstelling tot de zee bij de stranden ten westen van Burgh-Haamstede) in de luwte / aan de lijzijde van het westelijk deel van Schouwen-Duiveland (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor de zee daar rustiger is / een minder sterke stroming heeft / minder golfslag heeft en er veilig gezwommen kan worden (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Op [[bron 18]] is te zien dat de zee ten noorden van Renesse ({{in tegenstelling tot}} de stranden ten westen van Burgh-Haamstede) in de [[luwte / aan de lijzijde]] van het westelijk deel van Schouwen-Duiveland ligt, {{waardoor}} de zee daar [[rustiger]] is (minder sterke stroming / minder golfslag) en er veiliger gezwommen kan worden.",
      examentip:
        "Als een vraag twee locaties vergelijkt, maak dat contrast dan expliciet met 'in tegenstelling tot' of 'terwijl' en leg uit wáár het water rustiger is (luwte/lijzijde)."
    },
    {
      id: "2026-tv1-vr28",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · Bebouwing aan de Nederlandse kust",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 18 en de kaart Zuid-Nederland in het kaartenkatern. Na de aanleg van de Brouwersdam ontstonden in het Grevelingenmeer geen nieuwe zandplaten meer. In de Oosterschelde ontstaan nog wel nieuwe zandplaten.",
      vraagtekst:
        "Beschrijf in drie stappen waardoor in de Oosterschelde nog wel nieuwe zandplaten ontstaan.",
      bronnen: [bron("bron18"), kaartenkatern("kaart Zuid-Nederland (Deltawerken: Brouwersdam en Oosterscheldekering).")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["open waterkering", "oosterscheldekering", "stormvloedkering", "halfopen"],
        ["eb en vloed", "getij", "getijde", "in en uit", "in- en uitstromen"],
        ["erosie", "sedimentatie", "zandplaten"]
      ],
      formuleerhint:
        "Bouw een keten van drie stappen op door de Oosterscheldekering (in bron 18) te vergelijken met de gesloten Brouwersdam: (1) type waterkering, (2) wat gebeurt er daardoor met het zeewater, (3) welke rivier-/kustprocessen vinden daardoor plaats?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De Oosterscheldekering is (in tegenstelling tot de Brouwersdam) een open waterkering (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waardoor het zeewater (in tegenstelling tot bij het Grevelingenmeer) bij eb en vloed (nog steeds) in en uit de Oosterschelde kan stromen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waardoor in de Oosterschelde (nog steeds) erosie en sedimentatie plaatsvinden (waardoor zandplaten kunnen ontstaan) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. De [[Oosterscheldekering]] ([[bron 18]]) is, {{in tegenstelling tot}} de gesloten Brouwersdam, een [[open waterkering]].\n2. {{Waardoor}} het zeewater (anders dan in het Grevelingenmeer) bij [[eb en vloed]] nog steeds in en uit de Oosterschelde kan stromen.\n3. {{Waardoor}} er nog steeds [[erosie en sedimentatie]] plaatsvinden, zodat nieuwe [[zandplaten]] kunnen ontstaan.",
      examentip:
        "Noem in stap 3 zowel 'erosie' als 'sedimentatie'. Dat koppelpaar laat zien hoe zand wordt verplaatst én weer afgezet tot platen."
    },

    // ========================================================================
    // OPGAVE 7 — De stad als gezonde leefomgeving (Domein: Leefomgeving | E1 | 9 pt)
    // ========================================================================
    {
      id: "2026-tv1-vr29",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · De stad als gezonde leefomgeving",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik de bronnen 19 en 20. Tussen stadswijken bestaan verschillen in gezondheid en in levensverwachting.",
      vraagtekst:
        "Beredeneer vanuit de economische dimensie waarom het verschil in levensverwachting tussen wijken groot kan zijn.",
      bronnen: [bron("bron19"), bron("bron20")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["inkomen", "welvaart", "sociaal-economisch", "geld", "koopkracht"],
        [
          "gezond eten",
          "voeding",
          "sportvoorzieningen",
          "sport",
          "gezondheidszorg",
          "zorg",
          "binnenmilieu",
          "woningen"
        ]
      ],
      formuleerhint:
        "Start vanuit een duidelijk economisch verschil tussen wijken (zie bron 19), en redeneer in de tweede stap hoe dat concrete gevolgen heeft voor de gezondheid en levensverwachting van inwoners.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Het gemiddelde inkomen / de welvaart tussen wijken verschilt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat de toegang tot gezond eten / sportvoorzieningen / gezondheidszorg / woningen met een gezond binnenmilieu voor minder welvarende inwoners beperkter kan zijn (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Het gemiddelde [[inkomen / de welvaart]] verschilt sterk tussen stadswijken (zoals Overvecht en Noordoost in [[bron 19]]), {{zodat}} de toegang tot [[gezond eten, sportvoorzieningen, gezondheidszorg of woningen met een gezond binnenmilieu]] voor minder welvarende inwoners beperkter kan zijn.",
      examentip:
        "Maak de stap tussen 'lager inkomen' en 'lagere levensverwachting' concreet! Zeg niet alleen 'minder geld is ongezonder', maar noem minstens één concreet mechanisme (voeding, sport, zorg of binnenmilieu)."
    },
    {
      id: "2026-tv1-vr30",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · De stad als gezonde leefomgeving",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 21 en 22. De maatregelen 7 en 19 kunnen de sociale cohesie in een wijk versterken, maar ze kunnen ook een risico vormen voor de leefbaarheid in de wijk.",
      vraagtekst:
        "Geef aan waarom deze maatregelen\n• de sociale cohesie in een wijk kunnen versterken;\n• ook een risico kunnen vormen voor de leefbaarheid in een wijk.",
      bronnen: [bron("bron21"), bron("bron22")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["ontmoeten", "ontmoetingsplek", "ontmoetingsplekken", "contact", "samenkomen"],
        ["verpauperen", "in verval", "slecht onderhoud", "onoverzichtelijk", "onveilig"]
      ],
      formuleerhint:
        "Zoek eerst maatregelen 7 ('ruimte voor sport en spel') en 19 ('volksmoestuin/stadslandbouw') op in bron 22. Koppel ze eerst aan 'ontmoeten' (bron 21) en bedenk daarna wat er mis kan gaan in de openbare ruimte.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Met deze maatregelen worden plekken gecreëerd waar mensen elkaar (kunnen) ontmoeten (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Volkstuinen / speeltuinen / beweegpleinen kunnen (bij slecht onderhoud) makkelijk verpauperen / in verval raken. / Volkstuinen / speeltuinen / beweegpleinen kunnen zorgen voor een onoverzichtelijke inrichting van de openbare ruimte (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Sociale cohesie: met maatregelen 7 (speeltuin/beweegplein) en 19 (volksmoestuin/stadslandbouw) uit [[bron 22]] worden plekken gecreëerd waar buurtbewoners elkaar kunnen [[ontmoeten]] ([[bron 21]]).\n• Risico leefbaarheid: deze plekken kunnen bij slecht onderhoud makkelijk [[verpauperen / in verval raken]] (of zorgen voor een [[onoverzichtelijke inrichting]] van de openbare ruimte).",
      examentip:
        "Let erop dat je bij het tweede punt concreet over dít type voorziening (speeltuin/volkstuin) spreekt — denk aan onderhoud/verpaupering of sociale onveiligheid door onoverzichtelijkheid."
    },
    {
      id: "2026-tv1-vr31",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · De stad als gezonde leefomgeving",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 22. De maatregelen 5, 17 en 24 beperken de gevolgen van klimaatverandering in de stad.",
      vraagtekst:
        "Geef twee manieren waarop deze maatregelen de gevolgen van klimaatverandering beperken.",
      bronnen: [bron("bron22")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "water vasthouden",
          "wateropvang",
          "wateroverlast",
          "regenval",
          "extreme regen",
          "infiltratie",
          "opvangen"
        ],
        [
          "verkoelend",
          "verkoeling",
          "hittegolven",
          "hitte",
          "hittestress",
          "temperatuur",
          "schaduw"
        ]
      ],
      formuleerhint:
        "Zoek de maatregelen 5, 17 en 24 op in bron 22: wat hebben ze gemeen? Koppel dit type maatregel aan de twee belangrijkste gevolgen van klimaatverandering in steden.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In een groene leefomgeving wordt tijdens extreme regenval water beter vastgehouden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Een groene leefomgeving heeft tijdens hittegolven / extreem hoge temperaturen een verkoelend effect in de stad (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Maatregelen 5 (groen met wateropvang), 17 (groene daken) en 24 (fruitbomen) uit [[bron 22]] zorgen voor een groenere stad, en die:\n1. houdt tijdens extreme regenval [[water beter vast]] (beperkt wateroverlast);\n2. heeft tijdens hittegolven / extreem hoge temperaturen een [[verkoelend effect]] in de stad.",
      examentip:
        "Maak onderscheid tussen klimaatadaptatie (gevolgen beperken: water vasthouden + verkoelen) en mitigatie (CO₂-uitstoot verminderen). De vraag vraagt specifiek naar de gevolgen beperken."
    },
    {
      id: "2026-tv1-vr32",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · De stad als gezonde leefomgeving",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Maatregel 10 (zie bron 22) is een onderdeel van de energietransitie. De energietransitie heeft niet alleen invloed op de stad, maar ook op de ruimtelijke inrichting van landelijke gebieden.",
      vraagtekst:
        "Geef een gevolg van de energietransitie voor de ruimtelijke inrichting van landelijke gebieden in Nederland.",
      bronnen: [bron("bron22")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "windmolenpark",
          "windmolenparken",
          "windpark",
          "windturbines",
          "zonnepanelenpark",
          "zonnepanelenparken",
          "zonnepark",
          "zonneweide"
        ]
      ],
      formuleerhint:
        "Denk aan zichtbare ruimtelijke veranderingen buiten de stad (op het platteland) om duurzame energie op te wekken.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In landelijke gebieden worden windmolenparken / zonnepanelenparken aangelegd (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "In landelijke gebieden in Nederland worden [[windmolenparken]] of [[zonnepanelenparken]] aangelegd.",
      examentip:
        "Noem een concreet gevolg in het landschap ('windmolenparken/zonnepanelenparken') — alleen 'de lucht wordt schoner' is geen verandering in de ruimtelijke inrichting."
    },
    {
      id: "2026-tv1-vr33",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · De stad als gezonde leefomgeving",
      vraagnummer: 33,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Ruimtelijke gezondheidsanalyses worden meestal uitgevoerd op wijkniveau (zie bron 19). Gezien de herstructureringsprojecten van de laatste twintig jaar is het zinvoller om ruimtelijke (gezondheids)analyses uit te voeren op een ander schaalniveau.",
      vraagtekst:
        "Beredeneer waarom ruimtelijke analyses in wijken waar herstructurering plaatsgevonden heeft, zinvoller zijn als ze op een ander schaalniveau worden uitgevoerd.",
      bronnen: [bron("bron19")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "herstructurering",
          "verschillende woningtypes",
          "woningtypes",
          "gemengde",
          "verschillende woningen",
          "nieuwbouw"
        ],
        [
          "straatniveau",
          "buurtniveau",
          "blokniveau",
          "kleiner schaalniveau",
          "lager schaalniveau",
          "sociaal-economische verschillen",
          "niet naar voren",
          "gemiddelde"
        ]
      ],
      formuleerhint:
        "Bedenk wat er bij herstructurering (stedelijke vernieuwing) gebeurt met de woningvoorraad in een wijk, en beredeneer waarom een gemiddelde op wijkniveau daardoor informatie verbergt.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Bij veel herstructureringsprojecten de laatste twintig jaar werden binnen een wijk verschillende woningtypes gebouwd (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat bij een ruimtelijke (gezondheids)analyse op wijkniveau de sociaal-economische verschillen op straatniveau niet naar voren komen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} bij veel [[herstructureringsprojecten]] binnen één wijk [[verschillende woningtypes]] zijn gebouwd, {{komen}} bij een analyse op wijkniveau (zoals in [[bron 19]]) de [[sociaal-economische verschillen op straatniveau]] niet meer naar voren; {{daarom}} is inzoomen naar een lager schaalniveau zinvoller.",
      examentip:
        "Dit is een schoolvoorbeeld van 'zoomen' (schaalniveaus): een wijkgemiddelde verdoezelt verschillen zodra er gemengd wordt gebouwd."
    },

    // ========================================================================
    // CE 2026 TIJDVAK 2 (VW-0131-a-26-2) — 34 vragen, 66 punten
    // ========================================================================

    // ========================================================================
    // OPGAVE 1 — Territoriale en internationale wateren (Wereld | B1 | 8 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr01",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Territoriale en internationale wateren",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 1 en 2. De basis van de regelgeving over territoriale en internationale wateren werd al in de zeventiende eeuw gelegd.",
      vraagtekst:
        "Geef aan\n• waarom de basis van deze regelgeving juist toen werd gelegd;\n• welke twee landen uit bron 2 nog altijd een relatief grote exclusieve economische zone hebben door de regelgeving uit die periode.",
      bronnen: [bron2026tv2("bron1"), bron2026tv2("bron2")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "koloniale",
          "koloniaal",
          "zeevarende",
          "overzeese gebieden",
          "claimen",
          "veroveren",
          "afspraken"
        ],
        ["frankrijk"],
        ["verenigd koninkrijk", "engeland", "groot-brittannie", "groot-brittannië"]
      ],
      formuleerhint:
        "Beantwoord beide gedachtestreepjes apart: leg bij het eerste punt de link met de historische context van de zeventiende eeuw, en lees bij het tweede punt de twee landen direct af uit bron 2.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat het voor koloniale (zeevarende) machten noodzakelijk werd om afspraken te maken over het claimen / veroveren van overzeese gebieden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Frankrijk en Verenigd Koninkrijk / Engeland / Groot-Brittannië. (Opmerking CvTE: alleen als bij de tweede deelscore beide landen juist zijn 1 scorepunt toekennen.)"
        }
      ],
      modelantwoord:
        "• {{Omdat}} in de zeventiende eeuw [[koloniale (zeevarende) machten]] overzeese gebieden gingen claimen en veroveren, werd het noodzakelijk om internationale afspraken te maken over de wateren.\n• De twee landen uit [[bron 2]] zijn [[Frankrijk]] en het [[Verenigd Koninkrijk]] (Engeland / Groot-Brittannië).",
      examentip:
        "Let bij het tweede deelpunt op de strenge CvTE-regel: je krijgt dat punt alleen als beide landen goed zijn."
    },
    {
      id: "2026-tv2-vr02",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Territoriale en internationale wateren",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik de bronnen 1 en 2 en het kaartenkatern. De Spratly-eilanden zijn een archipel van zo’n 250 eilanden en riffen in het zuidelijke deel van de Zuid-Chinese Zee. Veel landen rondom de Zuid-Chinese Zee leggen een claim op (een deel van) de Spratly eilanden.",
      vraagtekst:
        "Beredeneer waarom veel landen rondom de Zuid-Chinese Zee een claim leggen op de Spratly-eilanden.",
      bronnen: [
        bron2026tv2("bron1"),
        bron2026tv2("bron2"),
        kaartenkatern2026tv2("kaarten van Zuidoost-Azië / Zuid-Chinese Zee.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["territoriale wateren", "eez", "exclusieve economische zone", "uitbreiden", "claimen"],
        ["economische", "militaire", "grondstoffen", "visserij", "olie", "gas", "recht"]
      ],
      formuleerhint:
        "Leg de redenering in twee stappen vast: wat verandert er juridisch op de kaart voor een land dat de eilanden bezit, en wat mag dat land daardoor in de omliggende wateren doen?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Het land dat de Spratly-eilanden bezit, zou zijn territoriale wateren / EEZ (in de Zuid-Chinese Zee) sterk uitbreiden / de wateren rondom de Spratly-eilanden dan tot zijn territoriale wateren mogen rekenen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat dat land het recht heeft om economische / militaire activiteiten in de wateren rondom de Spratly-eilanden te ontplooien (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Het land dat de Spratly-eilanden bezit, mag volgens de regels ([[bron 1 en 2]]) zijn [[territoriale wateren / EEZ]] in de Zuid-Chinese Zee sterk [[uitbreiden]], {{zodat}} het het recht krijgt om daar [[economische en/of militaire activiteiten]] te ontplooien.",
      examentip:
        "Noem niet alleen 'olie en gas' of 'visserij', maar benoem eerst expliciet de juridische tussenstap: uitbreiding van de territoriale wateren / EEZ."
    },
    {
      id: "2026-tv2-vr03",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Territoriale en internationale wateren",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 1. In 2023 sloten de Verenigde Naties een verdrag over het beschermen van internationale wateren.",
      vraagtekst:
        "Beredeneer waarom technologische ontwikkelingen het noodzakelijk maakten om dit verdrag te sluiten.",
      bronnen: [bron2026tv2("bron1")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "diepzeemijnbouw",
          "toegankelijk",
          "technologische",
          "bereikbaar",
          "nieuwe technieken",
          "grondstoffen winnen"
        ],
        [
          "ecologische",
          "milieu",
          "natuur",
          "biodiversiteit",
          "dreigingen",
          "schade",
          "beschermen"
        ]
      ],
      formuleerhint:
        "Verbind techniek aan een concrete economische activiteit op de zeebodem en sluit af met het gevolg waarom internationale beschermingsregels nodig werden.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Door technologische ontwikkelingen worden gebieden in de internationale wateren toegankelijk voor diepzeemijnbouw (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Wat kan leiden tot ecologische dreigingen die gepaard gaan met economische activiteiten, zodat het noodzakelijk is om ook die wateren te beschermen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Door}} technologische ontwikkelingen worden gebieden in de internationale wateren toegankelijk voor [[diepzeemijnbouw]] ([[bron 1]]), {{wat leidt tot}} [[ecologische dreigingen]] door economische activiteiten, {{zodat}} een VN-verdrag nodig werd om die wateren te beschermen.",
      examentip:
        "Maak het verband tussen techniek en natuur expliciet: noem zowel de nieuwe activiteit (diepzeemijnbouw) als het risico (ecologische dreigingen)."
    },
    {
      id: "2026-tv2-vr04",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · Territoriale en internationale wateren",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 1. Vervuiling van internationale wateren is lastiger op te lossen dan vervuiling van territoriale wateren.",
      vraagtekst:
        "Beredeneer waarom vervuiling van internationale wateren lastig op te lossen is.",
      bronnen: [bron2026tv2("bron1")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "van iedereen",
          "geen staatkundige grenzen",
          "geen eigenaar",
          "niemand",
          "geen land",
          "buiten territorial"
        ],
        [
          "verantwoordelijkheid",
          "voelen geen",
          "nemen geen",
          "aanspreken",
          "oplossen",
          "handhaven"
        ]
      ],
      formuleerhint:
        "Koppel het ontbreken van eigendom of landsgrenzen op volle zee direct aan het gedrag van landen en bedrijven.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De internationale wateren zijn van iedereen / in de internationale wateren liggen geen staatkundige grenzen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat landen (en bedrijven) geen verantwoordelijkheid voelen / nemen voor (het oplossen van) de vervuiling van de internationale wateren (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "In de internationale wateren ([[bron 1]]) liggen [[geen staatkundige grenzen]] (de wateren zijn van iedereen), {{zodat}} landen en bedrijven geen [[verantwoordelijkheid]] voelen of nemen om de vervuiling op te lossen.",
      examentip:
        "Denk aan het klassieke 'tragedy of the commons'-principe: benoem eerst dat er geen grenzen/eigenaar zijn en pas daarna het gevolg (geen verantwoordelijkheid nemen)."
    },

    // ========================================================================
    // OPGAVE 2 — De productie van zonnepanelen (Wereld | B1 | 8 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr05",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De productie van zonnepanelen",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 3 en 4.\nStelling: de productieketen van zonnepanelen in 2010 past in het traditionele centrum-periferiepatroon.",
      vraagtekst:
        "Geef een argument\n• voor deze stelling;\n• tegen deze stelling.",
      bronnen: [bron2026tv2("bron3"), bron2026tv2("bron4")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "vraag",
          "afzet",
          "europa",
          "centrumlanden",
          "centrumgebieden",
          "niet uit (semi)perifere"
        ],
        [
          "polysilicium",
          "grondstof",
          "noord-amerika",
          "hoogwaardige",
          "wafers",
          "zonnecellen",
          "china"
        ]
      ],
      formuleerhint:
        "Kijk naar de verdeling van grondstoffen, hoogwaardige productie en afzetmarkt in 2010 in bron 3 en 4. Vergelijk dat met wat je verwacht bij het traditionele centrum-periferiepatroon (grondstoffen uit periferie, hoogwaardige producten & vraag in centrum).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Argument voor de stelling: uit het antwoord moet blijken dat de vraag naar zonnepanelen toen vooral uit centrumlanden / uit Europa / (nog) niet uit (semi)perifere landen kwam (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Argument tegen de stelling (bijv.): de grondstof (polysilicium) voor zonnepanelen kwam grotendeels uit centrumlanden / Europa / Noord-Amerika; óf (semi)perifere landen produceerden / China produceerde (ook toen al) hoogwaardige producten / wafers / zonnecellen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Voor de stelling: volgens [[bron 3 en 4]] kwam de [[vraag naar zonnepanelen]] in 2010 vooral uit [[centrumlanden]] (Europa) en nog niet uit (semi)perifere landen.\n• Tegen de stelling: de [[grondstof (polysilicium)]] kwam juist grotendeels uit centrumlanden (Europa/Noord-Amerika) — én/of [[China]] produceerde toen al hoogwaardige producten zoals [[wafers en zonnecellen]].",
      examentip:
        "Geef bij een 'voor en tegen'-vraag altijd één scherp, niet-tegenstrijdig argument per gedachtestreepje, gekoppeld aan de specifieke rollen in een centrum-periferiepatroon."
    },
    {
      id: "2026-tv2-vr06",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De productie van zonnepanelen",
      vraagnummer: 6,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 1,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context: "Gebruik bron 4.",
      vraagtekst:
        "Toon met bron 4 aan dat in de productieketen van zonnepanelen geen reshoring plaatsvindt.",
      bronnen: [bron2026tv2("bron4")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "altijd al",
          "azie",
          "azië",
          "china",
          "nooit grootschalig",
          "teruggehaald",
          "steeds vaker",
          "toegenomen"
        ]
      ],
      formuleerhint:
        "Controleer eerst de betekenis van 'reshoring' (productie terughalen naar het eigen/centrumland) en vergelijk dat direct met wat bron 4 laat zien over de verschuiving richting Azië/China.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Voorbeelden van een juist antwoord: De productie van zonnepanelen heeft altijd al in Azië / China plaatsgevonden / nooit grootschalig in centrumgebieden plaatsgevonden (en kan dus ook niet teruggehaald worden). / De (onderdelen van) de zonnepanelen komen steeds vaker uit China (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Uit [[bron 4]] blijkt dat de productie van (onderdelen van) zonnepanelen [[altijd al vooral in Azië/China]] heeft plaatsgevonden (en dat het aandeel uit China alleen maar verder toeneemt), {{zodat}} er geen sprake is van [[reshoring]] (terughalen naar centrumlanden).",
      examentip:
        "Bij 'reshoring' gaat het om terughalen van eerder verplaatste productie — als het nooit grootschalig in Europa/centrumgebieden zat of juist méér naar China gaat, is dat het directe bewijs."
    },
    {
      id: "2026-tv2-vr07",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De productie van zonnepanelen",
      vraagnummer: 7,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Tussen 2013 en 2018 hanteerde de Europese Unie importheffingen op Chinese zonnepanelen. Exportgeoriënteerde landen proberen importheffingen te ontwijken.",
      vraagtekst:
        "Geef aan op welke manier een exportgeoriënteerd land importheffingen kan ontwijken.",
      bronnen: [],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        [
          "assemblage",
          "productie",
          "fabriek",
          "verplaatsen",
          "andere landen",
          "derde land",
          "geen importheffingen"
        ]
      ],
      formuleerhint:
        "Bedenk hoe een bedrijf kan zorgen dat een eindproduct op papier niet meer uit het land komt waar de EU een importheffing op heft.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Een voorbeeld van een juist antwoord is: China kan de assemblage (van zonnecellen naar zonnepanelen) naar andere landen (waarvoor geen importheffingen gelden) verplaatsen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Door de [[assemblage]] (of productie) te [[verplaatsen naar andere landen]] waarvoor geen Europese [[importheffingen]] gelden.",
      examentip:
        "Geef een concrete ruimtelijke strategie (assemblage verplaatsen naar een derde land) — 'smokkelen' of 'de prijs verlagen' wordt in het CE-model niet bedoeld."
    },
    {
      id: "2026-tv2-vr08",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De productie van zonnepanelen",
      vraagnummer: 8,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 3 en het kaartenkatern. Europa wil zelf op grote schaal op een milieuvriendelijke manier zonnepanelen produceren.",
      vraagtekst:
        "Geef een reden\n• om de eerste stappen in de productie van zonnepanelen in Noorwegen te doen;\n• om de laatste stap in de productie van zonnepanelen in Oost-Europa te doen.",
      bronnen: [
        bron2026tv2("bron3"),
        kaartenkatern2026tv2("kaarten van Europa (energiebronnen/waterkracht en lonen/welvaart).")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["waterkracht", "waterkrachtcentrales", "duurzame energie", "groene energie", "schone energie"],
        ["lonen", "lage lonen", "productiekosten", "arbeidskosten", "goedkoop", "assemblage"]
      ],
      formuleerhint:
        "Koppel elke stap uit bron 3 aan de bijbehorende vestigingsfactor uit het kaartenkatern: wat heeft de eerste stap (polysilicium/siliciumstaven) vooral nodig, en wat bepaalt de kosten van de laatste stap (assemblage)?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat Noorwegen met waterkrachtcentrales energie opwekt / duurzame energie opwekt om polysilicium/siliciumstaven te maken (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat lonen / productiekosten in Oost-Europa relatief laag zijn om de assemblage van zonnepanelen te doen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Noorwegen (eerste stappen): wekt veel [[duurzame energie]] op met [[waterkrachtcentrales]] (energie-intensieve stap: polysilicium/siliciumstaven).\n• Oost-Europa (laatste stap): de [[lonen / productiekosten]] zijn er relatief [[laag]] (arbeidsintensieve assemblage van zonnepanelen).",
      examentip:
        "Maak bij Noorwegen expliciet dat het om waterkracht/duurzame energie gaat — niet alleen 'goedkoop' of 'veel ruimte'."
    },
    {
      id: "2026-tv2-vr09",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · De productie van zonnepanelen",
      vraagnummer: 9,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 4. In Nederland worden recyclebare zonnepanelen ontwikkeld. Dit wordt niet alleen gezien als een gunstige ontwikkeling op het gebied van duurzaamheid, maar ook als een geopolitieke strategie.",
      vraagtekst:
        "Beredeneer waarom de ontwikkeling van recyclebare zonnepanelen wordt gezien als een geopolitieke strategie.",
      bronnen: [bron2026tv2("bron4")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["recyclen", "hergebruiken", "nieuwe grondstoffen", "importeren", "geimporteerd", "minder import"],
        ["minder afhankelijk", "afhankelijkheid", "china", "andere landen", "energievoorziening"]
      ],
      formuleerhint:
        "De vraag gaat over een *geopolitieke* strategie (dus niet over het milieu!). Beredeneer in twee stappen wat recycling doet met importbehoefte en met machts-/afhankelijkheidsrelaties met andere landen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Door (delen van) zonnepanelen te recyclen hoeven geen nieuwe grondstoffen / zonnepanelen geïmporteerd te worden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat Nederland / de Europese Unie voor de energievoorziening minder afhankelijk van China / andere landen wordt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} (delen van) zonnepanelen gerecycled kunnen worden, hoeven er minder nieuwe [[grondstoffen of zonnepanelen geïmporteerd]] te worden ([[bron 4]]), {{zodat}} Nederland en de EU voor hun energievoorziening [[minder afhankelijk van China]] (en andere landen) worden.",
      examentip:
        "Spreek bij 'geopolitiek' altijd over afhankelijkheid, leveringszekerheid en relaties tussen staten/machtsblokken — laat de milieuvoordelen hier achterwege."
    },

    // ========================================================================
    // OPGAVE 3 — Vulkaanuitbarstingen op het schiereiland Reykjanes (Aarde | C1 | 8 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr10",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Vulkaanuitbarstingen op het schiereiland Reykjanes",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik het kaartenkatern. Dwars door IJsland loopt een divergente plaatgrens die ontstaan is door ridge push. Divergentie ontstaat meestal niet alleen door ridge push. Ook een andere kracht draagt bij aan divergentie.",
      vraagtekst:
        "Geef aan\n• welke andere kracht bijdraagt aan divergentie;\n• waardoor die andere kracht geen rol speelt bij divergentie op IJsland.",
      bronnen: [kaartenkatern2026tv2("kaart van platentektoniek / plaatgrenzen rond de Noord-Atlantische Oceaan.")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["slab pull", "trekkracht"],
        ["subduceren", "subductie", "onderduik", "noord-amerikaanse plaat", "euraziatische plaat", "nergens"]
      ],
      formuleerhint:
        "Noem bij het eerste bolletje de tegenhanger van ridge push. Kijk vervolgens op de platentektoniekkaart in het kaartenkatern naar de overige randen van de Noord-Amerikaanse en Euraziatische plaat.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "slab pull"
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat de platen waar IJsland op ligt / de Noord-Amerikaanse plaat en de Euraziatische plaat (bijna) nergens subduceren (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• De andere kracht is [[slab pull]] (trekkracht van een onderduikende oceanische plaat).\n• Deze kracht speelt bij IJsland geen rol, {{omdat}} de [[Noord-Amerikaanse plaat en de Euraziatische plaat]] volgens het kaartenkatern (bijna) nergens [[subduceren]].",
      examentip:
        "Schrijf het juiste vakbegrip 'slab pull' (en niet 'convectiestroming') en controleer expliciet op de wereldkaart waar de randen van die twee platen liggen."
    },
    {
      id: "2026-tv2-vr11",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Vulkaanuitbarstingen op het schiereiland Reykjanes",
      vraagnummer: 11,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg ... uit",
      context:
        "Gebruik bron 5. De vulkaanuitbarstingen op Reykjanes leiden tot vulkaantoerisme.",
      vraagtekst:
        "Leg met een kenmerk van de lava uit, waardoor toeristen relatief veilig dichtbij de vulkaanuitbarstingen kunnen komen.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2026tv2("bron5")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["lage viscositeit", "dunvloeibaar", "dunne lava", "makkelijk ontgast", "gassen ontsnappen", "basaaltisch", "basaltisch"],
        ["effusief", "effusieve", "rustig", "niet explosief", "weinig explosief"]
      ],
      formuleerhint:
        "Begin bij de eigenschap van basaltische lava (stroperigheid of gasgedrag) en leg in één duidelijke oorzaak-gevolgzin uit wat voor type uitbarsting daaruit volgt.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de lava heeft een lage viscositeit / ontgast makkelijk (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor de uitbarstingen effusief zijn / rustig verlopen (en toeristen relatief veilig dichtbij kunnen komen) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de lava bij IJsland ([[bron 5]]) een [[lage viscositeit]] heeft en makkelijk ontgast, verlopen de uitbarstingen [[effusief]] / rustig, {{waardoor}} toeristen er relatief veilig dichtbij kunnen komen.",
      examentip:
        "Gebruik de exacte vaktermen 'lage viscositeit' (dunvloeibaar) en 'effusief'. Zeg niet alleen 'de lava stroomt langzaam' — juist het rustige, niet-explosieve karakter maakt het relatief veilig."
    },
    {
      id: "2026-tv2-vr12",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Vulkaanuitbarstingen op het schiereiland Reykjanes",
      vraagnummer: 12,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Welke twee",
      context:
        "Gebruik bron 6. Hieronder staan zes geomorfologische verschijnselen:\n- delta            - morene             - puinwaaier\n- slenk            - plooiingsgebergte  - schildvulkaan",
      vraagtekst:
        "Welke twee geomorfologische verschijnselen zijn te herkennen in de kaart van bron 6?",
      bronnen: [bron2026tv2("bron6")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [["slenk"], ["schildvulkaan"]],
      formuleerhint:
        "Koppel de zes opties aan een divergente plaatgrens met effusief vulkanisme: welke vier verschijnselen passen bij rivieren, gletsjers of convergente platen en vallen dus direct af?",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "slenk"
        },
        {
          punten: 1,
          beschrijving: "schildvulkaan"
        }
      ],
      modelantwoord: "[[slenk]] en [[schildvulkaan]]",
      examentip:
        "Noem er precies twee! Als je er meer dan twee opschrijft, worden volgens de algemene examenregels alleen de eerste twee beoordeeld."
    },
    {
      id: "2026-tv2-vr13",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Vulkaanuitbarstingen op het schiereiland Reykjanes",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 6. Het schiereiland Reykjanes wordt door de IJslandse geologische dienst met seismometers en GPS-meetstations gemonitord. Meetgegevens van deze instrumenten worden gebruikt om nieuwe erupties te voorspellen.",
      vraagtekst:
        "Geef aan\n• welke verandering seismometers meten voorafgaand aan een nieuwe eruptie;\n• welke verandering GPS-meetstations meten voorafgaand aan een nieuwe eruptie.",
      bronnen: [bron2026tv2("bron6")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["aardbevingen", "trillingen", "meer", "krachtigere", "toename", "zwaarder"],
        ["verschuiving", "verschuivingen", "verplaatsing", "opheffing", "omhoog", "bodembeweging", "aardkorst"]
      ],
      formuleerhint:
        "Schrijf per instrument concreet op wát er verandert in de cijfers/metingen (let op het woord 'verandering' — alleen 'aardbevingen' of 'hoogte' zonder stijging/toename is te vaag).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat seismometers voorafgaand aan een nieuwe eruptie steeds meer (krachtigere) aardbevingen / trillingen meten (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat de GPS-meetstations voorafgaand aan een nieuwe eruptie (verticale) verschuivingen / verplaatsing in de aardkorst meten (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• [[Seismometers]] meten voorafgaand aan een nieuwe eruptie steeds meer (en krachtigere) [[aardbevingen / trillingen]].\n• [[GPS-meetstations]] meten (verticale) [[verschuivingen / verplaatsingen in de aardkorst]].",
      examentip:
        "Geef altijd de richting van de verandering mee ('steeds meer' / 'krachtigere' aardbevingen en 'verschuiving/verplaatsing' van de aardkorst)."
    },

    // ========================================================================
    // OPGAVE 4 — Massabewegingen bij de Illhorn in Zwitserland (Aarde | C1 | 8 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr14",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Massabewegingen bij de Illhorn in Zwitserland",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik bron 7. Op de hellingen van de berg Illhorn ontstaan elk jaar in de lente aardverschuivingen.",
      vraagtekst:
        "Leg uit waardoor deze aardverschuivingen juist in de lente ontstaan.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2026tv2("bron7")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["sneeuw smelt", "smeltwater", "smelten", "ontdooit", "bovenlaag", "dooi"],
        ["verzadigd", "met water verzadigd", "instabiel", "zwaarder", "glijvlak"]
      ],
      formuleerhint:
        "Maak expliciet wat er juist in de lente op een berghelling verandert met water/ijs en wat dat daarna doet met de stabiliteit van de bodem.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: in de lente smelt sneeuw / ontdooit de bovenlaag van de bodem (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor hellingen met water verzadigd raken (en instabiel worden) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} in de lente de [[sneeuw smelt]] en de bovenlaag van de bodem [[ontdooit]] ([[bron 7]]), raken de hellingen [[met water verzadigd]] en worden ze instabiel, {{waardoor}} aardverschuivingen ontstaan.",
      examentip:
        "Schrijf de cruciale tussenstap 'verzadigd met water' op — die verbindt het smelten direct aan het afglijden/instabiel worden van de helling."
    },
    {
      id: "2026-tv2-vr15",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Massabewegingen bij de Illhorn in Zwitserland",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 7. De Illgraben en de Illbach zijn twee rivieren die vanaf de Illhorn naar de Rhône stromen. In het dal van de Illgraben ontstaan vaker aardverschuivingen en modderstromen dan in het dal van de Illbach.",
      vraagtekst: "Geef hiervan twee oorzaken.",
      bronnen: [bron2026tv2("bron7")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["steiler", "helling", "reliëf", "relief", "hellingshoek"],
        ["minder begroeid", "minder vegetatie", "kaal", "begroeiing", "plantengroei", "wortels"]
      ],
      formuleerhint:
        "Vergelijk de dalen van de Illgraben en de Illbach direct met elkaar op bron 7 (denk aan de hellingshoek en aan de bedekking van de helling) en gebruik vergelijkende woorden zoals 'steiler dan' of 'minder ... dan'.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak 1: het (bovenste deel van het) dal van de Illgraben is steiler (dan dat van de Illbach) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Oorzaak 2: het dal van de Illgraben is minder begroeid (dan dat van de Illbach) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Het (bovenste deel van het) dal van de Illgraben is [[steiler dan]] dat van de Illbach ([[bron 7]]).\n2. Het dal van de Illgraben is [[minder begroeid dan]] dat van de Illbach.",
      examentip:
        "Gebruik bij vergelijkingsoorzaken altijd de vergrotende trap ('steiler', 'minder begroeid') zodat duidelijk is dat je beide dalen tegenover elkaar zet."
    },
    {
      id: "2026-tv2-vr16",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Massabewegingen bij de Illhorn in Zwitserland",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Aan de voet van de Illhorn is een puinwaaier ontstaan.",
      vraagtekst:
        "Beschrijf in twee stappen het ontstaan van deze puinwaaier.\nJe beschrijving moet twee exogene processen bevatten.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["verweerd", "verwering", "geerodeerd", "geërodeerd", "erosie"],
        ["afgezet", "sedimentatie", "rivier", "fluviatiel", "dal"]
      ],
      formuleerhint:
        "Let op de eis 'twee exogene processen': noem in stap 1 het proces dat gesteente losmaakt/uitslijt op de hellingen, en in stap 2 het proces waarmee het materiaal door stromend water in het dal blijft liggen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Verweerd / geërodeerd materiaal van de hellingen van de Illhorn (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Wordt door een rivier / fluviatiel proces afgezet (sedimentatie) in het dal (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. [[Verweerd / geërodeerd materiaal]] komt los van de hellingen van de Illhorn.\n2. {{Daarna}} wordt dit materiaal door een rivier ([[fluviatiel proces]]) [[afgezet (sedimentatie)]] aan de voet van de berg in het dal.",
      examentip:
        "Gebruik expliciet de exogene vaktermen ('verwering'/'erosie' en 'sedimentatie'/'afzetting') én noem het transportmiddel (rivier / fluviatiel proces)."
    },
    {
      id: "2026-tv2-vr17",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Massabewegingen bij de Illhorn in Zwitserland",
      vraagnummer: 17,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik bron 8. De Illgrabengeul mondt uit in de Rhône. De Rhône stroomt daarna van Zwitserland naar Frankrijk en vormt daar een groot dal. In de zomer kan het Rhônedal in Frankrijk snel en sterk opwarmen, waardoor hoge piekafvoeren kunnen ontstaan.",
      vraagtekst:
        "Leg uit dat door het snel en sterk opwarmen van het Rhônedal hoge piekafvoeren in de Rhône kunnen ontstaan.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2026tv2("bron8")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["warme", "vochtige", "lucht", "stijgt", "opstijgt", "opstijgende", "convectie"],
        ["onweersbuien", "buien", "neerslagintensiteit", "veel neerslag", "korte tijd", "stortbuien", "convectieve"]
      ],
      formuleerhint:
        "Denk aan het ontstaan van zomerse convectieve neerslag in een warm dal: wat gebeurt er met de lucht door de sterke opwarming, en wat voor buien levert dat op?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: door opwarming van het Rhônedal stijgt warme / vochtige lucht (snel) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor (onweers)buien met hoge neerslagintensiteit ontstaan / veel neerslag in korte tijd kan vallen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Door}} de snelle opwarming van het Rhônedal ([[bron 8]]) [[stijgt]] warme en vochtige lucht snel op, {{waardoor}} (onweers)buien met een [[hoge neerslagintensiteit]] (veel neerslag in korte tijd) ontstaan die zorgen voor hoge piekafvoeren.",
      examentip:
        "Let goed op het verschil tussen smeltwater en stijgingsregen: de vraag koppelt de piekafvoeren expliciet aan het opwarmen van het Franse Rhônedal → snel stijgende lucht → felle buien."
    },

    // ========================================================================
    // OPGAVE 5 — De Perito Moreno-gletsjer (Gebieden | D1 Zuid-Amerika | 8 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr18",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Perito Moreno-gletsjer",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Door de mondiale temperatuurstijging worden veel gletsjers in Patagonië (zie bron 9) kleiner.",
      vraagtekst:
        "Geef twee gevolgen van de mondiale temperatuurstijging waardoor veel gletsjers in Patagonië kleiner worden.",
      bronnen: [bron2026tv2("bron9")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["minder neerslag", "sneeuw", "regen", "in de vorm van regen", "minder sneeuw"],
        ["smelten", "smelt", "afsmelten", "ijs smelt", "gletsjers smelten"]
      ],
      formuleerhint:
        "Denk aan de massabalans van een gletsjer: wat verandert er door een hogere temperatuur aan de *aanvoer* (voeding) en wat verandert er aan de *afvoer* (verlies)?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Minder neerslag valt in de vorm van sneeuw / meer neerslag valt in de vorm van regen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "De gletsjers smelten (sneller) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Er valt [[minder neerslag in de vorm van sneeuw]] (meer in de vorm van regen).\n2. De [[gletsjers smelten]] sneller.",
      examentip:
        "Veel leerlingen noemen alleen het smelten en vergeten de aanvoerkant (minder sneeuwval / meer regen). Noem beide kanten van de gletsjerbalans!"
    },
    {
      id: "2026-tv2-vr19",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Perito Moreno-gletsjer",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context: "El Niño kan het weer voor de westkust van Patagonië verstoren.",
      vraagtekst:
        "Leg uit welke invloed El Niño kan hebben op het weer in het westen van Patagonië.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["warmer", "warme", "koude zeestroom", "zeestroom", "zeewater", "humboldt", "westkust"],
        ["meer neerslag", "neerslag", "temperatuur hoger", "hogere temperatuur", "warmer weer"]
      ],
      formuleerhint:
        "Begin bij het zeewater voor de westkust van Zuid-Amerika: wat verandert er tijdens El Niño aan de normaal koude zeestroom, en wat betekent dat voor de lucht/het weer aan de westkust van Patagonië?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: tijdens El Niño is de koude zeestroom voor de westkust van Patagonië warmer (dan in de normale situatie) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor in het westen van Patagonië meer neerslag kan vallen / de temperatuur hoger kan zijn (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Tijdens [[El Niño]] is de normaal [[koude zeestroom]] voor de westkust van Patagonië [[warmer]] dan normaal, {{waardoor}} in het westen van Patagonië [[meer neerslag]] kan vallen en/of de temperatuur hoger kan zijn.",
      examentip:
        "Koppel El Niño altijd eerst aan de verandering in de zeewatertemperatuur (oorzaak) en daarna aan het effect op het weer op het land (gevolg)."
    },
    {
      id: "2026-tv2-vr20",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Perito Moreno-gletsjer",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik de bronnen 10 en 11. De meren uit bron 10 zijn op dezelfde manier ontstaan als Laguna de Los Témpanos. Aan de zijkanten van deze meren liggen bepaalde typen afzettingen.",
      vraagtekst:
        "Geef aan\n• waardoor de meren zoals Laguna de Los Témpanos ontstaan zijn;\n• hoe de afzettingen aan de zijkanten van deze meren genoemd worden.",
      bronnen: [bron2026tv2("bron10"), bron2026tv2("bron11")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["glaciale erosie", "gletsjererosie", "uitslijping", "ijs", "gletsjer"],
        ["morenen", "morene", "zijmorene", "zijmorenen"]
      ],
      formuleerhint:
        "Kijk naar de vorm van de meren in een vergletsjerd gebied: gebruik de precieze fysisch-geografische termen voor uitschuring door ijs en voor het puin dat door ijs aan de randen wordt achtergelaten.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat de meren zijn ontstaan door glaciale erosie (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving: "morenen"
        }
      ],
      modelantwoord:
        "• De meren zijn ontstaan door [[glaciale erosie]] (uitslijping door gletsjers, [[bron 10 en 11]]).\n• De afzettingen aan de zijkanten heten [[morenen]].",
      examentip:
        "Gebruik 'glaciale erosie' in plaats van alleen 'erosie', zodat duidelijk is dat het door een gletsjer/ijskap is gevormd."
    },
    {
      id: "2026-tv2-vr21",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Perito Moreno-gletsjer",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik de bronnen 9 en 10. De Perito Moreno heeft perioden waarin de gletsjer groeit en weer kleiner wordt. Dit heeft gevolgen voor de waterstand van de Brazo Rico.",
      vraagtekst:
        "Leg uit welke invloed de uitbreiding van de Perito Moreno-gletsjer heeft op de waterstand van Brazo Rico.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2026tv2("bron9"), bron2026tv2("bron10")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["blokkeert", "afsluit", "damt af", "doorgang", "lago argentino", "tegenhoudt"],
        ["stijgt", "hoger", "omhoog", "waterpeil", "smeltwater"]
      ],
      formuleerhint:
        "Bekijk op bron 10 precies waar de tong van de Perito Moreno-gletsjer tegenaan groeit ten opzichte van Brazo Rico en Lago Argentino.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de uitbreiding van de Perito Moreno-gletsjer blokkeert de doorgang tussen Lago Argentino en Brazo Rico (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor het waterpeil in Brazo Rico (door smeltwater) stijgt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de uitbreiding van de Perito Moreno-gletsjer ([[bron 9 en 10]]) de doorgang tussen [[Lago Argentino]] en [[Brazo Rico]] [[blokkeert]], kan het smeltwater niet meer wegstromen, {{waardoor}} het waterpeil in Brazo Rico [[stijgt]].",
      examentip:
        "Zeg niet alleen 'het water stijgt door smeltwater': de kernoorzaak is dat de gletsjertong als een dam de doorgang tussen Lago Argentino en Brazo Rico blokkeert."
    },

    // ========================================================================
    // OPGAVE 6 — Ontwikkelingen in Argentinië (Gebieden | D1 Zuid-Amerika | 8 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr22",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontwikkelingen in Argentinië",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik bron 12. In bron 12 is de herkomst van de bevolking in Argentinië, Bolivia, Brazilië, en Peru weergegeven.",
      vraagtekst:
        "Noteer de letters a tot en met d uit bron 12 op je antwoordblad.\nSchrijf achter elke letter de naam van het juiste land.",
      bronnen: [bron2026tv2("bron12")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["brazilie", "brazilië"],
        ["argentinie", "argentinië"],
        ["bolivia"],
        ["peru"]
      ],
      formuleerhint:
        "Gebruik de koloniale en migratiegeschiedenis van Zuid-Amerika: waar is het aandeel Europese afkomst het hoogst, waar het aandeel Afrikaanse afkomst duidelijk zichtbaar, en waar is het aandeel inheemse bevolking het grootst?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "2 of 3 juiste antwoorden: a Brazilië, b Argentinië, c Bolivia, d Peru."
        },
        {
          punten: 1,
          beschrijving:
            "Alle 4 juiste antwoorden (4 juist = 2 pt; 3 of 2 juist = 1 pt; minder dan 2 juist = 0 pt)."
        }
      ],
      modelantwoord:
        "a [[Brazilië]]\nb [[Argentinië]]\nc [[Bolivia]]\nd [[Peru]]",
      examentip:
        "Noteer de letters a t/m d netjes onder elkaar. Herken Argentinië aan het grote aandeel Europese afkomst en Brazilië aan de duidelijk grotere Afrikaanse component."
    },
    {
      id: "2026-tv2-vr23",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontwikkelingen in Argentinië",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Argentinië had in 2023 een score van 0,865 op de Human Development Index (HDI). Onder andere door een groot aandeel werkenden in de informele sector scoort Argentinië relatief laag op de economische indicator van de HDI.",
      vraagtekst:
        "Geef aan\n• waarom een groot aandeel werkenden in de informele sector zorgt voor een lage score op de economische indicator van de HDI;\n• uit welke twee andere indicatoren de HDI nog meer bestaat.",
      bronnen: [],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["niet meegenomen", "niet meegeteld", "niet geregistreerd", "bnp", "informele sector", "zwart"],
        ["gezondheid", "levensverwachting"],
        ["onderwijs", "analfabetisme", "opleidingsniveau", "jaren genoten onderwijs", "scholing"]
      ],
      formuleerhint:
        "Denk bij het eerste bolletje aan wat er wel en niet in officiële economische statistieken (bnp/bbp per hoofd) wordt geregistreerd. Bij het tweede bolletje moet je beide andere pijlers van de HDI exact noemen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat geld dat wordt verdiend in de informele sector niet wordt meegenomen bij het bnp per hoofd / de economische indicator van de HDI (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "gezondheid / levensverwachting én onderwijs / analfabetisme / opleidingsniveau / aantal jaren genoten onderwijs. (Opmerking CvTE: de tweede deelscore alleen toekennen indien beide indicatoren juist zijn.)"
        }
      ],
      modelantwoord:
        "• Geld dat wordt verdiend in de [[informele sector]] wordt [[niet meegenomen in het bnp per hoofd]] (de officiële economische indicator van de HDI).\n• De twee andere indicatoren zijn [[gezondheid / levensverwachting]] en [[onderwijs / opleidingsniveau]] (aantal jaren genoten onderwijs / analfabetisme).",
      examentip:
        "Het tweede scorepunt krijg je alleen als zowel gezondheid/levensverwachting áls onderwijs juist zijn — controleer altijd of je beide noemt."
    },
    {
      id: "2026-tv2-vr24",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontwikkelingen in Argentinië",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 13. Rond 1970 veranderde het politieke beleid in Argentinië, waardoor de werkgelegenheid in de secundaire sector ook veranderde.",
      vraagtekst:
        "Geef aan\n• waarom het beleid tot 1970 leidde tot veel werkgelegenheid in de secundaire sector;\n• waarom het beleid dat daarop volgde, leidde tot een afname van de werkgelegenheid in de secundaire sector.",
      bronnen: [bron2026tv2("bron13")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["importsubstitutie", "beschermd", "gestimuleerd", "eigen industrie", "protectionisme"],
        ["neoliberale", "neoliberaal", "opengesteld", "vrije markt", "concurrentie", "import", "buitenlandse"]
      ],
      formuleerhint:
        "Benut de twee bekende economisch-politieke begrippen uit Zuid-Amerika (voor vs. na 1970) en geef bij beide kort het effect op de eigen industrie aan.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat met het beleid van importsubstitutie de Argentijnse industrie beschermd / gestimuleerd werd (waardoor er veel werkgelegenheid in de secundaire sector was) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat door het neoliberale beleid (dat daarop volgde) de Argentijnse markt werd opengesteld voor (industrie)producten uit andere landen (en de werkgelegenheid in de secundaire sector afnam) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Tot 1970: door het beleid van [[importsubstitutie]] werd de Argentijnse industrie [[beschermd en gestimuleerd]], {{waardoor}} er veel werkgelegenheid in de secundaire sector was.\n• Na 1970: door het [[neoliberale beleid]] werd de Argentijnse markt [[opengesteld]] voor (industrie)producten uit het buitenland, {{waardoor}} de werkgelegenheid in de secundaire sector afnam.",
      examentip:
        "Noem het begrip én wat het doet: 'importsubstitutie → eigen industrie beschermen' en 'neoliberaal beleid → markt openstellen voor buitenlandse producten'."
    },
    {
      id: "2026-tv2-vr25",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontwikkelingen in Argentinië",
      vraagnummer: 25,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 14. Om tot verdere economische ontwikkeling te komen, kan een land exportvalorisatie toepassen.",
      vraagtekst:
        "Beredeneer met bron 14 waarom exportvalorisatie in Argentinië maar beperkt kan bijdragen aan economische ontwikkeling.",
      bronnen: [bron2026tv2("bron14")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["voedings", "levensmiddelen", "landbouw", "agrarisch", "exportpakket", "grondstoffen"],
        ["weinig waarde", "waarde toevoegen", "beperkt", "bewerking", "toegevoegde waarde"]
      ],
      formuleerhint:
        "Kijk naar de grootste categorie in het exportpakket van Argentinië (bron 14) en bedenk hoeveel extra waarde je door bewerking nog kunt toevoegen aan dat type producten.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: het exportpakket bestaat voor een groot deel uit (grondstoffen voor) voedings- en/of levensmiddelen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: zodat relatief weinig waarde aan deze producten toe te voegen is / de mogelijkheid tot waarde toevoegen door bewerking van de grondstoffen beperkt is (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Volgens [[bron 14]] bestaat het Argentijnse exportpakket voor een groot deel uit (grondstoffen voor) [[voedings- en/of levensmiddelen]], {{zodat}} er door bewerking maar [[relatief weinig waarde toe te voegen]] is.",
      examentip:
        "Exportvalorisatie betekent 'waarde toevoegen aan exportproducten vóór export'. Koppel het soort product uit bron 14 direct aan die beperkte toegevoegde waarde."
    },

    // ========================================================================
    // OPGAVE 7 — Samenwerkingsverbanden tussen gemeenten (Leefomgeving | E1 | 9 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr26",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Samenwerkingsverbanden tussen gemeenten",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 15. Binnen de Randstad worden twee informele stedelijke deelgebieden onderscheiden.",
      vraagtekst:
        "Geef\n• de naam van deze stedelijke deelgebieden van de Randstad;\n• met bron 15 een reden waarom deze onderverdeling in twijfel getrokken kan worden.",
      bronnen: [bron2026tv2("bron15")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["noordvleugel", "zuidvleugel"],
        ["provincie", "nabijgelegen", "meer dan twee", "clusters", "samenwerkende gemeenten"]
      ],
      formuleerhint:
        "Benoem de twee bekende 'vleugels' van de Randstad. Kijk daarna op bron 15 hoe de samenwerkingsverbanden binnen de Randstad feitelijk geclusterd liggen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat de Randstad (informeel) wordt onderverdeeld in de Noordvleugel en de Zuidvleugel."
        },
        {
          punten: 1,
          beschrijving:
            "Voorbeelden van een juiste reden zijn: gemeenten werken vooral samen met nabijgelegen gemeenten binnen de provincie; óf binnen de Randstad zijn meer dan twee clusters van samenwerkende gemeenten zichtbaar (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• De twee deelgebieden zijn de [[Noordvleugel]] en de [[Zuidvleugel]].\n• Reden ([[bron 15]]): binnen de Randstad zijn [[meer dan twee clusters]] van samenwerkende gemeenten zichtbaar (gemeenten werken vooral samen met nabijgelegen gemeenten binnen de eigen provincie).",
      examentip:
        "Zorg dat je bij het eerste punt beide vleugels noemt en bij het tweede punt echt een concrete waarneming uit bron 15 gebruikt."
    },
    {
      id: "2026-tv2-vr27",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Samenwerkingsverbanden tussen gemeenten",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef ... aan",
      context:
        "Gebruik bron 15 en het kaartenkatern. Op de kaart in bron 15 is een ruimtelijk patroon van samenwerkingsverbanden tussen gemeenten te herkennen. Dit patroon is in Noord-Brabant anders dan in Drenthe.",
      vraagtekst:
        "Geef met bron 15 aan\n• op welk schaalniveau gemeenten vooral samenwerken;\n• waardoor dit ruimtelijke patroon in Noord-Brabant anders is dan in Drenthe.",
      bronnen: [
        bron2026tv2("bron15"),
        kaartenkatern2026tv2("kaarten van Nederland (provincies, gemeenten en bevolkingsaantal/inwoners).")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["provincie", "provinciaal", "binnen dezelfde provincie", "dicht bij elkaar"],
        ["noord-brabant", "drenthe", "meer inwoners", "meer gemeenten", "groter"]
      ],
      formuleerhint:
        "Kijk op bron 15 of de samenwerkingsverbanden de provinciegrenzen overschrijden of niet. Zet vervolgens Noord-Brabant en Drenthe direct naast elkaar op aantal gemeenten of inwoners.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat gemeenten die binnen dezelfde provincie (dicht bij elkaar) liggen veel met elkaar samenwerken (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Een voorbeeld van een juist antwoord is: Noord-Brabant heeft meer inwoners / gemeenten dan Drenthe (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Schaalniveau ([[bron 15]]): gemeenten werken vooral samen met gemeenten binnen [[dezelfde provincie]] (die dicht bij elkaar liggen).\n• Verschil: [[Noord-Brabant]] heeft [[meer inwoners en/of gemeenten dan]] [[Drenthe]].",
      examentip:
        "Let bij het tweede bolletje op een expliciete vergelijking ('meer ... dan ...') waarin beide provincies worden genoemd."
    },
    {
      id: "2026-tv2-vr28",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Samenwerkingsverbanden tussen gemeenten",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Vraagstukken rondom de energietransitie worden doorgaans door samenwerkingsverbanden aangepakt.",
      vraagtekst:
        "Beredeneer waarom juist vraagstukken rondom de energietransitie vaak door samenwerkingsverbanden worden aangepakt.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["gemeentegrensoverschrijdend", "grensoverschrijdend", "zeer kostbaar", "duur", "grootschalig", "grote schaal"],
        ["financiele", "financiële", "te weinig", "alleen", "samen", "niet alleen"]
      ],
      formuleerhint:
        "Koppel de kenmerken van een grootschalig ruimtelijk vraagstuk (schaal en kosten) aan de beperkingen van één afzonderlijke gemeente.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Vraagstukken rondom de energietransitie zijn gemeentegrensoverschrijdend / zeer kostbaar (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat veel gemeenten te weinig financiële mogelijkheden hebben om grootschalige vraagstukken (rondom de energietransitie) alleen aan te pakken (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Vraagstukken rondom de energietransitie zijn [[gemeentegrensoverschrijdend]] en [[zeer kostbaar]], {{zodat}} veel gemeenten te weinig [[financiële mogelijkheden]] hebben om die grootschalige opgave alleen aan te pakken.",
      examentip:
        "Maak het verband tussen de aard van het vraagstuk (schaal/kosten) en de reden om samen te werken (onvoldoende geld/draagkracht per losse gemeente) expliciet."
    },
    {
      id: "2026-tv2-vr29",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Samenwerkingsverbanden tussen gemeenten",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "In landelijke gebieden bestaat weerstand tegen de maatregelen die nodig zijn voor de energietransitie.",
      vraagtekst:
        "Beschrijf in drie stappen dat bij de energietransitie ruimtelijke afwenteling plaatsvindt van stedelijke gebieden op landelijke gebieden.\nBegin je beschrijving met het verschil in energievraag in stedelijke gebieden en landelijke gebieden.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: true,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["energievraag", "vraag naar energie", "stedelijke", "landelijke", "groter"],
        ["minder ruimte", "zonnepanelenparken", "windmolens", "wind turbines", "infrastructuur", "landelijke gebieden"],
        ["landschapsvervuiling", "overlast", "horizonvervuiling", "afwenteling", "duurzame energie"]
      ],
      formuleerhint:
        "Zet precies drie genummerde stappen onder elkaar: (1) waar is de energievraag het grootst? (2) waar is juist wel/niet ruimte voor windmolens en zonneparken? (3) welk negatief effect ontstaat daardoor in landelijke gebieden?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De vraag naar energie in stedelijke gebieden is groter dan de vraag naar energie in landelijke gebieden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "In stedelijke gebieden is minder ruimte voor de infrastructuur die nodig is voor de energietransitie / de aanleg van zonnepanelenparken / windmolens vindt vooral in landelijke gebieden plaats (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat voor het opwekken van duurzame energie (waar vooral in stedelijke gebieden vraag naar is) in landelijke gebieden landschapsvervuiling / overlast ontstaat (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. De [[vraag naar energie]] is in [[stedelijke gebieden groter dan]] in landelijke gebieden.\n2. In stedelijke gebieden is {{maar}} [[minder ruimte]] voor de benodigde infrastructuur, {{zodat}} de aanleg van [[windmolens en zonnepanelenparken]] vooral in [[landelijke gebieden]] plaatsvindt.\n3. {{Daardoor}} ontstaat in landelijke gebieden [[landschapsvervuiling / overlast]] voor energie waar vooral in de steden vraag naar is (ruimtelijke afwenteling).",
      examentip:
        "Bij 'ruimtelijke afwenteling' moet de derde stap altijd duidelijk maken dat de *lusten* (energiegebruik) op de ene plek liggen en de *lasten* (overlast/landschapsvervuiling) op de andere plek terechtkomen."
    },

    // ========================================================================
    // OPGAVE 8 — Kustbeheer Nationaal Park Zuid-Kennemerland (Leefomgeving | E1 | 9 pt)
    // ========================================================================
    {
      id: "2026-tv2-vr30",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Kustbeheer Nationaal Park Zuid-Kennemerland",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik het kaartenkatern. Het Nationaal Park Zuid-Kennemerland (zie bron 16) maakt deel uit van de Hollandse duinenkust.",
      vraagtekst:
        "Beschrijf in drie stappen het ontstaan van de Hollandse duinenkust.\nBegin je beschrijving met de overheersende zeestroom voor de kust van Nederland.",
      bronnen: [
        bron2026tv2("bron16"),
        kaartenkatern2026tv2("kaart van Nederland / Noordzee met zeestromen en kustvormen.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["zuid-noord", "kustparallelle", "zeestroom", "zand aanvoert", "aanvoert"],
        ["golfwerking", "getijdenstroom", "getij", "strand", "op het strand"],
        ["wind", "opblaast", "waait", "duinen", "verstuiving"]
      ],
      formuleerhint:
        "Werk de aanvoer van zand stap voor stap af van zee naar land: (1) richting en rol van de zeestroom, (2) hoe komt het zand op het strand?, (3) welke kracht bouwt daarna de duinen op?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De zuid-noord gerichte / kustparallelle zeestroom voert zand aan (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Dat door golfwerking / de getijdenstroom op het strand terechtkomt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waarna wind dit zand tot duinen opblaast (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. De [[zuid-noord gerichte / kustparallelle zeestroom]] voert [[zand]] aan.\n2. {{Dat}} komt door [[golfwerking / de getijdenstroom]] op het strand terecht.\n3. {{Waarna}} de [[wind]] het droge zand tot [[duinen]] opblaast.",
      examentip:
        "Vergeet in stap 1 de richting niet ('zuid-noord' / 'kustparallel') en sla stap 2 (golfwerking/getijdenstroom brengt het zand eerst het strand op) niet over."
    },
    {
      id: "2026-tv2-vr31",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Kustbeheer Nationaal Park Zuid-Kennemerland",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Hoe wordt ... genoemd",
      context:
        "Gebruik het kaartenkatern. Het mondingsgebied van de Eems, in het uiterste noordoosten van Nederland, is net zoals de Hollandse duinenkust een zachte kust.",
      vraagtekst: "Hoe wordt een mondingsgebied zoals dat van de Eems genoemd?",
      bronnen: [kaartenkatern2026tv2("kaart van Noord-Nederland / Eems-Dollard.")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [["estuarium"]],
      formuleerhint:
        "Kijk naar de trechtervormige monding van de Eems op de kaart in het kaartenkatern en geef het ene exacte aardrijkskundige begrip.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "estuarium"
        }
      ],
      modelantwoord: "Een [[estuarium]].",
      examentip:
        "Haal 'estuarium' (trechtervormige riviermonding met getijden) en 'delta' (vertakte monding met zandafzetting) niet door elkaar."
    },
    {
      id: "2026-tv2-vr32",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Kustbeheer Nationaal Park Zuid-Kennemerland",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 1,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 16 en 17. Bij het dynamisch kustbeheer van de duinenkust worden slufters en windsleuven aangelegd.",
      vraagtekst: "Geef het verschil tussen een slufter en een windsleuf.",
      bronnen: [bron2026tv2("bron16"), bron2026tv2("bron17")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["slufter", "zeewater", "in en uit", "gat"],
        ["windsleuf", "wind", "vrij spel"]
      ],
      formuleerhint:
        "Zet beide begrippen direct tegenover elkaar in één zin (met 'terwijl'): wat stroomt er bij een slufter door de duinenrij, en wat krijgt er bij een windsleuf juist vrij spel?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Uit het antwoord moet blijken dat bij een slufter zeewater in en uit het gat in de duinenrij stroomt en dat een windsleuf (alleen) bedoeld is om de wind vrij spel te geven (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Bij een [[slufter]] stroomt [[zeewater]] in en uit het gat in de duinenrij, {{terwijl}} een [[windsleuf]] alleen bedoeld is om de [[wind]] vrij spel te geven.",
      examentip:
        "Een halve definitie (alleen uitleggen wat een slufter is) levert bij een verschilvraag geen punt op — noem altijd expliciet allebei."
    },
    {
      id: "2026-tv2-vr33",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Kustbeheer Nationaal Park Zuid-Kennemerland",
      vraagnummer: 33,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context:
        "Gebruik de bronnen 16 en 17. Het graven van windsleuven in Nationaal Park Zuid-Kennemerland had twee doelen.",
      vraagtekst: "Toon met bron 17 aan dat beide doelen bereikt zijn.",
      bronnen: [bron2026tv2("bron16"), bron2026tv2("bron17")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["meer zand", "zand", "duingebied", "waterveiligheid", "kustbescherming", "veiligheid"],
        ["natuurlijke processen", "stuifzandmilieu", "ecologische", "natuur", "biodiversiteit", "vrij spel"]
      ],
      formuleerhint:
        "Lees uit bron 17 apart bewijs af voor de twee klassieke doelen van dynamisch kustbeheer: het veiligheidsdoel (zand/duinen) en het natuurdoel (processen/milieu).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Door de windsleuven is meer zand in het duingebied terechtgekomen (en dus is de waterveiligheid vergroot) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Door de windsleuven hebben natuurlijke processen in het duingebied meer vrij spel / is het stuifzandmilieu versterkt (en dus zijn de ecologische waarden van het duingebied versterkt) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Veiligheidsdoel: uit [[bron 17]] blijkt dat door de windsleuven [[meer zand]] in het duingebied terechtgekomen is (waardoor de [[waterveiligheid]] vergroot is).\n• Natuurdoel: de [[natuurlijke processen]] hebben meer vrij spel en het [[stuifzandmilieu]] / de [[ecologische waarden]] zijn versterkt.",
      examentip:
        "Koppel bij dynamisch kustbeheer altijd concreet bewijs uit de kaart/bron aan beide hoofddoelen: waterveiligheid (meer zand) én natuur/ecologie (stuifzandmilieu)."
    },
    {
      id: "2026-tv2-vr34",
      isVoorbeeld: false,
      jaar: 2026,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Kustbeheer Nationaal Park Zuid-Kennemerland",
      vraagnummer: 34,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg ... uit",
      context:
        "Door klimaatverandering blijven zandsuppleties ook in de toekomst nodig om dynamisch kustbeheer mogelijk te maken.",
      vraagtekst:
        "Leg dit uit.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        ["zeespiegel", "stijgt", "zeespiegelstijging", "stormen", "sterkere stormen", "vaker storm"],
        ["erosie", "duinenkust", "afslag", "kusterosie", "zandsuppleties", "compenseren", "gecompenseerd"]
      ],
      formuleerhint:
        "Noem eerst één concreet gevolg van klimaatverandering op zee (bijv. zeespiegel of stormen) en leg daarna de link naar wat er met de duinenkust gebeurt waardoor suppleties nodig blijven.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: in de toekomst stijgt de zeespiegel / worden stormen sterker (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor de erosie van de duinenkust toeneemt (dat met zandsuppleties gecompenseerd kan worden) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} in de toekomst door klimaatverandering de [[zeespiegel stijgt]] en/of [[stormen sterker worden]], neemt de [[erosie van de duinenkust]] toe, {{waardoor}} [[zandsuppleties]] nodig blijven om dat zandverlies te compenseren.",
      examentip:
        "Vergeet de tussenstap 'toenemende erosie van de duinenkust' niet — zeg dus niet alleen 'de zeespiegel stijgt, dus we hebben zand nodig'."
    },

    // ========================================================================
    // CENTRAAL EXAMEN 2025 TIJDVAK 1 (VW-0131-a-25-1) — 32 vragen, 67 punten
    // ========================================================================

    // ========================================================================
    // OPGAVE 1 — BRICS en G7 (Domein: Wereld | B1 | 8 punten)
    // ========================================================================
    {
      id: "2025-tv1-vr01",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · BRICS en G7",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 1. De landen die het samenwerkingsverband G7 vormen zijn een homogenere groep dan de landen die het samenwerkingsverband BRICS vormen.",
      vraagtekst:
        "Geef een politiek kenmerk en een cultureel kenmerk van de G7-landen waaruit blijkt dat dit een homogenere groep landen is dan de groep landen die BRICS vormen.",
      bronnen: [bron2025tv1("bron1")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: true,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "democratisch",
          "democratie",
          "rechtsstaat",
          "rechtsstaten",
          "vrijheid van meningsuiting",
          "autoritaire",
          "dictatoriale"
        ],
        [
          "westerse cultuur",
          "westers",
          "christelijke",
          "christendom",
          "cultuurverschillen",
          "op japan na"
        ]
      ],
      formuleerhint:
        "Vergelijk de twee groepen expliciet op zowel de politieke inrichting (staatsvorm) als de culturele achtergrond (gebruik woorden zoals 'terwijl').",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Politiek kenmerk (bijv.): de G7-landen zijn allemaal democratische (rechts)staten / landen met vrijheid van meningsuiting (terwijl bij BRICS ook landen horen met autoritaire / dictatoriale regimes) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Cultureel kenmerk (bijv.): de G7-landen worden (in het algemeen / op Japan na) gekenmerkt door een Westerse cultuur / overwegend christelijke traditie (terwijl tussen de landen van BRICS grotere cultuurverschillen bestaan) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Politiek: de G7-landen zijn (volgens [[bron 1]]) allemaal [[democratische (rechts)staten]] met vrijheid van meningsuiting, {{terwijl}} bij BRICS ook landen horen met [[autoritaire / dictatoriale regimes]].\n• Cultureel: de G7-landen delen (op Japan na) een [[Westerse cultuur]] / overwegend christelijke traditie, {{terwijl}} er tussen de BRICS-landen grotere [[cultuurverschillen]] bestaan.",
      examentip:
        "Benoem bij een vergelijking beide kanten expliciet (dus niet alleen 'de G7 zijn democratisch', maar zet er 'terwijl bij BRICS...' naast)."
    },
    {
      id: "2025-tv1-vr02",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · BRICS en G7",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 1,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef ... aan",
      context:
        "Gebruik bron 1. De nieuwe BRICS-landen hebben vooral economische motieven om toe te treden tot BRICS. Saudi-Arabië en Iran hebben ook een motief vanuit een andere dimensie.",
      vraagtekst:
        "Geef vanuit een andere dimensie aan waarom deze landen toegetreden zijn tot BRICS.",
      bronnen: [bron2025tv1("bron1")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "politieke macht",
          "politieke invloed",
          "culturele invloed",
          "geopolitieke",
          "tegenwicht",
          "g7"
        ]
      ],
      formuleerhint:
        "De economische dimensie valt af; kies een andere dimensie uit bron 1 (bijv. politiek of cultureel) en koppel die aan de verhouding tot de G7.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Bijv.: Saudi-Arabië en Iran willen (met hun toetreding tot BRICS) hun politieke macht / culturele invloed uitbreiden (om tegenwicht te bieden aan de G7-landen) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Vanuit de [[politieke (of culturele) dimensie]]: Saudi-Arabië en Iran willen met hun toetreding tot BRICS ([[bron 1]]) hun [[politieke macht / culturele invloed uitbreiden]], {{om}} tegenwicht te bieden aan de [[G7-landen]].",
      examentip:
        "Let op 'vanuit een andere dimensie': schrijf de naam van de dimensie (politiek of cultureel) expliciet op en herhaal geen economisch argument."
    },
    {
      id: "2025-tv1-vr03",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · BRICS en G7",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context: "Gebruik bron 2.",
      vraagtekst:
        "Geef aan\n• welk land in bron 2 met de letter X wordt weergegeven;\n• waardoor de demografische opbouw van dat land de komende decennia kan bijdragen aan een sterke stijging van het bbp tot 2050.",
      bronnen: [bron2025tv1("bron2", { autoOpen: true })],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["india"],
        [
          "werkende leeftijd",
          "beroepsbevolking",
          "lage demografische druk",
          "demografische druk",
          "groene druk",
          "vruchtbaarheidscijfer",
          "demografisch dividend"
        ]
      ],
      formuleerhint:
        "Kijk naar welk groot land in 2023 al boven het VK en Frankrijk staat maar nog onder Japan en Duitsland — en verbind daarna de verandering in de bevolkingspiramide aan de omvang van de beroepsbevolking.",
      scorepunten: [
        {
          punten: 1,
          beschrijving: "India"
        },
        {
          punten: 1,
          beschrijving:
            "Bijv.: India heeft (door het gedaalde vruchtbaarheidscijfer / de dalende groene druk) de komende decennia relatief veel mensen in de werkende leeftijdsklassen / een lage demografische druk (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Land X in [[bron 2]] is [[India]].\n• {{Doordat}} het vruchtbaarheidscijfer en de [[groene druk]] zijn gedaald, heeft India de komende decennia relatief veel mensen in de [[werkende leeftijdsklassen]] (een [[lage demografische druk]]), {{waardoor}} het bbp sterk kan stijgen.",
      examentip:
        "Zeg niet alleen 'India heeft een grote bevolking', maar koppel het specifiek aan de leeftijdsopbouw (relatief grote werkende bevolking / lage demografische druk)."
    },
    {
      id: "2025-tv1-vr04",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 1 · BRICS en G7",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 3,
      vraagtype: "Toon aan",
      examenwerkwoord: "Geef",
      context:
        "Stelling: China is over 30 jaar de grootste geopolitieke speler op het wereldtoneel.",
      vraagtekst:
        "Geef\n• een economisch argument vóór deze stelling;\n• een politiek argument vóór deze stelling;\n• een demografisch argument tegen deze stelling.",
      bronnen: [],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        [
          "hoogste bbp",
          "grootste economie",
          "geinvesteerd",
          "geïnvesteerd",
          "grondstoffen",
          "zijderoute"
        ],
        [
          "politieke invloed",
          "militaire invloed",
          "snel besluiten",
          "daadkrachtig",
          "slagvaardig",
          "autoritair",
          "dictatoriaal"
        ],
        [
          "bevolkingsomvang",
          "bevolking daalt",
          "krimpt",
          "dalen",
          "vergrijzing",
          "vergrijzen",
          "grijze druk"
        ]
      ],
      formuleerhint:
        "Werk de drie bolletjes apart uit en controleer per argument streng of het past bij de gevraagde dimensie (economisch, politiek, demografisch) én de juiste richting (vóór/vóór/tegen).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Economisch vóór (bijv.): China zal dan het hoogste bbp ter wereld hebben / China heeft de laatste decennia veel geïnvesteerd (in grondstoffen) in andere landen (en dat zal zich in de toekomst uitbetalen) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Politiek vóór (bijv.): China heeft zijn politieke / militaire invloed de laatste jaren sterk uitgebreid / Het politieke systeem in China is in de mogelijkheid om snel / daadkrachtig / slagvaardig besluiten te nemen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Demografisch tegen: de bevolkingsomvang van China zal de komende decennia (sterk) gaan dalen / China zal (sterk) vergrijzen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Economisch vóór: China zal naar verwachting het [[hoogste bbp ter wereld]] hebben (en heeft veel [[geïnvesteerd in grondstoffen]] en projecten in andere landen).\n• Politiek vóór: China heeft zijn [[politieke en militaire invloed]] sterk uitgebreid (en zijn politieke systeem kan snel en [[daadkrachtig besluiten]] nemen).\n• Demografisch tegen: de [[bevolkingsomvang]] van China zal (sterk) [[dalen]] en de bevolking zal sterk [[vergrijzen]].",
      examentip:
        "Controleer de drie dimensies zorgvuldig: een opmerking over 'eenkindpolitiek' zonder het effect (bevolkingskrimp / vergrijzing) is als demografisch argument nog onvolledig."
    },

    // ========================================================================
    // OPGAVE 2 — Ontwikkelingen in de ruimtevaart (Domein: Wereld | B1 | 9 punten)
    // ========================================================================
    {
      id: "2025-tv1-vr05",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Ontwikkelingen in de ruimtevaart",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 3,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context: "Gebruik bron 3.",
      vraagtekst:
        "Toon met bron 3 aan dat in het ruimtetijdperk\n• de mondiale geopolitieke situatie in de periode 1960 - 1990 te herkennen is;\n• een overgang plaatsvindt naar een multipolaire wereld;\n• de rol van staten veranderd is.",
      bronnen: [bron2025tv1("bron3")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "verenigde staten",
          "sovjet-unie",
          "streden",
          "strijd",
          "hegemoniale",
          "geopolitieke macht",
          "machtsstrijd"
        ],
        [
          "afgenomen",
          "meerdere landen",
          "aanzienlijk aandeel",
          "china",
          "india",
          "europa",
          "dominante positie"
        ],
        [
          "commerciële",
          "commerciele",
          "bedrijven",
          "overheden",
          "rol van staten",
          "afgenomen"
        ]
      ],
      formuleerhint:
        "Kijk naar de drie verschuivingen in de gestapelde staafgrafiek van bron 3: wie domineerde 1960–1990 (niet alleen een naam van een conflict!), welke landen kwamen daarna op, en wat gebeurt er onder de horizontale as?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De Verenigde Staten en de Sovjet-Unie streden in de periode 1960 - 1990 om de (hegemoniale / geopolitieke) macht in de wereld (of een antwoord van gelijke strekking). Opmerking CvTE: aan een antwoord dat bij de eerste deelscore alléén verwijst naar de Koude Oorlog geen scorepunt toekennen."
        },
        {
          punten: 1,
          beschrijving:
            "De dominante positie van de Verenigde Staten en de Sovjet-Unie in het aantal raketlanceringen is afgenomen / er zijn nu meerdere landen met een aanzienlijk aandeel in het aantal raketlanceringen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "De rol van staten / overheden is afgenomen, doordat raketten steeds vaker worden gelanceerd door commerciële bedrijven (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• 1960–1990: in [[bron 3]] voeren vooral de [[Verenigde Staten en de Sovjet-Unie]] raketlanceringen uit, wat laat zien dat zij streden om de [[hegemoniale / geopolitieke macht]] in de wereld.\n• Multipolaire wereld: de dominante positie van de VS en de Sovjet-Unie is [[afgenomen]], en er zijn nu [[meerdere landen]] (o.a. China, Europa, India) met een aanzienlijk aandeel.\n• Rol van staten: de rol van overheden is afgenomen, {{doordat}} raketten steeds vaker door [[commerciële bedrijven]] worden gelanceerd (onder de as in bron 3).",
      examentip:
        "Let op de strenge CvTE-opmerking bij het eerste bolletje: schrijf niet alléén 'Koude Oorlog', maar benoem expliciet dat de VS en de Sovjet-Unie streden om de (hegemoniale) macht in de wereld."
    },
    {
      id: "2025-tv1-vr06",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Ontwikkelingen in de ruimtevaart",
      vraagnummer: 6,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 3. Satellieten dragen bij aan tijdruimtecompressie.",
      vraagtekst:
        "Geef hiervan twee verschillende voorbeelden, elk op een ander schaalniveau.",
      bronnen: [bron2025tv1("bron3")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "communicatie",
          "telecommunicatie",
          "internet",
          "mondiaal",
          "wereldwijd",
          "overal ter wereld"
        ],
        [
          "transport",
          "vervoer",
          "navigatie",
          "gps",
          "binnenlands",
          "regionaal",
          "lokaal",
          "nationaal"
        ]
      ],
      formuleerhint:
        "Noem twee verschillende dimensies van tijdruimtecompressie (bijv. communicatie én vervoer/navigatie) en koppel elk voorbeeld aan een duidelijk ander geografisch schaalniveau.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Een voorbeeld vanuit verbeterde / snellere communicatie gekoppeld aan een schaalniveau (bijv. door satellietcommunicatie is overal ter wereld / ook ver op zee communicatie mogelijk) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Een voorbeeld vanuit verbeterd / sneller transport gekoppeld aan een ander schaalniveau (bijv. door satellietdata kan met navigatiesystemen sneller / makkelijk binnenlands vervoer / transport plaatsvinden) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• [[Communicatie]] ([[mondiaal]] schaalniveau): door satellietcommunicatie ([[bron 3]]) is overal ter wereld — ook ver op zee — direct contact mogelijk.\n• [[Transport]] ([[nationaal / lokaal]] schaalniveau): door satellietdata kunnen navigatiesystemen binnenlands vervoer sneller en makkelijker laten verlopen.",
      examentip:
        "Noem zowel de twee verschillende toepassingen (communicatie + transport) als de twee duidelijk verschillende schaalniveaus (bijv. mondiaal en nationaal/lokaal)."
    },
    {
      id: "2025-tv1-vr07",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Ontwikkelingen in de ruimtevaart",
      vraagnummer: 7,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 4 en het kaartenkatern. Europa heeft een gemeenschappelijk ruimtevaartprogramma. In Azië ligt zo’n gemeenschappelijk ruimtevaartprogramma minder voor de hand.",
      vraagtekst:
        "Geef twee redenen waarom een gemeenschappelijk ruimtevaartprogramma in Azië minder voor de hand ligt.",
      bronnen: [
        bron2025tv1("bron4"),
        kaartenkatern2025tv1("overzichtskaart van Azië.")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "voldoende financiele",
          "voldoende financiële",
          "budget",
          "zelf betalen",
          "china",
          "india",
          "japan"
        ],
        [
          "concurrenten",
          "rivaliteit",
          "conflicten",
          "asean",
          "economische integratie",
          "andere prioriteiten",
          "perifere"
        ]
      ],
      formuleerhint:
        "Kijk in bron 4 naar de budgetten van de grote Aziatische ruimtevaartlanden en denk ook aan de onderlinge politieke verhoudingen en het type samenwerking in Azië.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Juiste reden 1 (voorbeelden: India / China / Japan hebben zelf voldoende financiële mogelijkheden om een ruimtevaartprogramma uit te voeren; India en China / Japan en China zijn concurrenten van elkaar; kleinere / (semi-)perifere landen in Azië hebben andere prioriteiten; de samenwerking in Azië / ASEAN is vooral gericht op economische integratie) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Juiste reden 2 (een tweede, wezenlijk andere reden uit de bovenstaande voorbeelden, of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Grote landen zoals [[China, Japan en India]] hebben (volgens [[bron 4]]) zelf [[voldoende financiële mogelijkheden]] voor een eigen ruimtevaartprogramma.\n2. Daarnaast zijn landen als China, India en Japan geopolitieke [[concurrenten]] van elkaar (en is de samenwerking in Azië, zoals ASEAN, vooral gericht op economische integratie).",
      examentip:
        "Zorg dat je twee echt verschillende redenen geeft (bijv. één financieel uit bron 4 en één over concurrentie / aard van samenwerking)."
    },
    {
      id: "2025-tv1-vr08",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 2 · Ontwikkelingen in de ruimtevaart",
      vraagnummer: 8,
      domein: "Wereld",
      subdomein: "B1 · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "De laatste twintig jaar nemen ruimteactiviteiten toe. Zo bieden bedrijven als Virgin Galactic en Blue Origin vluchten voor toeristen naar de ruimte aan. Daarnaast is ook ruimtepuin een toenemend probleem.",
      vraagtekst:
        "Beredeneer waarom het reguleren van bijvoorbeeld ruimtetoerisme of het opruimen van ruimtepuin lastig is.",
      bronnen: [],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: false
      },
      kernbegrippen: [
        [
          "geen staatkundige grenzen",
          "geen grenzen",
          "geen territorium",
          "van iedereen",
          "geen eigenaar"
        ],
        [
          "geen wetgeving",
          "geen regels",
          "vrij hun gang",
          "handhaven",
          "verantwoordelijk"
        ]
      ],
      formuleerhint:
        "Gebruik dezelfde geografische redenering als bij internationale wateren: wat ontbreekt er in de ruimte, en wat betekent dat direct voor regels en toezicht?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In de ruimte bestaan geen staatkundige grenzen (tussen landen) / hebben landen geen territorium / de ruimte is van iedereen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat er geen wetgeving in de ruimte is / landen (en bedrijven) vrij hun gang kunnen gaan (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "In de ruimte bestaan [[geen staatkundige grenzen]] en hebben landen geen territorium (de ruimte is van iedereen), {{zodat}} er [[geen (nationale) wetgeving]] geldt en landen en bedrijven vrij hun gang kunnen gaan.",
      examentip:
        "Maak beide schakels expliciet: eerst het ontbreken van grenzen/territorium, pas daarna het gevolg (geen wetgeving / iedereen gaat vrij zijn gang)."
    },

    // ========================================================================
    // OPGAVE 3 — De uitbarsting van La Soufrière (Domein: Aarde | C1 | 9 punten)
    // ========================================================================
    {
      id: "2025-tv1-vr09",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De uitbarsting van La Soufrière",
      vraagnummer: 9,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 5 tot en met 8. In bron 6 staan de fasen in het ontstaan van de uitbarsting van La Soufrière in willekeurige volgorde beschreven.",
      vraagtekst:
        "Noteer de letters a tot met e uit bron 6 in de juiste volgorde op je antwoordblad.",
      bronnen: [
        bron2025tv1("bron5"),
        bron2025tv1("bron6", { autoOpen: true }),
        bron2025tv1("bron7"),
        bron2025tv1("bron8")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [["a - b - e - c - d", "a-b-e-c-d", "abecd", "a, b, e, c, d"]],
      formuleerhint:
        "Begin op de oceaanbodem nog vóór de subductie, ga daarna de mantel in, en eindig bij de vorming van gasrijk, taai magma.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Gedeeltelijke score (1 pt): als door het weglaten van één foutief geplaatste letter een verder foutloze reeks uit a - b - e - c - d ontstaat. (Opmerking CvTE: als door het weglaten van een foutief geplaatste letter een verder foutloze reeks ontstaat, 1 scorepunt toekennen.)"
        },
        {
          punten: 1,
          beschrijving:
            "Volledige score (totaal 2 pt): de volledige reeks staat exact in de volgorde a - b - e - c - d."
        }
      ],
      modelantwoord:
        "Juiste volgorde ([[bron 6]]): [[a - b - e - c - d]]\n• a: oceanische korst neemt water op\n• b: lithosfeer wordt door slab pull de mantel ingetrokken\n• e: water komt vrij uit de onderduikende plaat\n• c: smelttemperatuur van gesteenten in de asthenosfeer gaat omlaag\n• d: er ontstaat taai magma dat veel gas bevat",
      examentip:
        "Noteer alle vijf letters (a t/m e) precies één keer en controleer de logische overgang tussen elke stap (water opnemen → onderduiken → water vrijkomen → smelttemperatuur omlaag → taai magma)."
    },
    {
      id: "2025-tv1-vr10",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De uitbarsting van La Soufrière",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 5. Bij de uitbarsting van La Soufrière ontstonden hoge aswolken en pyroklastische stromen. Dankzij beleid dat gericht is op het voorkomen van schade als gevolg van natuurrampen vielen er geen slachtoffers.",
      vraagtekst:
        "Geef\n• een omschrijving van een pyroklastische stroom;\n• het begrip dat wordt gebruikt voor beleid waarmee schade als gevolg van natuurrampen voorkomen kan worden.",
      bronnen: [bron2025tv1("bron5")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "heet",
          "hete",
          "mengsel",
          "wolk",
          "vulkanisch materiaal",
          "vulkaanhelling",
          "hoge snelheid"
        ],
        ["hazard management"]
      ],
      formuleerhint:
        "Geef bij het eerste bolletje zowel de samenstelling/temperatuur als de beweging over de helling. Geef bij het tweede bolletje de exacte Engelse vakterm uit de aardrijkskunde.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Een pyroklastische stroom is een (heet) mengsel / (hete) wolk van vulkanisch materiaal die bij een vulkaanuitbarsting (op hoge snelheid) van een vulkaanhelling stroomt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving: "hazard management"
        }
      ],
      modelantwoord:
        "• Een [[pyroklastische stroom]] is een (heet) mengsel / (hete) wolk van [[vulkanisch materiaal]] die bij een vulkaanuitbarsting (op hoge snelheid) langs een [[vulkaanhelling]] omlaag stroomt.\n• Het bijbehorende begrip is [[hazard management]].",
      examentip:
        "Verwar een pyroklastische stroom (gloeiend hete gas- en aswolk langs de helling) niet met een lahar (modderstroom) of lavastroom. Noteer de exacte vakterm 'hazard management'."
    },
    {
      id: "2025-tv1-vr11",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De uitbarsting van La Soufrière",
      vraagnummer: 11,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 5 en het kaartenkatern. Na de uitbarsting van La Soufrière kwam veel vulkanisch as terecht in Barbados. Dat zou je gezien de overheersende winden in deze regio eigenlijk niet verwachten.",
      vraagtekst:
        "Beschrijf in twee stappen waardoor de vulkanische as toch in Barbados terecht kwam.",
      bronnen: [
        bron2025tv1("bron5"),
        kaartenkatern2025tv1("windsystemen / passaten in het Caribisch gebied.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "hoger",
          "noordoostpassaat",
          "passaat",
          "overheersende wind",
          "stratosfeer"
        ],
        [
          "straalstroom",
          "oosten",
          "oostelijke richting",
          "niet in westelijke",
          "barbados"
        ]
      ],
      formuleerhint:
        "Lees in bron 5 op welke hoogte de as terechtkwam en zet die luchtlagen tegenover elkaar (welke wind waait aan het aardoppervlak en welke op grote hoogte?).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De vulkanische as kwam (door de enorme kracht van de uitbarsting) hoger dan de luchtlaag waarin de noordoostpassaat / overheersende wind waait (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waardoor de vulkanische as (met de straalstroom mee) naar het oosten werd geblazen / niet (met de noordoostpassaat mee) in westelijke richting werd geblazen (en dus in Barbados terecht kwam) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Door de enorme kracht van de uitbarsting ([[bron 5]]) kwam de vulkanische as [[hoger dan de luchtlaag]] waarin de [[noordoostpassaat]] waait.\n2. {{Waardoor}} de as op grote hoogte met de [[straalstroom]] mee naar het [[oosten]] werd geblazen (en niet naar het westen), richting Barbados.",
      examentip:
        "Noem in stap 1 expliciet de noordoostpassaat (niet alleen 'de wind') en in stap 2 de straalstroom én de oostelijke transportrichting."
    },
    {
      id: "2025-tv1-vr12",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 3 · De uitbarsting van La Soufrière",
      vraagnummer: 12,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik de bronnen 7 en 8 en het kaartenkatern. Het niet-vulkanische Barbados ligt ten oosten van de vulkanische eilandenketen waarvan La Soufrière deel uitmaakt.",
      vraagtekst:
        "Beschrijf in drie stappen het ontstaan van het eiland Barbados. Begin je beschrijving met de plaattektonische situatie ter plekke.",
      bronnen: [
        bron2025tv1("bron7"),
        bron2025tv1("bron8"),
        kaartenkatern2025tv1("Caribisch gebied / platentektoniek.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "subductie",
          "zuid-amerikaanse plaat",
          "caribische plaat",
          "onderduik"
        ],
        ["sediment", "sedimenten", "afgeschraapt", "schraapt"],
        [
          "accumuleren",
          "ophopen",
          "opgestuwd",
          "plooien",
          "boven de zeespiegel",
          "eiland"
        ]
      ],
      formuleerhint:
        "Let op de hint in de vraag ('niet-vulkanisch'!). Beschrijf het mechanisme aan de rand van een trog: 1. welke platen doen wat, 2. wat gebeurt er met los materiaal op de onderduikende plaat, 3. hoe komt dat boven water?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Bij / ten oosten van Barbados vindt subductie plaats (van de Zuid-Amerikaanse plaat onder de Caribische plaat) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waarbij sedimenten van de onderduikende plaat (Zuid-Amerikaanse plaat) worden afgeschraapt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Die accumuleren / ophopen / plooien tot boven de zeespiegel (en een eiland hebben gevormd) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Volgens [[bron 7 en 8]] vindt bij / ten oosten van Barbados [[subductie]] plaats van de [[Zuid-Amerikaanse plaat]] onder de [[Caribische plaat]].\n2. {{Waarbij}} [[sedimenten]] van de onderduikende Zuid-Amerikaanse plaat worden [[afgeschraapt]].\n3. Deze sedimenten [[accumuleren / hopen zich op]] (en plooien) tot [[boven de zeespiegel]], {{waardoor}} het niet-vulkanische eiland Barbados is ontstaan.",
      examentip:
        "Omdat de vraag nadrukkelijk vermeldt dat Barbados niet-vulkanisch is, gaat het niet om opstijgend magma maar om afgeschraapte zeebodemsedimenten (accretiewig) die boven zee uitkomen."
    },

    // ========================================================================
    // OPGAVE 4 — Iceberg Alley (Domein: Aarde | C1 | 8 punten)
    // ========================================================================
    {
      id: "2025-tv1-vr13",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Iceberg Alley",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context:
        "Gebruik de bronnen 9 en 10 en het kaartenkatern. Op de kaart in bron 9 staan met de cijfers 1 tot en met 4 vier plaatsen aangegeven. De klimaatgrafieken van deze plaatsen staan in bron 10.",
      vraagtekst:
        "Noteer de letters a tot en met d onder elkaar op je antwoordblad. Schrijf achter elke letter het cijfer van de bijbehorende plaats.",
      bronnen: [
        bron2025tv1("bron9"),
        bron2025tv1("bron10"),
        kaartenkatern2025tv1("klimaat- en natuurkundige kaart van Noord-Amerika / Groenland.")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["a 4", "a: 4", "a-4", "a4"],
        ["b 2", "b: 2", "b-2", "b2"],
        ["c 3", "c: 3", "c-3", "c3"],
        ["d 1", "d: 1", "d-1", "d1"]
      ],
      formuleerhint:
        "Let bij het koppelen van de klimaatgrafieken uit bron 10 vooral op de combinatie van breedteligging (zomer-/wintertemperatuur), continentaliteit (temperatuuruitslag) en neerslaghoeveelheid.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "2 of 3 koppelingen juist uit: a 4, b 2, c 3, d 1 (minder dan 2 juist = 0 punten)."
        },
        {
          punten: 1,
          beschrijving:
            "Alle 4 koppelingen juist (totaal 2 pt): a 4, b 2, c 3, d 1."
        }
      ],
      modelantwoord:
        "Juiste koppeling ([[bron 9 en 10]]):\n• [[a 4]]\n• [[b 2]]\n• [[c 3]]\n• [[d 1]]",
      examentip:
        "Noteer precies zoals gevraagd (a t/m d met daarachter het cijfer) en controleer of je elk cijfer 1 t/m 4 één keer gebruikt hebt."
    },
    {
      id: "2025-tv1-vr14",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Iceberg Alley",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 9. Het is moeilijk te voorspellen of het aantal ijsbergen in Iceberg Alley als gevolg van opwarming van de aarde de komende twintig jaar zal toenemen of zal afnemen.",
      vraagtekst:
        "Geef een oorzaak waardoor het aantal ijsbergen door opwarming van de aarde\n• kan toenemen;\n• kan afnemen.",
      bronnen: [bron2025tv1("bron9")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "sneller afbreken",
          "makkelijker",
          "stukken ijs",
          "afbreken",
          "gletsjer",
          "landijs"
        ],
        [
          "minder landijs",
          "minder gletsjers",
          "zee niet meer",
          "noordelijk gesmolten",
          "eerder gesmolten",
          "al gesmolten"
        ]
      ],
      formuleerhint:
        "Bedenk een kortetermijneffect op het afkalven van gletsjers aan de Groenlandse kust (toename) en een effect op de totale ijsvoorraad of de smeltweg op zee (afname).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Toenemen (bijv.): door temperatuurstijging zullen makkelijker / sneller stukken ijs van het landijs / een gletsjer afbreken en in zee terecht komen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Afnemen (bijv.): door temperatuurstijging is er steeds minder landijs / zijn er minder gletsjers / bereiken gletsjers de zee niet meer; óf door temperatuurstijging zullen de ijsbergen al verder noordelijk gesmolten zijn (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Toenemen: {{door}} temperatuurstijging breken makkelijker / sneller stukken ijs van het [[landijs / gletsjers]] op Groenland ([[bron 9]]) af en komen in zee terecht.\n• Afnemen: {{door}} temperatuurstijging is er steeds [[minder landijs]] / bereiken gletsjers de zee niet meer — óf de ijsbergen zijn al [[verder noordelijk gesmolten]] voordat ze Iceberg Alley bereiken.",
      examentip:
        "Zorg dat beide oorzaken direct gekoppeld zijn aan temperatuurstijging en het ontstaan of overleven van ijsbergen."
    },
    {
      id: "2025-tv1-vr15",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Iceberg Alley",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 1,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 9 en het kaartenkatern. De Titanic zonk ten zuiden van Iceberg Alley op 42° noorderbreedte na een botsing met een ijsberg.",
      vraagtekst:
        "Geef aan waardoor ijsbergen hier zo ver zuidelijk kunnen komen.",
      bronnen: [
        bron2025tv1("bron9"),
        kaartenkatern2025tv1("zeestromen in de Noord-Atlantische Oceaan.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [["koude zeestroom", "labradorstroom", "zeestroom", "niet snel smelten"]],
      formuleerhint:
        "Kijk op de kaart met zeestromen in het kaartenkatern ten oosten van Canada/Newfoundland: wat voor zeestroom loopt daar naar het zuiden?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "IJsbergen (uit Groenland) worden getransporteerd door een koude zeestroom (waardoor de ijsbergen niet snel smelten) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "IJsbergen uit Groenland ([[bron 9]]) worden naar het zuiden getransporteerd door een [[koude zeestroom]] (Labradorstroom), {{waardoor}} ze niet snel smelten en tot 42° N kunnen komen.",
      examentip:
        "Vermeld altijd de eigenschap van de zeestroom ('koude zeestroom') — alleen 'een zeestroom' of 'de wind' is te vaag."
    },
    {
      id: "2025-tv1-vr16",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 4 · Iceberg Alley",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C1 · Aarde",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik het kaartenkatern. Door het smelten van de ijskap op Groenland kan de thermohaliene circulatie in de Atlantische Oceaan beïnvloed worden.",
      vraagtekst:
        "Beschrijf in drie stappen welke invloed het smelten van de Groenlandse ijskap kan hebben op de thermohaliene circulatie in de Atlantische Oceaan.",
      bronnen: [
        kaartenkatern2025tv1("zeestromen / thermohaliene circulatie in de Atlantische Oceaan.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["zoetwater", "zoet water", "zoutgehalte", "lagere dichtheid", "dichtheid"],
        ["zinkt", "zinken", "moeilijker", "bodem", "daalt minder"],
        ["vertragen", "afzwakken", "verplaatsen", "golfstroom", "circulatie"]
      ],
      formuleerhint:
        "Volg precies de drie schakels van de thermohaliene pomp: 1. verandering in waterkwaliteit (zout/dichtheid), 2. verticale beweging nabij Groenland, 3. gevolg voor de oceaanstroming.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De hoeveelheid zoetwater (met een lagere dichtheid) in het zeewater neemt toe / het zoutgehalte in het zeewater wordt lager (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waardoor het zeewater moeilijker naar de bodem zinkt (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "En de circulatie van zeestromen / de warme Golfstroom in de Atlantische Oceaan zal vertragen / afzwakken / verplaatsen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Door het smeltende landijs neemt de hoeveelheid [[zoetwater]] toe en wordt het [[zoutgehalte]] (en de dichtheid) van het zeewater lager.\n2. {{Waardoor}} het zeewater moeilijker [[naar de bodem zinkt]].\n3. {{Hierdoor}} zal de circulatie van zeestromen / de [[warme Golfstroom]] in de Atlantische Oceaan [[vertragen / afzwakken / verplaatsen]].",
      examentip:
        "De term 'dichtheid' of 'zoutgehalte' is in stap 1 essentieel — sla nooit de verbinding tussen smeltwater en het moeilijker zinken over."
    },

    // ========================================================================
    // OPGAVE 5 — Het drielandenpunt Venezuela, Guyana en Brazilië (Gebieden | D1 | 9 pt)
    // ========================================================================
    {
      id: "2025-tv1-vr17",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Het drielandenpunt Venezuela, Guyana en Brazilië",
      vraagnummer: 17,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef ... aan",
      context:
        "Gebruik bron 11 en het kaartenkatern. Hieronder staan drie uitspraken over bron 11.\nUitspraak 1: in het mondingsgebied van de Amazone liggen jongere sedimenten aan de oppervlakte dan in de bovenloop.\nUitspraak 2: in de Chapada Diamantina en de Sa. do Espinhaço, in het oosten van Brazilië, ligt vooral zandsteen aan de oppervlakte.\nUitspraak 3: de Amazone heeft zich ingesneden in het Precambrisch schild.",
      vraagtekst:
        "Geef voor elke uitspraak aan of die juist of onjuist is.",
      bronnen: [
        bron2025tv1("bron11"),
        kaartenkatern2025tv1("natuurkundige/geologische kaart van Zuid-Amerika / Brazilië.")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["uitspraak 1", "1: juist", "1: onjuist", "1 juist", "1 onjuist"],
        ["uitspraak 2", "2: onjuist", "2 onjuist"],
        ["uitspraak 3", "3: juist", "3 juist"]
      ],
      formuleerhint:
        "Zoek de drie genoemde gebieden op in het kaartenkatern en vergelijk hun exacte ligging met de kleurcodes uit de legenda van bron 11.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "2 uitspraken juist volgens het officiële CvTE-model: uitspraak 1: juist / onjuist (beide worden goed gerekend!); uitspraak 2: onjuist; uitspraak 3: juist."
        },
        {
          punten: 1,
          beschrijving:
            "Alle 3 uitspraken juist (totaal 2 pt): uitspraak 1: juist / onjuist (beide goed!); uitspraak 2: onjuist; uitspraak 3: juist."
        }
      ],
      modelantwoord:
        "• Uitspraak 1: [[juist / onjuist]] (volgens het officiële CvTE-correctievoorschrift worden beide goed gerekend)\n• Uitspraak 2: [[onjuist]]\n• Uitspraak 3: [[juist]]",
      examentip:
        "Check op de legenda van bron 11 heel precies het verschil tussen sedimentgesteenten (zoals zandsteen) en stollings-/metamorfe gesteenten (Precambrium)."
    },
    {
      id: "2025-tv1-vr18",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Het drielandenpunt Venezuela, Guyana en Brazilië",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik het kaartenkatern. Ten zuiden van het drielandenpunt van Venezuela, Guyana en Brazilië ligt de Guyanasavanne. In dit gebied valt in de periode oktober - maart weinig neerslag.",
      vraagtekst:
        "Beschrijf in twee stappen waardoor in de Guyanasavanne in deze periode weinig neerslag valt. Begin je beschrijving met het verschuiven van de ITCZ.",
      bronnen: [
        kaartenkatern2025tv1("Zuid-Amerika: reliëf, windrichting en ligging van de ITCZ.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["itcz", "ten zuiden", "guyana"],
        ["noordoostpassaat", "lijzijde", "hoogland van guyana", "gebergte", "regenschaduw"]
      ],
      formuleerhint:
        "Geef in stap 1 aan waar de ITCZ in oktober–maart precies ligt ten opzichte van de Guyanasavanne, en leg in stap 2 de relatie tussen de overheersende wind en het reliëf.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In de periode oktober - maart ligt de ITCZ ten zuiden van de Guyanasavanne / het Hoogland van Guyana (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waardoor de Guyanasavanne (als het gebied onder invloed van de noordoostpassaat staat) aan de lijzijde van het Hoogland van Guyana / van het omliggende gebergte komt te liggen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. In de periode oktober–maart verschuift de [[ITCZ]] tot [[ten zuiden]] van de Guyanasavanne / het Hoogland van Guyana.\n2. {{Waardoor}} het gebied onder invloed van de [[noordoostpassaat]] aan de [[lijzijde]] van het Hoogland van Guyana (omliggende gebergte) komt te liggen en er weinig neerslag valt.",
      examentip:
        "Vergeet bij de passaat niet de exacte windrichting (noordoostpassaat) én het reliëfeffect (lijzijde van het Hoogland van Guyana) te noemen."
    },
    {
      id: "2025-tv1-vr19",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Het drielandenpunt Venezuela, Guyana en Brazilië",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg uit",
      context:
        "Gebruik bron 12 en het kaartenkatern. Het plateau van de Roraima tafelberg heeft een uniek ecosysteem waar planten- en diersoorten leven die nergens anders in Zuid-Amerika voorkomen.",
      vraagtekst:
        "Leg uit dat juist hier zo'n uniek ecosysteem ontstaan is.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [
        bron2025tv1("bron12"),
        kaartenkatern2025tv1("natuurkundige kaart noorden van Zuid-Amerika.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["geisoleerd", "geïsoleerd", "moeilijk toegankelijk", "afgezonderd", "steile"],
        [
          "zonder invloeden van buitenaf",
          "niet vestigen",
          "niet konden vestigen",
          "andere gebieden",
          "eigen soorten"
        ]
      ],
      formuleerhint:
        "Let op de ligging en vorm van de tafelberg op bron 12: wat betekent die fysieke barrière voor de uitwisseling van planten- en diersoorten?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Oorzaak: de Roraima tafelberg heeft een geïsoleerde / moeilijk toegankelijke ligging (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Gevolg: waardoor planten- en diersoorten op het plateau van de Roraima tafelberg zich zonder invloeden van buitenaf konden ontwikkelen / uit andere gebieden zich niet op het plateau van de Roraima tafelberg konden vestigen (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "{{Doordat}} de Roraima tafelberg ([[bron 12]]) een [[geïsoleerde / moeilijk toegankelijke ligging]] heeft, {{waardoor}} planten- en diersoorten zich op het plateau [[zonder invloeden van buitenaf]] konden ontwikkelen (en soorten uit andere gebieden zich daar niet konden vestigen).",
      examentip:
        "Noem naast de hoogte/steile wanden vooral het begrip 'geïsoleerde ligging' en maak met een signaalwoord duidelijk wat het ecologische gevolg is."
    },
    {
      id: "2025-tv1-vr20",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 5 · Het drielandenpunt Venezuela, Guyana en Brazilië",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 13 en het kaartenkatern. In Guyana en Suriname worden gouddeeltjes gewonnen. Deze gouddeeltjes komen oorspronkelijk uit goudaders die ontstonden bij de vorming van het Hoogland van Guyana.",
      vraagtekst:
        "Beschrijf in drie stappen waardoor gouddeeltjes in Guyana en Suriname terecht gekomen zijn. Begin je beschrijving met het ontstaan van goudaders.",
      bronnen: [
        bron2025tv1("bron13"),
        kaartenkatern2025tv1("natuurkundige kaart en rivierenstelsel in het noordoosten van Zuid-Amerika.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["stolling", "stollen", "magma", "gestold"],
        ["verwering", "erosie", "exogene", "afgebroken"],
        ["rivieren", "getransporteerd", "transport", "afgezet", "sedimentatie"]
      ],
      formuleerhint:
        "Loop de gesteentekringloop in 3 heldere stappen langs: 1. endogeen ontstaan van de aders in het Hoogland, 2. exogene afbraak aan de oppervlakte, 3. verplaatsing richting Guyana en Suriname.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Goudaders ontstaan bij (langzame / partiële) stolling van magma (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Door exogene krachten / verwering en/of erosie worden (de bovenliggende gesteenten en) deze goudaders afgebroken tot gouddeeltjes (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "De gouddeeltjes worden door rivieren (naar Guyana en Suriname) getransporteerd (waarbij de gouddeeltjes worden afgezet) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. De goudaders ontstaan bij (langzame / partiële) [[stolling van magma]].\n2. {{Daarna}} worden de bovenliggende gesteenten en goudaders door [[exogene krachten / verwering en erosie]] afgebroken tot gouddeeltjes.\n3. {{Ten slotte}} worden deze gouddeeltjes door [[rivieren getransporteerd]] naar Guyana en Suriname ([[bron 13]]) en daar [[afgezet]].",
      examentip:
        "Begin exact waar de vraag om vraagt (stolling van magma) en vergeet geen van de exogene termen: verwering/erosie → transport door rivieren → afzetting."
    },

    // ========================================================================
    // OPGAVE 6 — De fast fashion desert in Chili (Gebieden | D1 | 7 punten)
    // ========================================================================
    {
      id: "2025-tv1-vr21",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De fast fashion desert in Chili",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 3,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 14. In Chili wordt beleid gevoerd op basis van een liberale grondwet die stamt uit de dictatoriale periode in de jaren 70 en 80.",
      vraagtekst:
        "Geef aan\n• waarom neoliberaal beleid bijgedragen kan hebben aan het ontstaan van de fast fashion desert;\n• waarom neoliberaal beleid sociaaleconomische ongelijkheid kan vergroten;\n• met welke indicator inkomensongelijkheid wordt weergegeven.",
      bronnen: [bron2025tv1("bron14")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "weinig regels",
          "deregulering",
          "weinig overheidsregels",
          "vrije markt",
          "dumpen",
          "opkopen"
        ],
        [
          "voorzieningen",
          "minder toegankelijk",
          "minder betaalbaar",
          "marktwerking",
          "belastingen",
          "laag",
          "welvaartsverschillen"
        ],
        ["gini", "gini-coefficient", "gini-coëfficiënt", "lorenzcurve", "lorenz"]
      ],
      formuleerhint:
        "Koppel 'neoliberaal beleid' aan twee verschillende kenmerken (rol van de overheid richting bedrijven én richting sociale voorzieningen/belastingen) en eindig met de bekende statistische indicator voor ongelijkheid.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Bij neoliberaal beleid legt de overheid bedrijven relatief weinig regels op (zodat handelaren eenvoudig afgedankte kleding kunnen opkopen / dumpen) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Bij neoliberaal beleid kunnen (sociale) voorzieningen voor een deel van de bevolking (door marktwerking) minder toegankelijk / betaalbaar worden; óf bij neoliberaal beleid zijn belastingen (relatief) laag (zodat de welvaartsverschillen zullen toenemen) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving: "gini-coëfficiënt / Lorenzcurve"
        }
      ],
      modelantwoord:
        "• Fast fashion desert: bij [[neoliberaal beleid]] legt de overheid bedrijven [[relatief weinig regels]] op, {{zodat}} handelaren eenvoudig afgedankte kleding kunnen importeren en in de Atacamawoestijn dumpen ([[bron 14]]).\n• Ongelijkheid: door [[marktwerking]] worden (sociale) voorzieningen voor een deel van de bevolking minder betaalbaar/toegankelijk (of door [[lage belastingen]] nemen de welvaartsverschillen toe).\n• Indicator: de [[gini-coëfficiënt]] (of [[Lorenzcurve]]).",
      examentip:
        "Schrijf bij het derde bolletje echt de gini-coëfficiënt (of Lorenzcurve) — verwar dit niet met het bbp per inwoner of de HDI."
    },
    {
      id: "2025-tv1-vr22",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De fast fashion desert in Chili",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon ... aan",
      context:
        "Gebruik bron 14 en het kaartenkatern. De fast fashion desert is ontstaan door ruimtelijke afwenteling.",
      vraagtekst:
        "Toon met bron 14 aan dat hierbij op twee verschillende schaalniveaus sprake is van ruimtelijke afwenteling.",
      bronnen: [
        bron2025tv1("bron14"),
        kaartenkatern2025tv1("Zuid-Amerika / Chili (Iquique en de Atacamawoestijn).")
      ],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "centrumlanden",
          "andere landen",
          "consumptie",
          "mondiaal",
          "nadelige gevolgen",
          "chili"
        ],
        [
          "afgelegen",
          "perifeer gebied",
          "binnen chili",
          "atacamawoestijn",
          "woestijn",
          "nationaal",
          "regionaal"
        ]
      ],
      formuleerhint:
        "Laat zien wie het afval produceert en waar het terechtkomt — eerst tussen landen (mondiaal), en daarna binnen Chili zelf (nationaal/regionaal).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Chili ondervindt de nadelige gevolgen van de consumptie van kleding in andere (vooral centrum)landen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "En de kleding wordt binnen Chili in een afgelegen / perifeer gebied gedumpt (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• [[Mondiaal schaalniveau]]: Chili ondervindt (volgens [[bron 14]]) de nadelige gevolgen van kledingconsumptie in andere, vooral [[centrumlanden]].\n• [[Nationaal / regionaal schaalniveau]]: binnen Chili zelf wordt de onverkoopbare kleding gedumpt in een [[afgelegen / perifeer gebied]] (de Atacamawoestijn).",
      examentip:
        "Afwenteling betekent: iemand anders op een andere plek draait op voor de negatieve gevolgen. Maak zowel de 'dader' als de 'ontvanger' op elk schaalniveau concreet."
    },
    {
      id: "2025-tv1-vr23",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De fast fashion desert in Chili",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 14 en het kaartenkatern. De fast fashion desert is ontstaan door ruimtelijke afwenteling.",
      vraagtekst:
        "Geef aan van welke andere vorm van afwenteling ook sprake is.",
      bronnen: [bron2025tv1("bron14")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "tijd",
          "afwenteling in tijd",
          "afwenteling in de tijd",
          "duurt lang",
          "vergaan",
          "toekomstige generaties"
        ]
      ],
      formuleerhint:
        "Naast ruimtelijke afwenteling (van plek naar plek) bestaat er een tweede vorm van afwenteling die gaat over wie er later last van heeft.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Er is sprake van afwenteling in tijd / het duurt lang voordat alle kleding vergaan is (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Er is ook sprake van [[afwenteling in tijd]], {{omdat}} het lang duurt voordat alle gedumpte kleding ([[bron 14]]) vergaan is.",
      examentip:
        "Houd de twee standaardvormen uit elkaar: ruimtelijke afwenteling (elders) en afwenteling in tijd (later / toekomstige generaties)."
    },
    {
      id: "2025-tv1-vr24",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 6 · De fast fashion desert in Chili",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D1 · Zuid-Amerika",
      punten: 1,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 14. Gezien de positie die Chili tegenwoordig binnen het wereldsysteem inneemt, zou je niet verwachten dat handelaren in Chili afgedankte kleding opkopen.",
      vraagtekst:
        "Geef aan waarom het opkopen van afgedankte kleding niet meer past bij de positie die Chili tegenwoordig binnen het wereldsysteem inneemt.",
      bronnen: [bron2025tv1("bron14")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [["semi-perifeer", "semiperifeer", "semi-periferie", "geen perifeer land meer"]],
      formuleerhint:
        "Benoem met de exacte term uit de wereldsysteemtheorie van Wallerstein welke positie Chili tegenwoordig inneemt (in plaats van periferie).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Chili is geen perifeer land meer / is tegenwoordig een semi-perifeer land (en zou geen geld meer hoeven te verdienen aan het opkopen van afgedankte kleding) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Chili is geen perifeer land meer, maar tegenwoordig een [[semi-perifeer land]] (en zou dus geen geld meer hoeven te verdienen aan het opkopen van afgedankte kleding uit centrumlanden, [[bron 14]]).",
      examentip:
        "Gebruik de exacte wereldsysteemterm 'semi-perifeer land' — alleen 'Chili is rijker geworden' is vaak te onnauwkeurig."
    },

    // ========================================================================
    // OPGAVE 7 — Nationale regie op de ruimtelijke ordening (Leefomgeving | E1 | 17 pt)
    // ========================================================================
    {
      id: "2025-tv1-vr25",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 25,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 15. Tussen 1996 en 2015 was het ruimtelijk beleid ten aanzien van de Randstad gericht op concentratie.",
      vraagtekst:
        "Geef twee voorbeelden uit bron 15 waaruit deze concentratie blijkt, elk op een verschillend schaalniveau.",
      bronnen: [bron2025tv1("bron15")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "vinex",
          "ypenburg",
          "oosterheem",
          "leidsche rijn",
          "bestaande steden",
          "aangebouwd"
        ],
        [
          "glastuinbouw",
          "groene hart",
          "landelijke gebieden",
          "onbebouwd",
          "open ruimte"
        ]
      ],
      formuleerhint:
        "Kijk in bron 15 naar nieuwe ontwikkelingen vlak tegen bestaande kernen aan (lokaal) én naar grootschalige gebieden zoals glastuinbouw of het Groene Hart (regionaal/nationaal).",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Juist voorbeeld 1 op een eerste schaalniveau (bijv.: VINEX-wijken zoals Ypenburg worden tegen bestaande steden aangebouwd [lokaal]; de uitbreiding van glastuinbouw vindt vooral plaats op plekken waar al glastuinbouw is [regionaal]; landelijke gebieden zoals het Groene Hart worden onbebouwd gelaten [nationaal/regionaal]). Opmerking CvTE: de schaalniveaus hoeven niet expliciet in het antwoord genoemd te worden."
        },
        {
          punten: 1,
          beschrijving:
            "Juist voorbeeld 2 op een duidelijk ander schaalniveau uit bovenstaande voorbeelden (of een antwoord van gelijke strekking). Opmerking CvTE: de schaalniveaus hoeven niet expliciet in het antwoord genoemd te worden."
        }
      ],
      modelantwoord:
        "1. [[VINEX-wijken]] (zoals Ypenburg, Oosterheem en Leidsche Rijn in [[bron 15]]) worden direct tegen [[bestaande steden]] aangebouwd (lokaal).\n2. De uitbreiding van [[glastuinbouw]] vindt vooral plaats waar al glastuinbouw is — óf landelijke gebieden (zoals het [[Groene Hart]]) worden [[onbebouwd gelaten]] (regionaal / nationaal).",
      examentip:
        "Ook al hoeven de schaalniveaus volgens het CvTE niet letterlijk genoemd te worden, je moet wel echt twee voorbeelden op verschillende schaalniveaus uit bron 15 kiezen."
    },
    {
      id: "2025-tv1-vr26",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 26,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef aan",
      context:
        "Gebruik bron 15. Tussen 1996 en 2015 was het ruimtelijk beleid ten aanzien van de Randstad gericht op concentratie.",
      vraagtekst:
        "Geef aan wat op internationaal schaalniveau het belangrijkste doel van het ruimtelijk beleid ten aanzien van de Randstad is.",
      bronnen: [bron2025tv1("bron15")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "concurreren",
          "concurrentiepositie",
          "grootstedelijke gebieden",
          "metropolen",
          "europa"
        ]
      ],
      formuleerhint:
        "Denk aan de internationale concurrentiepositie van Nederland: waarmee moet de Randstad zich meten?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De Randstad moet internationaal met andere grootstedelijke gebieden in Europa kunnen concurreren (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "Het belangrijkste doel op internationaal schaalniveau is dat de Randstad kan [[concurreren]] met andere [[grootstedelijke gebieden in Europa]].",
      examentip:
        "Houd de vraag gericht op het internationale schaalniveau — binnenlandse doelen zoals 'woningtekort oplossen' of 'Groene Hart beschermen' leveren hier geen punt op."
    },
    {
      id: "2025-tv1-vr27",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 27,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 3,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context:
        "Gebruik bron 15. Tussen 1996 en 2015 zijn VINEX-wijken gebouwd. De komst van deze wijken heeft bijgedragen aan het ontstaan van ruimtelijke segregatie.",
      vraagtekst:
        "Beredeneer in drie stappen waarom VINEX-wijken bijgedragen hebben aan het ontstaan van ruimtelijke segregatie. Begin je redenering met een kenmerk van een VINEX-wijk.",
      bronnen: [bron2025tv1("bron15")],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["koopwoningen", "dure woningen", "eengezinswoningen", "duurdere"],
        ["hogere inkomens", "tweeverdieners", "middeninkomens", "verhuisden"],
        ["lagere inkomens", "geconcentreerd", "stad", "bleven wonen", "scheiding"]
      ],
      formuleerhint:
        "Start bij het woningaanbod in VINEX-wijken, volg daarna wie daar naartoe trok, en sluit af met wie daardoor juist in de oudere stadswijken achterbleef.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "In VINEX-wijken staan vooral (dure) koopwoningen (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Waar met name mensen uit hogere inkomensgroepen / (jonge) tweeverdieners uit de stad naartoe verhuisden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Zodat mensen uit lagere inkomensgroepen geconcentreerd in de wijken in de stad bleven wonen (en er meer scheiding ontstond) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. In [[VINEX-wijken]] ([[bron 15]]) staan vooral (dure) [[koopwoningen]].\n2. {{Daardoor}} verhuisden met name mensen uit [[hogere inkomensgroepen]] / (jonge) tweeverdieners uit de stad naar deze wijken.\n3. {{Zodat}} mensen uit [[lagere inkomensgroepen]] geconcentreerd in de oudere stadswijken bleven wonen en er meer [[ruimtelijke segregatie]] ontstond.",
      examentip:
        "Benoem beide inkomensgroepen (hogere inkomens vertrekken, lagere inkomens blijven achter) — dat is de kern van ruimtelijke segregatie."
    },
    {
      id: "2025-tv1-vr28",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 3,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context:
        "Gebruik bron 15 en het kaartenkatern. In 2011 is voor de kust bij Den Haag in zee de Zandmotor aangelegd. De Zandmotor moest bijdragen aan het versterken van de duinen van de Nederlandse westkust.",
      vraagtekst:
        "Beschrijf in drie stappen dat de Zandmotor bijdraagt aan het versterken van de duinen van de Nederlandse westkust. Begin je beschrijving met de overheersende zeestroming voor de Nederlandse westkust.",
      bronnen: [
        bron2025tv1("bron15"),
        kaartenkatern2025tv1("Nederlandse kust / zeestroming langs de westkust.")
      ],
      checks: {
        oorzaakGevolg: true,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "zeestroom",
          "zuid-noord",
          "noorden",
          "erodeert",
          "transporteert",
          "zandmotor"
        ],
        ["getijdewerking", "golven", "strand", "wordt gelegd", "afgezet"],
        ["wind", "duinvorming", "duinen", "verstuift", "waait"]
      ],
      formuleerhint:
        "Volg het zandkorreltje in drie natuurlijke transportstappen: 1. onder water door zeestroming, 2. van zee naar het strand, 3. van het strand naar de duinen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "De (zuid-noord gerichte) zeestroom erodeert de Zandmotor / transporteert zand van de Zandmotor naar het noorden (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Getijdewerking / Golven zorgen ervoor dat het (extra aangevoerde) zand op het strand wordt gelegd (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Wind zorgt ervoor dat het zand (vanaf het strand) bijdraagt aan (extra) duinvorming (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. De (zuid-noord gerichte) [[zeestroom]] erodeert de Zandmotor ([[bron 15]]) en [[transporteert het zand naar het noorden]].\n2. {{Daarna}} zorgen [[getijdewerking / golven]] ervoor dat dit extra zand op het [[strand]] wordt gelegd.\n3. {{Ten slotte}} blaast de [[wind]] het zand vanaf het strand richting het achterland, {{wat leidt tot}} extra [[duinvorming]].",
      examentip:
        "Houd de drie vervoerskrachten scherp gescheiden in de juiste volgorde: zeestroom → golven/getijden → wind."
    },
    {
      id: "2025-tv1-vr29",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 16. De ruimtelijke ordening van Nederland is de afgelopen twintig jaar verschoven van een taak van de rijksoverheid naar een taak op een lager schaalniveau. Actuele vraagstukken hebben ertoe geleid dat de rijksoverheid de regie op de ruimtelijke ordening deels wil terugnemen. Het omgaan met wateroverlast en watertekorten is een voorbeeld van zo'n ruimtelijk vraagstuk.",
      vraagtekst:
        "Geef\n• op basis van bron 16 nog een ander voorbeeld van een ruimtelijk vraagstuk waarop de rijksoverheid de regie wil terugnemen;\n• de reden waarom de rijksoverheid de regie op dergelijke vraagstukken wil terugnemen.",
      bronnen: [bron2025tv1("bron16")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "duurzaamheid",
          "leefbaarheid",
          "klimaat",
          "woningnood",
          "energietransitie"
        ],
        [
          "stopt niet",
          "stoppen niet",
          "grenzen",
          "gemeente",
          "provincie",
          "nationaal schaalniveau"
        ]
      ],
      formuleerhint:
        "Kies bij het eerste bolletje een duidelijk thema uit de kaarten/legenda van bron 16 (niet wateroverlast/-tekort), en leg bij het tweede bolletje uit waarom gemeenten en provincies dat niet elk apart kunnen oplossen.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Voorbeelden van actuele ruimtelijke vraagstukken: het duurzaamheidsvraagstuk / leefbaarheidsvraagstuk / klimaatvraagstuk / woningnood (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Deze ruimtelijke vraagstukken stoppen niet bij stads- / gemeente- / of provinciegrenzen (en kunnen dus beter op nationaal schaalniveau aangepakt worden) (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Voorbeeld ([[bron 16]]): het [[duurzaamheidsvraagstuk]] / [[klimaatvraagstuk]] / [[leefbaarheidsvraagstuk]] / de [[woningnood]].\n• Reden: deze vraagstukken [[stoppen niet bij gemeente- of provinciegrenzen]] en kunnen {{daarom}} beter op [[nationaal schaalniveau]] worden aangepakt.",
      examentip:
        "Geef bij het tweede bolletje het klassieke bestuurlijke schaalargument: grensoverschrijdende problemen vragen om afstemming op nationaal schaalniveau."
    },
    {
      id: "2025-tv1-vr30",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 16. In bron 16 staan twee scenario's voor de inrichting van de Randstad in 2050. In scenario 'groen land' wordt de grondwaterstand in het veenweidegebied in het Groene Hart verhoogd.",
      vraagtekst:
        "Geef twee redenen om de waterstand in het veenweidegebied te verhogen.",
      bronnen: [bron2025tv1("bron16")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["verdroging", "bodemdaling", "inklinking", "verzilting"],
        ["biodiversiteit", "broeikasgassen", "co2", "co₂", "uitstoot", "veenoxidatie"]
      ],
      formuleerhint:
        "Bedenk wat er gebeurt met veenbodems wanneer ze droogvallen (inklinking, bodemdaling, broeikasgassen) en wat vernatting juist oplevert voor natuur of waterkwaliteit.",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Juiste reden 1 (keuze uit: gaat verdroging tegen; gaat bodemdaling tegen; gaat verzilting tegen; zorgt voor een toename van de biodiversiteit; vermindert de uitstoot van broeikasgassen / CO₂) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Juiste reden 2 (een tweede, andere reden uit de bovenstaande opsomming, of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Een hogere grondwaterstand in het veenweidegebied ([[bron 16]]) gaat [[bodemdaling]] (inklinking) / [[verdroging]] / [[verzilting]] tegen.\n2. Daarnaast vermindert het de [[uitstoot van broeikasgassen / CO₂]] (door minder veenoxidatie) — óf zorgt het voor een toename van de [[biodiversiteit]].",
      examentip:
        "Noem twee wezenlijk verschillende voordelen van vernatting (dus niet twee keer hetzelfde effect in andere woorden) en noem er maximaal twee."
    },
    {
      id: "2025-tv1-vr31",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 16. Het kustgebied is ook in de toekomst geschikt voor de opslag en winning van drinkwater.",
      vraagtekst:
        "Geef twee redenen waarom het kustgebied geschikt is voor de opslag en winning van drinkwater.",
      bronnen: [bron2025tv1("bron16")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        ["infiltreert", "infiltratie", "zandige duinen", "duinen", "natuurgebied"],
        ["zoetwaterbel", "natuurlijke zuivering", "zuivert", "filter", "gefilterd"]
      ],
      formuleerhint:
        "Denk aan de specifieke bodemeigenschappen van de Nederlandse duinen: wat gebeurt er met regenwater dat erop valt, wat bevindt zich onder de duinen, en wat doet het zand met de waterkwaliteit?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Juiste reden 1 (keuze uit: regenwater infiltreert in de [zandige] duinen / in het [onbebouwde] natuurgebied langs de kust; onder de duinen bevindt zich van nature een zoetwaterbel [die aangevuld kan worden met water van elders]; de duinen fungeren als natuurlijke zuivering van het water) (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Juiste reden 2 (een tweede, andere reden uit de bovenstaande opsomming, of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "1. Regenwater [[infiltreert]] goed in de (zandige, onbebouwde) [[duinen]] langs de kust (en vormt daar van nature een [[zoetwaterbel]], [[bron 16]]).\n2. De duinen fungeren als [[natuurlijke zuivering]] (filter) van het water.",
      examentip:
        "Gebruik de juiste fysisch-geografische termen ('infiltratie', 'zoetwaterbel', 'natuurlijke zuivering')."
    },
    {
      id: "2025-tv1-vr32",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 1",
      opgaveTitel: "Opgave 7 · Nationale regie op de ruimtelijke ordening",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E1 · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik bron 16. In scenario 'groen land' is een oplossing bedacht voor de verhoogde piekafvoeren van de rivieren in het rivierengebied.",
      vraagtekst:
        "Geef\n• een voordeel van deze oplossing;\n• een nadeel van deze oplossing.",
      bronnen: [bron2025tv1("bron16")],
      checks: {
        oorzaakGevolg: false,
        vergelijking: false,
        bronverwijzing: true
      },
      kernbegrippen: [
        [
          "stroomopwaarts",
          "bergen",
          "ruimte voor rivieren",
          "wateroverlast",
          "stroomafwaarts",
          "rotterdam",
          "natuur",
          "recreatie"
        ],
        [
          "schade",
          "onder water",
          "bewoonde gebieden",
          "economische activiteit",
          "gecompenseerd",
          "compensatie"
        ]
      ],
      formuleerhint:
        "Kijk in bron 16 naar de 'reservering piekafvoer rivieren' in het rivierengebied: wat levert stroomopwaarts water bergen op (voor stroomafwaartse steden of natuur), en wat kost het lokaal?",
      scorepunten: [
        {
          punten: 1,
          beschrijving:
            "Voordeel (bijv.): door stroomopwaarts water te bergen / extra ruimte te maken voor rivieren kan wateroverlast in stroomafwaarts gelegen (grootstedelijke) gebieden (zoals Rotterdam) voorkomen worden; óf er ontstaat meer ruimte voor natuur / recreatie (of een antwoord van gelijke strekking)."
        },
        {
          punten: 1,
          beschrijving:
            "Nadeel (bijv.): als bewoonde gebieden / gebieden met economische activiteit onder water gezet worden, zal de schade aanzienlijk zijn / zullen bewoners gecompenseerd moeten worden (of een antwoord van gelijke strekking)."
        }
      ],
      modelantwoord:
        "• Voordeel: door stroomopwaarts water te bergen / extra ruimte voor de rivier ([[bron 16]]) kan [[wateroverlast in stroomafwaarts gelegen (grootstedelijke) gebieden]] (zoals Rotterdam) worden voorkomen — óf ontstaat er extra ruimte voor [[natuur / recreatie]].\n• Nadeel: wanneer bewoonde gebieden of gebieden met economische activiteit onder water gezet worden, is de [[schade aanzienlijk]] (en moeten bewoners [[gecompenseerd]] worden).",
      examentip:
        "Maak het ruimtelijke verschil tussen stroomopwaarts (water bergen / kosten en schade) en stroomafwaarts (minder kans op wateroverlast in grootstedelijke gebieden) expliciet."
    },

    // ========================================================================
    // CE VWO 2025 TIJDVAK 2 (VW-0131-a-25-2) — 35 vragen, 69 punten
    // Incl. CvTE Erratumblad VW-0131-a-25-2-b-E (bron 12 / vr. 18)
    // ========================================================================

    // OPGAVE 1 — De positie van Sri Lanka in het wereldsysteem (Wereld | 8 pt)
    {
      id: "vwo-2025-tv2-vr01",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De positie van Sri Lanka in het wereldsysteem",
      vraagnummer: 1,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Onderbouw",
      context:
        "Gebruik bron 1.\nUitspraak 1: de handelsbalans van Sri Lanka was in 2021 negatief.\nUitspraak 2: de samenstelling van het exportpakket van Sri Lanka is kwetsbaar.",
      vraagtekst: "Onderbouw elke uitspraak met gegevens uit bron 1.",
      bronnen: [bron2025tv2("bron1")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["import", "export", "groter dan", "21,9", "14,1"],
        ["textiel", "43,5", "een product", "verenigde staten", "22,8"]
      ],
      formuleerhint: "Haal voor beide uitspraken concrete bedragen of percentages uit de import- en exporttabellen van bron 1.",
      scorepunten: [
        { punten: 1, beschrijving: "Uitspraak 1: de (totale) waarde van de import is groter dan de (totale) waarde van de export (21,9 vs. 14,1 mld $)." },
        { punten: 1, beschrijving: "Uitspraak 2: sterke afhankelijkheid van één exportproduct (textiel, 43,5%) en/of één land (VS, 22,8%)." }
      ],
      modelantwoord:
        "• Uitspraak 1: de [[importwaarde]] ($21,9 mld) is groter {{dan}} de [[exportwaarde]] ($14,1 mld), dus de handelsbalans is negatief.\n• Uitspraak 2: Sri Lanka is sterk afhankelijk van één exportproduct ([[textiel]], 43,5%) en/of één afzetmarkt ([[Verenigde Staten]], 22,8%).",
      examentip: "Onderbouw altijd met exacte getallen uit de tabel om het begrip 'negatief' of 'kwetsbaar' hard te maken."
    },
    {
      id: "vwo-2025-tv2-vr02",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De positie van Sri Lanka in het wereldsysteem",
      vraagnummer: 2,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik bron 1. Sri Lanka was van 1796 tot 1948 een kolonie van Groot-Brittannië.",
      vraagtekst: "Beredeneer dat in die periode de basis werd gelegd voor de huidige positie van Sri Lanka in het wereldsysteem.",
      bronnen: [bron2025tv2("bron1")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["exploitatiekolonie", "koloniaal", "kolonie"],
        ["grondstoffen", "landbouwproducten", "infrastructuur", "afhankelijk"]
      ],
      formuleerhint: "Koppel het type kolonie met 'zodat' aan de eenzijdige opbouw van economie en infrastructuur.",
      scorepunten: [
        { punten: 1, beschrijving: "Sri Lanka werd lange tijd gebruikt als exploitatiekolonie." },
        { punten: 1, beschrijving: "Zodat economie/infrastructuur gericht bleef op export van onbewerkte grondstoffen/landbouwproducten (of langdurig afhankelijke positie)." }
      ],
      modelantwoord:
        "In de koloniale periode werd Sri Lanka ingezet als [[exploitatiekolonie]], {{zodat}} de economie en infrastructuur vooral gericht raakten op de export van [[onbewerkte grondstoffen / landbouwproducten]] en een langdurig afhankelijke positie ontstond.",
      examentip: "Gebruik het kernbegrip 'exploitatiekolonie' en koppel het aan de huidige exportstructuur in bron 1."
    },
    {
      id: "vwo-2025-tv2-vr03",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De positie van Sri Lanka in het wereldsysteem",
      vraagnummer: 3,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 2. Stelling: Hambantota International Port zal de economische positie van Sri Lanka versterken.",
      vraagtekst: "Geef\n• een argument vóór deze stelling;\n• een argument tegen deze stelling.",
      bronnen: [bron2025tv2("bron2")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["spread-effect", "werkgelegenheid", "groei", "infrastructuur"],
        ["afhankelijk", "china", "alleenrecht", "99 jaar", "schulden"]
      ],
      formuleerhint: "Kijk in bron 2 naar de kansen (werkgelegenheid, regionale groei) én naar de voorwaarde waaronder China de haven exploiteert.",
      scorepunten: [
        { punten: 1, beschrijving: "Vóór: kan leiden tot spread-effecten / extra werkgelegenheid in Sri Lanka." },
        { punten: 1, beschrijving: "Tegen: door het Chinese alleenrecht (99 jaar) wordt Sri Lanka sterk afhankelijk van China / moeilijker voor andere landen om te investeren." }
      ],
      modelantwoord:
        "• Vóór: de haven kan in het district zorgen voor [[spread-effecten]] en extra [[werkgelegenheid]].\n• Tegen: door het 99-jarig [[alleenrecht]] van een Chinees bedrijf raakt Sri Lanka sterk [[afhankelijk van China]] en wordt investeren voor andere bedrijven lastiger.",
      examentip: "Gebruik het vakbegrip 'spread-effecten' voor positieve uitstraling naar de omliggende regio."
    },
    {
      id: "vwo-2025-tv2-vr04",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 1 · De positie van Sri Lanka in het wereldsysteem",
      vraagnummer: 4,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 2 en het kaartenkatern. China heeft met de haven niet alleen economische, maar ook geopolitieke belangen.",
      vraagtekst: "Geef aan\n• welk Aziatisch land zich vanuit geopolitiek oogpunt het meest bedreigd zal voelen door de invloed van China op Sri Lanka;\n• waarom de aanleg van een haven in Sri Lanka voor China van geopolitiek belang is.",
      bronnen: [bron2025tv2("bron2"), kaartenkatern2025tv2("kaart Midden-Oosten en Zuid-Azië (p. 7).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["india"],
        ["indische oceaan", "scheepvaartroute", "invloed", "controle"]
      ],
      formuleerhint: "Bekijk de ligging van Sri Lanka op kaart p. 7: welke grote regionale buur ligt er direct boven en welke mondiale route loopt erlangs?",
      scorepunten: [
        { punten: 1, beschrijving: "India." },
        { punten: 1, beschrijving: "China krijgt via Sri Lanka meer invloed / controle op een mondiaal belangrijke scheepvaartroute door de Indische Oceaan." }
      ],
      modelantwoord:
        "• Land: [[India]].\n• Geopolitiek belang: aanwezigheid in Sri Lanka geeft China meer [[invloed / controle]] op een belangrijke mondiale [[scheepvaartroute in de Indische Oceaan]].",
      examentip: "Bij geopolitiek draait het om macht, invloed en controle over strategische routes/gebieden."
    },

    // OPGAVE 2 — Energietransitie in Sub-Sahara Afrika (Wereld | 9 pt)
    {
      id: "vwo-2025-tv2-vr05",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Energietransitie in Sub-Sahara Afrika",
      vraagnummer: 5,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik de bronnen 3 en 4.",
      vraagtekst: "Beredeneer waarom het centrum-periferiepatroon wél herkenbaar is op de kaart in bron 3, maar niet op de kaart in bron 4.",
      bronnen: [bron2025tv2("bron3"), bron2025tv2("bron4")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["centrumlanden", "welvarend", "energieverbruik", "groter", "perifer"],
        ["energiebalans", "fossiele", "brandstoffen", "potentieel", "onafhankelijk"]
      ],
      formuleerhint: "Vergelijk precies wat bron 3 meet (verbruik per inwoner) en wat bron 4 meet (aanwezig potentieel minus verbruik).",
      scorepunten: [
        { punten: 1, beschrijving: "Bron 3: energieverbruik per inwoner is in centrumlanden / welvarende landen hoger dan in (semi-)perifere landen." },
        { punten: 1, beschrijving: "Bron 4: energiebalans hangt ook af van aanwezigheid van (fossiele/duurzame) energiebronnen, onafhankelijk van het ontwikkelingspeil." }
      ],
      modelantwoord:
        "Op bron 3 is het patroon zichtbaar {{doordat}} het [[energieverbruik per inwoner]] in centrumlanden hoger is {{dan}} in (semi-)perifere landen. Op bron 4 verdwijnt dat patroon {{omdat}} de [[energiebalans]] ook afhangt van het aanwezige potentieel aan [[(fossiele/duurzame) brandstoffen]], wat losstaat van het ontwikkelingspeil.",
      examentip: "Lees bij kaartenvergelijking altijd eerst exact de legenda-eenheid en definitietekst erboven."
    },
    {
      id: "vwo-2025-tv2-vr06",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Energietransitie in Sub-Sahara Afrika",
      vraagnummer: 6,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context: "Gebruik de bronnen 5 en 6. In zowel China als Sub-Sahara Afrika stijgt de verstedelijkingsgraad.",
      vraagtekst: "Geef aan\n• welk verschillend effect deze ontwikkeling heeft op het elektriciteitsverbruik in beide gebieden;\n• waardoor dit verschil ontstaat.",
      bronnen: [bron2025tv2("bron5"), bron2025tv2("bron6")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["china", "toeneemt", "sub-sahara", "niet"],
        ["levenstandaard", "steden", "groter", "verbruik"]
      ],
      formuleerhint: "Vergelijk de lijnen voor China (Ch) en Sub-Sahara Afrika (SSA) in bron 6 en koppel dit aan de welvaart/levensstandaard in steden.",
      scorepunten: [
        { punten: 1, beschrijving: "In China neemt het elektriciteitsverbruik per inwoner toe, terwijl dat in Sub-Sahara Afrika niet gebeurt." },
        { punten: 1, beschrijving: "In Chinese steden is het energieverbruik / de levensstandaard groter dan in steden in Sub-Sahara Afrika." }
      ],
      modelantwoord:
        "• Effect: in [[China]] stijgt het elektriciteitsverbruik per inwoner sterk, {{terwijl}} dat in [[Sub-Sahara Afrika]] vrijwel vlak blijft / niet stijgt.\n• Oorzaak: het energieverbruik en de [[levensstandaard]] in Chinese steden liggen hoger {{dan}} in steden in Sub-Sahara Afrika.",
      examentip: "Gebruik een duidelijke vergelijking ('terwijl') waarbij beide regio's benoemd worden."
    },
    {
      id: "vwo-2025-tv2-vr07",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Energietransitie in Sub-Sahara Afrika",
      vraagnummer: 7,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik bron 7. Veel landen in Sub-Sahara Afrika hebben nooit een dekkend fossiel elektriciteitsnetwerk aangelegd.",
      vraagtekst: "Beredeneer waarom de regionale ongelijkheid in landen in Sub-Sahara Afrika door de energietransitie kleiner kan worden.",
      bronnen: [bron2025tv2("bron7")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["zonne-energie", "lokaal", "kleinschalig", "goedkoper", "overal"],
        ["afgelegen", "perifer", "ontwikkelen", "zonder netwerk"]
      ],
      formuleerhint: "Koppel een kenmerk van zonne-energie uit bron 7 (schaal/netwerk) met 'zodat' aan kansen voor het platteland/afgelegen regio's.",
      scorepunten: [
        { punten: 1, beschrijving: "Zonne-energie (wordt goedkoper en) kan op lokale / kleine schaal overal opgewekt worden." },
        { punten: 1, beschrijving: "Zodat afgelegen / perifere regio's zich ook zonder landelijk fossiel netwerk kunnen ontwikkelen." }
      ],
      modelantwoord:
        "[[Zonne-energie]] kan goedkoop en [[op lokale / kleine schaal]] overal worden opgewekt, {{zodat}} ook [[afgelegen / perifere gebieden]] zich (zonder landelijk elektriciteitsnetwerk) kunnen ontwikkelen en het verschil met steden kleiner wordt.",
      examentip: "Maak expliciet waarom het ontbreken van een groot netwerk geen belemmering meer is."
    },
    {
      id: "vwo-2025-tv2-vr08",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Energietransitie in Sub-Sahara Afrika",
      vraagnummer: 8,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 7.",
      vraagtekst: "Geef aan waarom de energietransitie op lokale schaal kan bijdragen aan een gezondere leefomgeving.",
      bronnen: [bron2025tv2("bron7")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["luchtvervuiling", "hout", "mest", "kerosine", "rook", "afnemen"]],
      formuleerhint: "Lees in alinea 1 van bron 7 welke brandstoffen huishoudens nu nog gebruiken.",
      scorepunten: [
        { punten: 1, beschrijving: "Door de energietransitie neemt luchtvervuiling (door verbranding van hout / mest / kerosine) af." }
      ],
      modelantwoord:
        "Door de overstap op zonne-energie neemt de [[luchtvervuiling]] door het verbranden van [[hout, mest of kerosine]] af.",
      examentip: "Noem zowel het effect (minder luchtvervuiling) als de oude vervuilende bronnen uit bron 7."
    },
    {
      id: "vwo-2025-tv2-vr09",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 2 · Energietransitie in Sub-Sahara Afrika",
      vraagnummer: 9,
      domein: "Wereld",
      subdomein: "B · Wereld",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik bron 7.",
      vraagtekst: "Leg uit dat de energietransitie bodemerosie kan tegengaan.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron7")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["houtkap", "ontbossing", "minder afhankelijk", "zonne-energie"],
        ["boomwortels", "bodem vasthouden", "bodemerosie"]
      ],
      formuleerhint: "Gebruik de keten: zonne-energie → effect op houtkap → rol van wortels in de bodem.",
      scorepunten: [
        { punten: 1, beschrijving: "Met zonne-energie zijn mensen minder afhankelijk van houtkap / ontbossing (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor boomwortels de bodem beter blijven vasthouden en bodemerosie wordt tegengegaan (gevolg)." }
      ],
      modelantwoord:
        "Met toegang tot [[zonne-energie]] zijn huishoudens minder afhankelijk van [[houtkap / ontbossing]], {{waardoor}} [[boomwortels]] de bodem beter blijven vasthouden en bodemerosie wordt tegengegaan.",
      examentip: "Sla de fysieke tussenstap ('boomwortels houden bodem vast') niet over."
    },

    // OPGAVE 3 — Rotsboog Azure Window in Malta (Aarde | 8 pt)
    {
      id: "vwo-2025-tv2-vr10",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Rotsboog Azure Window in Malta",
      vraagnummer: 10,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Gebruik bron 8 en het kaartenkatern. Malta is ontstaan door tektonische krachten in het Middellandse Zeegebied.",
      vraagtekst: "Beschrijf in twee stappen het ontstaan van het eiland Malta. Ga in je beschrijving in op de betrokken platen.",
      bronnen: [bron2025tv2("bron8"), kaartenkatern2025tv2("kaart Aarde Platentektoniek (p. 10) en Middellandse Zeegebied (p. 8).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["afrikaanse", "euraziatische", "convergeren", "naar elkaar"],
        ["zeebodem", "omhoog", "opheffing", "breuken", "boven zeespiegel"]
      ],
      formuleerhint: "Check de plaatnamen en pijlrichting rond Malta op kaart p. 10. Wat gebeurt er vervolgens met kalksteenlagen op de zeebodem?",
      scorepunten: [
        { punten: 1, beschrijving: "De Afrikaanse en Euraziatische plaat convergeren / bewegen naar elkaar toe." },
        { punten: 1, beschrijving: "Daardoor zijn delen van de zeebodem (langs breuken) omhooggeduwd tot boven zeeniveau." }
      ],
      modelantwoord:
        "1. De [[Afrikaanse plaat]] en de [[Euraziatische plaat]] [[convergeren]] (bewegen naar elkaar toe).\n2. {{Hierdoor}} zijn delen van de [[zeebodem]] (langs breuken) [[omhooggeduwd]] tot boven de zeespiegel.",
      examentip: "Gebruik exact de kaartnamen uit het kaartenkatern (Afrikaanse en Euraziatische plaat)."
    },
    {
      id: "vwo-2025-tv2-vr11",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Rotsboog Azure Window in Malta",
      vraagnummer: 11,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Beschrijf",
      examenwerkwoord: "Beschrijf",
      context: "Gebruik bron 8. De kalkstenen rotsboog werd verzwakt door twee exogene processen vanuit zee.",
      vraagtekst: "Beschrijf aan de hand van twee exogene processen vanuit zee waardoor de rotsboog verzwakte en uiteindelijk instortte.",
      bronnen: [bron2025tv2("bron8")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["golven", "erosie", "erodeerden", "onderkant", "basis"],
        ["chemische verwering", "oplossen", "kalksteen"]
      ],
      formuleerhint: "Noem zowel het mechanische proces van slaande golven als het chemische proces dat kalksteen aantast.",
      scorepunten: [
        { punten: 1, beschrijving: "Golven erodeerden de onderkant / basis van de rotsboog." },
        { punten: 1, beschrijving: "Door (chemische) verwering loste de kalksteen aan de onderkant / basis op." }
      ],
      modelantwoord:
        "1. [[Erosie]]: golven schuurden en sloegen de onderkant/basis van de rotsboog weg.\n2. [[(Chemische) verwering]]: zeewater loste de [[kalksteen]] aan de basis langzaam op.",
      examentip: "Verwar erosie (wegslijten/afvoer) niet met verwering (afbraak/oplossen op de plek zelf)."
    },
    {
      id: "vwo-2025-tv2-vr12",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Rotsboog Azure Window in Malta",
      vraagnummer: 12,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik het kaartenkatern. Het Middellandse Zeegebied krijgt in herfst en winter vaak storm en veel neerslag.",
      vraagtekst: "Leg uit dat door de verandering van de luchtdruk in de herfst- en wintermaanden in het Middellandse Zeegebied veel neerslag kan vallen.\nJe uitleg moet een oorzaak-gevolg bevatten.",
      bronnen: [kaartenkatern2025tv2("kaart Aarde Luchtdruk en wind (p. 11) en Middellandse Zeegebied (p. 8).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["luchtdruk lager", "hogedrukgebied", "zuiden verschoven"],
        ["lagedrukgebieden", "depressies", "atlantische oceaan", "binnendringen"]
      ],
      formuleerhint: "Wat gebeurt er in herfst/winter met het subtropisch hogedrukgebied, en welke neerslagsystemen krijgen daardoor vrij spel vanaf de oceaan?",
      scorepunten: [
        { punten: 1, beschrijving: "In herfst/winter ligt het hogedrukgebied zuidelijker / is de luchtdruk boven de Middellandse Zee lager dan in de zomer (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor lagedrukgebieden / depressies vanaf de Atlantische Oceaan kunnen binnendringen (gevolg)." }
      ],
      modelantwoord:
        "In de herfst- en wintermaanden schuift het [[hogedrukgebied naar het zuiden]] (lagere luchtdruk boven het Middellandse Zeegebied), {{waardoor}} [[lagedrukgebieden / depressies]] vanaf de [[Atlantische Oceaan]] het gebied kunnen binnendringen en neerslag brengen.",
      examentip: "Vergelijk expliciet met de zomer (hogedrukgebied schuift in de winter weg)."
    },
    {
      id: "vwo-2025-tv2-vr13",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 3 · Rotsboog Azure Window in Malta",
      vraagnummer: 13,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik het kaartenkatern. Ondanks gemiddeld 600 mm neerslag per jaar kampt Malta met waterschaarste.",
      vraagtekst: "Geef\n• een kenmerk van kalksteen waardoor Malta te maken heeft met waterschaarste;\n• nog een andere oorzaak vanuit de dimensie natuur waardoor Malta te maken heeft met waterschaarste.",
      bronnen: [kaartenkatern2025tv2("kaart Middellandse Zeegebied (p. 8) en Aarde Luchtdruk en wind (p. 11).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["waterdoorlatend", "poreus", "sijpelt"],
        ["winter", "verdampt", "klein eiland", "zoetwatervoorraad"]
      ],
      formuleerhint: "Wat doet kalksteen met regenwater dat op de bodem valt? En denk voor het tweede punt aan seizoen, verdamping of eilandgrootte.",
      scorepunten: [
        { punten: 1, beschrijving: "Kalksteen is waterdoorlatend." },
        { punten: 1, beschrijving: "Andere natuurlijke oorzaak: neerslag valt vooral in de winter; hoge verdamping in de zomer; kleine ondergrondse zoetwatervoorraad door klein eiland." }
      ],
      modelantwoord:
        "• Kenmerk kalksteen: kalksteen is [[waterdoorlatend]].\n• Andere oorzaak (natuur): veel neerslag valt alleen in de [[wintermaanden]] (of: hoge [[verdamping]] in de zomer / kleine ondergrondse [[zoetwatervoorraad]] op een klein eiland).",
      examentip: "Gebruik precies één extra oorzaak bij het tweede bolletje."
    },

    // OPGAVE 4 — Landschapszones en geofactoren (Aarde | 10 pt)
    {
      id: "vwo-2025-tv2-vr14",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Landschapszones en geofactoren",
      vraagnummer: 14,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 9 en het kaartenkatern. De zes landschapszones zijn: polair, boreaal, gematigd, subtropisch, (semi-)aride en tropisch.",
      vraagtekst: "Van welke twee landschapszones staat er geen foto in bron 9?",
      bronnen: [bron2025tv2("bron9"), kaartenkatern2025tv2("kaart Aarde Landschapszones (p. 12).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["gematigde"], ["subtropische"]],
      formuleerhint: "Benoem eerst de vier foto's in bron 9 (savanne, naaldbos/taiga, steppe/(semi-)aride, toendra) en streep ze weg uit de lijst van zes.",
      scorepunten: [
        { punten: 1, beschrijving: "Gematigde zone." },
        { punten: 1, beschrijving: "Subtropische zone." }
      ],
      modelantwoord: "De twee ontbrekende landschapszones zijn de [[gematigde zone]] en de [[subtropische zone]].",
      examentip: "Streep alle vier de zichtbare foto's zorgvuldig weg: rechtsboven = boreaal (taiga), rechtsonder = polair (toendra), linksboven = tropisch (savanne), linksonder = (semi-)aride."
    },
    {
      id: "vwo-2025-tv2-vr15",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Landschapszones en geofactoren",
      vraagnummer: 15,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 3,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon",
      context: "Gebruik de bronnen 10a en 10b.",
      vraagtekst:
        "Toon in drie stappen aan waardoor de grenzen tussen gebieden met een A- en B-klimaat door klimaatverandering minder verschuiven dan de grenzen tussen klimaatgebieden op hogere breedten.\nGa in op: het verschil waarop beide typen grenzen gebaseerd zijn en de invloed van klimaatverandering daarop.",
      bronnen: [bron2025tv2("bron10a"), bron2025tv2("bron10b")],
      checks: { oorzaakGevolg: true, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [
        ["droogte-index", "neerslag", "verdamping"],
        ["temperatuur", "c-", "d-", "e-"],
        ["temperatuurstijging", "mondiaal", "variabeler", "verschuiven"]
      ],
      formuleerhint: "Stap 1: waar hangt A/B van af? Stap 2: waar hangen C/D/E van af? Stap 3: hoe eenduidig verandert elk van die factoren bij klimaatverandering?",
      scorepunten: [
        { punten: 1, beschrijving: "Grens tussen A- en B-klimaat is gebaseerd op droogte-index / verhouding neerslag en (potentiële) verdamping." },
        { punten: 1, beschrijving: "Grens tussen C-, D- en E-klimaat (hogere breedten) is gebaseerd op temperatuur." },
        { punten: 1, beschrijving: "Klimaatverandering geeft wereldwijd een duidelijke temperatuurstijging (terwijl neerslagveranderingen variabeler/minder eenduidig zijn)." }
      ],
      modelantwoord:
        "1. De grens tussen [[A- en B-klimaat]] berust op de [[droogte-index]] (neerslag vs. verdamping).\n2. De grenzen tussen [[C-, D- en E-klimaten]] berusten op [[temperatuurverschillen]].\n3. Klimaatverandering leidt wereldwijd eenduidig tot [[temperatuurstijging]], {{terwijl}} veranderingen in neerslag variabeler zijn — {{waardoor}} de grenzen op hogere breedten sterker verschuiven.",
      examentip: "Gebruik het vakbegrip 'droogte-index' voor de grens met de B-klimaten."
    },
    {
      id: "vwo-2025-tv2-vr16",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Landschapszones en geofactoren",
      vraagnummer: 16,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Klimaat en reliëf zijn twee geofactoren die elkaar beïnvloeden.",
      vraagtekst: "Geef twee manieren waarop reliëf het klimaat beïnvloedt.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["hooggelegen", "kouder", "temperatuur"],
        ["stuwingsregen", "lijzijde", "loefzijde", "gebergte"]
      ],
      formuleerhint: "Denk aan het effect van een gebergte op zowel de temperatuur als de neerslagverdeling.",
      scorepunten: [
        { punten: 1, beschrijving: "Hooggelegen gebieden zijn kouder dan laaggelegen gebieden." },
        { punten: 1, beschrijving: "Door gebergten ontstaat stuwingsneerslag / een loefzijde en een lijzijde (regenschaduw)." }
      ],
      modelantwoord:
        "1. [[Hooggelegen gebieden]] zijn kouder {{dan}} laaggelegen gebieden.\n2. Gebergten veroorzaken [[stuwingsregens]] aan de [[loefzijde]] en droogte aan de [[lijzijde]] (regenschaduw).",
      examentip: "Eén temperatuurfactor + één neerslagfactor geeft altijd twee duidelijk onderscheiden punten."
    },
    {
      id: "vwo-2025-tv2-vr17",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 4 · Landschapszones en geofactoren",
      vraagnummer: 17,
      domein: "Aarde",
      subdomein: "C · Aarde",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Sommige aardwetenschappers pleiten voor het Antropoceen vanwege de grote menselijke invloed op geofactoren.",
      vraagtekst: "Geef drie argumenten waarom de mens tegenwoordig als belangrijke geofactor gezien wordt. Gebruik drie verschillende geofactoren.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["plastic", "sediment", "gesteente", "broeikasgas", "klimaat"],
        ["bodem", "uitgeput", "vervuild", "dammen", "rivier", "grondwater"],
        ["vegetatie", "uitsterven", "flora", "fauna", "leefomgeving"]
      ],
      formuleerhint: "Kies drie duidelijk verschillende geofactoren uit: gesteenten/reliëf, klimaat/lucht, bodem, water, flora/fauna.",
      scorepunten: [
        { punten: 1, beschrijving: "Eerste juist argument (uit bijv. gesteenten/reliëf: plastic/fosfaten in nieuw sediment; klimaat/lucht: broeikasgassen; bodem: uitputting/vervuiling; water: dammen/grondwater; flora/fauna: vegetatie verwijderen/uitsterven)." },
        { punten: 1, beschrijving: "Tweede juist argument vanuit een andere geofactor. (Opmerking CV: namen van de geofactoren hoeven niet expliciet genoemd te worden.)" },
        { punten: 1, beschrijving: "Derde juist argument vanuit nog een andere geofactor." }
      ],
      modelantwoord:
        "1. (Klimaat & lucht) Uitstoot van [[broeikasgassen]] versterkt het broeikaseffect.\n2. (Water) Aanleg van [[dammen]] en oppompen van [[grondwater]] verandert de loop en voorraad van water.\n3. (Flora & fauna) Verwijderen van [[vegetatie]] en verlies aan leefgebied leidt tot uitsterven van soorten (ook goed: plastic/fosfaten in nieuw sediment of bodemvervuiling).",
      examentip: "Het noemen van de geofactor tussen haakjes helpt jou controleren dat je echt drie verschillende kiest."
    },

    // OPGAVE 5 — De Andes in Chili en Argentinië (Gebieden | 9 pt)
    {
      id: "vwo-2025-tv2-vr18",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Andes in Chili en Argentinië",
      vraagnummer: 18,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Noteer",
      context: "Gebruik de bronnen 11 en 12 en het kaartenkatern. De drie klimaatgrafieken in bron 12 horen bij Antofagasta (1), San Pedro de Atacama (2) en Fuerte Esperanza (3).",
      vraagtekst: "Noteer de namen van deze drie plaatsen en schrijf achter elke plaats de letter van de juiste klimaatgrafiek.",
      bronnen: [bron2025tv2("bron11"), bron2025tv2("bron12"), kaartenkatern2025tv2("kaart Zuid-Amerika (p. 6) en Zuid-Amerika Landschappen (p. 13).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["antofagasta", "san pedro", "fuerte esperanza"]],
      aanvulling:
        "Officieel CvTE-erratumblad (VW-0131-a-25-2-b-E): op p. 11 van het bronnenboekje moet bij bron 12 'Klimaatgrafieken van de drie plaatsen in bron 12' worden vervangen door 'Klimaatgrafieken van de drie plaatsen in bron 11'.",
      formuleerhint: "Gebruik twee ankers: welke plaats ligt ten oosten van de Andes (zomerregen) en welke ligt het hoogst in het gebergte (lager temperatuurgemiddelde)?",
      scorepunten: [
        { punten: 1, beschrijving: "Antofagasta (1) - a, San Pedro de Atacama (2) - c, Fuerte Esperanza (3) - b. (Opmerking CV: alleen bij alle drie juist 1 punt.)" }
      ],
      modelantwoord:
        "Antofagasta (1): [[a]]\nSan Pedro de Atacama (2): [[c]]\nFuerte Esperanza (3): [[b]]",
      examentip: "Fuerte Esperanza (b) ligt in de subtropische laagvlakte met zomerregen; San Pedro (c) ligt hoog in de Andes (koeler); Antofagasta (a) ligt aan de kust (zeer droog, vlakke lijn)."
    },
    {
      id: "vwo-2025-tv2-vr19",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Andes in Chili en Argentinië",
      vraagnummer: 19,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 3,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context: "Voor een deel van de kust van Chili vindt vlakke subductie plaats, waarbij actief vulkanisme ontbreekt.",
      vraagtekst: "Geef\n• nog twee andere verschillen in de geologische gevolgen van vlakke subductie ten opzichte van normale subductie;\n• een oorzaak waardoor vlakke subductie plaatsvindt.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: false },
      kernbegrippen: [
        ["verder landinwaarts", "ondiep", "aardbeving"],
        ["breed", "uitgestrekt", "hoogland"],
        ["dichtheid", "laag", "jonge", "lithosfeer", "niet zwaar"]
      ],
      formuleerhint: "Denk bij gevolgen aan de plek/diepte van aardbevingen en de breedte van het gebergte. Bedenk voor de oorzaak waarom een jonge oceanische plaat minder steil wegzinkt.",
      scorepunten: [
        { punten: 1, beschrijving: "Verschil 1: bij vlakke subductie vinden aardbevingen ook verder landinwaarts nog ondiep plaats." },
        { punten: 1, beschrijving: "Verschil 2: bij vlakke subductie ontstaat een breed / uitgestrekt hoogland (in tegenstelling tot normale subductie)." },
        { punten: 1, beschrijving: "Oorzaak: de dichtheid van de (jonge) oceanische lithosfeer is te laag / niet zwaar genoeg om steil de mantel in te duiken." }
      ],
      modelantwoord:
        "• Verschil 1: bij vlakke subductie komen [[ondiepe aardbevingen]] ook verder landinwaarts voor.\n• Verschil 2: er ontstaat een [[breed / uitgestrekt hoogland]], {{in tegenstelling tot}} bij normale subductie.\n• Oorzaak: jonge oceanische lithosfeer heeft een te [[lage dichtheid]] om steil de mantel in getrokken te worden.",
      examentip: "Maak het verschil tussen vlakke en normale subductie expliciet met 'in tegenstelling tot'."
    },
    {
      id: "vwo-2025-tv2-vr20",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Andes in Chili en Argentinië",
      vraagnummer: 20,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 2,
      vraagtype: "Verklaar / Leg uit",
      examenwerkwoord: "Leg",
      context: "Gebruik bron 13 en het kaartenkatern. In de Atacamawoestijn wordt veel fast-fashionkleding gedumpt die nauwelijks vergaat.",
      vraagtekst: "Leg uit dat de gedumpte kleding hier nauwelijks vergaat.\nJe uitleg moet een oorzaak-gevolgrelatie bevatten.",
      bronnen: [bron2025tv2("bron13"), kaartenkatern2025tv2("kaart Zuid-Amerika (p. 6) en Aarde Luchtdruk en wind (p. 11).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["nauwelijks neerslag", "droog", "geen regen", "atacama"],
        ["chemische verwering", "aangetast", "vergaat"]
      ],
      formuleerhint: "Koppel het neerslagkenmerk van de Atacamawoestijn met 'waardoor' aan het type verwering dat nodig is om materiaal af te breken.",
      scorepunten: [
        { punten: 1, beschrijving: "In de Atacamawoestijn valt nauwelijks neerslag (oorzaak)." },
        { punten: 1, beschrijving: "Waardoor de kleding nauwelijks door (chemische) verwering wordt aangetast (gevolg)." }
      ],
      modelantwoord:
        "In de Atacamawoestijn valt [[nauwelijks neerslag]], {{waardoor}} de gedumpte kleding nauwelijks wordt aangetast door [[(chemische) verwering]] en dus niet vergaat.",
      examentip: "Gebruik de vakterm '(chemische) verwering' voor het afbraakproces."
    },
    {
      id: "vwo-2025-tv2-vr21",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Andes in Chili en Argentinië",
      vraagnummer: 21,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik het kaartenkatern. Het Andesgebergte is rijk aan ertsen.",
      vraagtekst: "Geef de definitie van een erts.",
      bronnen: [kaartenkatern2025tv2("kaart Zuid-Amerika Natuur (p. 14).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [["gesteente", "delfstof", "metaal", "bruikbare", "winbaar"]],
      formuleerhint: "Zeg kort wanneer een gesteente economisch/technisch een 'erts' mag heten.",
      scorepunten: [
        { punten: 1, beschrijving: "Een gesteente waaruit in bruikbare / winbare hoeveelheden een delfstof of metaal gewonnen kan worden." }
      ],
      modelantwoord: "Een erts is een [[gesteente]] waarin een [[delfstof / metaal]] in [[bruikbare (winbare) hoeveelheden]] voorkomt.",
      examentip: "Het kernwoord 'bruikbare/winbare hoeveelheden' maakt het verschil tussen een gewoon gesteente en een erts."
    },
    {
      id: "vwo-2025-tv2-vr22",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 5 · De Andes in Chili en Argentinië",
      vraagnummer: 22,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik het kaartenkatern.",
      vraagtekst: "Geef aan\n• waardoor in het Andesgebergte ertsen gevormd worden;\n• waardoor bauxiet niet in het Andesgebergte gevormd kan worden.",
      bronnen: [kaartenkatern2025tv2("kaart Zuid-Amerika Natuur (p. 14) en Aarde Platentektoniek (p. 10).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["vulkanische activiteit", "stollen", "magma"],
        ["bauxiet", "verwering", "oxidatie", "tropische bodems"]
      ],
      formuleerhint: "Vergelijk het ontstaansproces van metaalertsen in een subductiegebergte met het klimaat/bodemproces waarin bauxiet ontstaat.",
      scorepunten: [
        { punten: 1, beschrijving: "In het Andesgebergte worden ertsen gevormd door vulkanische activiteit / het stollen van magma." },
        { punten: 1, beschrijving: "Bauxiet ontstaat door verwering / oxidatie in tropische bodems (en die ontbreken in het Andesgebergte)." }
      ],
      modelantwoord:
        "• Ertsen in de Andes: ontstaan door [[vulkanische activiteit / stollen van magma]].\n• Geen bauxiet: bauxiet wordt gevormd door [[verwering / oxidatie in tropische bodems]], en die komen in het Andesgebergte niet voor.",
      examentip: "Leg bij bauxiet altijd de koppeling met tropische bodems (warm en nat)."
    },

    // OPGAVE 6 — Ontginning van het Amazonegebied (Gebieden | 8 pt)
    {
      id: "vwo-2025-tv2-vr23",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontginning van het Amazonegebied",
      vraagnummer: 23,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 1,
      vraagtype: "Toon aan",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 14. In Europa bestaan stereotiepe beelden over Zuid-Amerika.",
      vraagtekst: "Met welk gegeven uit bron 14 wordt een economisch stereotiep beeld van Zuid-Amerika ontkracht?",
      bronnen: [bron2025tv2("bron14")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [["manaus", "600 bedrijven", "eindproducten", "vrijhandelszone"]],
      formuleerhint: "Lees in bron 14 wat de 600 bedrijven in Zone Franca de Manaus precies maken (grondstoffen of eindproducten?).",
      scorepunten: [
        { punten: 1, beschrijving: "Bij Manaus ligt een vrijhandelszone waar 600 bedrijven eindproducten (elektronica, motoren, chemie) produceren (tegenbeeld van alleen grondstoffenexport)." }
      ],
      modelantwoord:
        "In de vrijhandelszone van [[Manaus]] produceren ongeveer [[600 bedrijven eindproducten]] (elektronica, motoren, chemische producten), {{terwijl}} het stereotiepe beeld is dat Zuid-Amerika alleen grondstoffen exporteert.",
      examentip: "Noem het concrete getal (600) en het type product (eindproducten) direct uit bron 14."
    },
    {
      id: "vwo-2025-tv2-vr24",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontginning van het Amazonegebied",
      vraagnummer: 24,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 2,
      vraagtype: "Beredeneer",
      examenwerkwoord: "Beredeneer",
      context: "Gebruik het kaartenkatern. In de jaren 60 groeide de bevolking in het Andesgebergte van Colombia, Ecuador en Peru sterk.",
      vraagtekst: "Beredeneer waarom juist die bevolkingsgroei aanleiding was om het Amazonegebied te gaan ontsluiten.",
      bronnen: [kaartenkatern2025tv2("kaart Zuid-Amerika (p. 6) en Zuid-Amerika Landschappen (p. 13).")],
      checks: { oorzaakGevolg: true, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["bevolkingsgroei", "draagkracht", "andes", "druk"],
        ["begaanbaar", "bereikbaar", "dunbevolkt", "amazone", "leefgebied"]
      ],
      formuleerhint: "Gebruik het begrip 'draagkracht' voor het Andesgebergte en verbind dit met 'zodat' aan het Amazonegebied als nieuw woon-/landbouwgebied.",
      scorepunten: [
        { punten: 1, beschrijving: "Bevolkingsgroei zette druk op de beperkte draagkracht van het Andesgebergte." },
        { punten: 1, beschrijving: "Zodat door ontsluiting van het dunbevolkte Amazonegebied nieuwe leef-/vestigingsruimte beschikbaar kwam." }
      ],
      modelantwoord:
        "De snelle [[bevolkingsgroei]] zette druk op de beperkte [[draagkracht]] van het Andesgebergte, {{zodat}} overheden het dunbevolkte [[Amazonegebied]] bereikbaar maakten als nieuw [[leefgebied]].",
      examentip: "Het vakbegrip 'draagkracht' vat de schaarste aan ruimte en voedselproductie in het hooggebergte kernachtig samen."
    },
    {
      id: "vwo-2025-tv2-vr25",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontginning van het Amazonegebied",
      vraagnummer: 25,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 1,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 14. Manaus ligt ruim 1.000 km landinwaarts maar fungeert toch als zeehaven.",
      vraagtekst: "Geef aan waardoor Manaus toch als zeehaven kan fungeren.",
      bronnen: [bron2025tv2("bron14")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["bevaarbaar", "zeeschepen", "amazone", "manaus"]],
      formuleerhint: "Kijk in de legenda van bron 14 naar het symbool en de vaarweg tot aan Manaus.",
      scorepunten: [
        { punten: 1, beschrijving: "De Amazone is tot ver landinwaarts / tot en met Manaus bevaarbaar voor grote zeeschepen." }
      ],
      modelantwoord: "De Amazone is tot en met [[Manaus]] diep genoeg en [[bevaarbaar voor grote zeeschepen]].",
      examentip: "Kort en direct is genoeg voor 1 punt."
    },
    {
      id: "vwo-2025-tv2-vr26",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontginning van het Amazonegebied",
      vraagnummer: 26,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 2,
      vraagtype: "Toon aan",
      examenwerkwoord: "Toon",
      context: "Gebruik bron 14 en het kaartenkatern.",
      vraagtekst: "Toon met de kaart in bron 14 aan dat Brazilië economische ambities heeft op:\n• nationaal schaalniveau;\n• continentaal schaalniveau.",
      bronnen: [bron2025tv2("bron14"), kaartenkatern2025tv2("kaart Zuid-Amerika (p. 6).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["steden", "verbonden", "spoor", "vaarwegen", "wegen", "binnen brazilie"],
        ["grensregio", "vrijhandelsgebieden", "buurlanden"]
      ],
      formuleerhint: "Let op de twee kaartpatronen in bron 14: nieuwe verbindingen binnen het land zelf vs. de ligging van de vrijhandelsgebieden (R$).",
      scorepunten: [
        { punten: 1, beschrijving: "Nationaal: binnen Brazilië worden veel steden/regio's verbonden door (spoor-/vaar-)wegen." },
        { punten: 1, beschrijving: "Continentaal: nieuwe vrijhandelsgebieden liggen in de grensregio's met buurlanden." }
      ],
      modelantwoord:
        "• Nationaal: binnen Brazilië worden regio's en steden verbonden door nieuwe [[wegen, spoor- en vaarwegen]].\n• Continentaal: de nieuwe [[vrijhandelsgebieden]] (R$) liggen in de [[grensregio's]] met omringende Zuid-Amerikaanse landen.",
      examentip: "Wijs echt iets aan wat je op de kaart van bron 14 ziet."
    },
    {
      id: "vwo-2025-tv2-vr27",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 6 · Ontginning van het Amazonegebied",
      vraagnummer: 27,
      domein: "Gebieden",
      subdomein: "D · Zuid-Amerika",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Brazilië wil zijn economische ambities op continentaal schaalniveau waarmaken, maar dat is lastig.",
      vraagtekst: "Geef hiervoor twee redenen, elk vanuit een andere dimensie.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["andes", "amazone", "lastig te bereiken", "natuur", "barriere"],
        ["instabiel", "politiek", "samenwerking", "moeilijk"]
      ],
      formuleerhint: "Combineer één fysiek-geografische barrière (natuur) met één bestuurlijke/politieke belemmering in Zuid-Amerika.",
      scorepunten: [
        { punten: 1, beschrijving: "Natuur: (delen van) buurlanden zijn door het Andesgebergte en het Amazonegebied lastig te bereiken." },
        { punten: 1, beschrijving: "Politiek: samenwerkingsverbanden tussen Zuid-Amerikaanse landen zijn vaak instabiel / komen moeilijk van de grond. (Opmerking CV: dimensies hoeven niet expliciet genoemd te worden.)" }
      ],
      modelantwoord:
        "1. (Natuur) Buurlanden zijn door barrières als het [[Andesgebergte]] en het [[Amazonegebied]] lastig te bereiken.\n2. (Politiek) Samenwerkingsverbanden tussen Zuid-Amerikaanse landen zijn vaak [[instabiel]] en komen moeilijk op gang.",
      examentip: "Door de dimensie kort erbij te zetten laat je meteen zien dat je twee verschillende kiest."
    },

    // OPGAVE 7 — Stadsherstel Amsterdam (Leefomgeving | 8 pt)
    {
      id: "vwo-2025-tv2-vr28",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Stadsherstel Amsterdam",
      vraagnummer: 28,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 15. In de jaren 50 en 60 ging de Amsterdamse binnenstad economisch achteruit.",
      vraagtekst: "Geef twee oorzaken van de economische achteruitgang van de Amsterdamse binnenstad in de jaren 50 en 60.",
      bronnen: [bron2025tv2("bron15")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["bedrijvigheid", "werkgelegenheid", "verdween"],
        ["welvarend", "trokken", "suburbanisatie", "stad uit"]
      ],
      formuleerhint: "Denk aan het proces van suburbanisatie in Nederland in de jaren 50/60: wie en wat vertrokken er uit het centrum?",
      scorepunten: [
        { punten: 1, beschrijving: "Bedrijvigheid / werkgelegenheid verdween uit de binnenstad." },
        { punten: 1, beschrijving: "Vooral welvarende mensen trokken uit de stad (suburbanisatie)." }
      ],
      modelantwoord:
        "1. [[Bedrijvigheid / werkgelegenheid]] verdween uit de binnenstad.\n2. Vooral [[welvarende bewoners]] trokken weg uit de stad (suburbanisatie).",
      examentip: "Suburbanisatie had zowel een woon- als een werkcomponent; benoem ze allebei."
    },
    {
      id: "vwo-2025-tv2-vr29",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Stadsherstel Amsterdam",
      vraagnummer: 29,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "In de jaren 50 en 60 werd een aantal Amsterdamse grachten gedempt.",
      vraagtekst: "Geef aan\n• waarom deze grachten toen werden gedempt;\n• waarom het dempen van grachten uiteindelijk leidde tot een achteruitgang van de leefbaarheid in de stad.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["infrastructuur", "wegen", "parkeer", "auto"],
        ["onveiligheid", "vervuiling", "geluidsoverlast", "hitte-eiland", "asfalt"]
      ],
      formuleerhint: "Waar maakte water in de jaren 50/60 plaats voor, en welk nadeel geeft dat voor verkeersoverlast of stadsklimaat?",
      scorepunten: [
        { punten: 1, beschrijving: "Grachten maakten plaats voor infrastructuur (wegen en parkeerruimte)." },
        { punten: 1, beschrijving: "Leefbaarheid: toename onveiligheid / vervuiling / geluidsoverlast door auto's — OF: water werd asfalt, waardoor het hitte-eilandeffect toenam." }
      ],
      modelantwoord:
        "• Reden dempen: grachten moesten plaatsmaken voor [[infrastructuur]] (wegen en parkeerruimte).\n• Gevolg leefbaarheid: meer auto's leidden tot [[onveiligheid, vervuiling en geluidsoverlast]] (of: asfalt in plaats van water versterkte het [[hitte-eilandeffect]]).",
      examentip: "Het begrip 'hitte-eilandeffect' is een uitstekend vakbegrip bij het vervangen van water door steen/asfalt."
    },
    {
      id: "vwo-2025-tv2-vr30",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Stadsherstel Amsterdam",
      vraagnummer: 30,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 1,
      vraagtype: "Vergelijk",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 15.",
      vraagtekst: "Geef aan waarin de werkwijze van Stadsherstel Amsterdam verschilt van de manier waarop herstructurering in Nederlandse steden meestal tot stand komt.",
      bronnen: [bron2025tv2("bron15")],
      checks: { oorzaakGevolg: false, vergelijking: true, bronverwijzing: true },
      kernbegrippen: [["burgers", "gemeente", "bedrijfsleven", "in handen"]],
      formuleerhint: "Kijk in de eerste alinea van bron 15 wie Stadsherstel heeft opgericht en vergelijk dat met de gebruikelijke partijen.",
      scorepunten: [
        { punten: 1, beschrijving: "Renovaties zijn bij Stadsherstel Amsterdam in handen van burgers (in plaats van gemeente of bedrijfsleven/projectontwikkelaars)." }
      ],
      modelantwoord:
        "Bij Stadsherstel Amsterdam zijn renovaties in handen van [[burgers]], {{in plaats van}} de [[gemeente of het bedrijfsleven]] (projectontwikkelaars).",
      examentip: "Benoem bij een verschilvraag altijd beide partijen."
    },
    {
      id: "vwo-2025-tv2-vr31",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 7 · Stadsherstel Amsterdam",
      vraagnummer: 31,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik de bronnen 15 en 16. De Hallen werd gerestaureerd en veranderd in een centrum voor media, cultuur, eten en ambachten.",
      vraagtekst: "Geef aan\n• waarom de oorspronkelijke plannen tot weerstand van de lokale bevolking leidden;\n• welk sociaaleconomisch proces door de restauratie in gang werd gezet;\n• welk gevolg dit proces had voor de oorspronkelijke bewoners.",
      bronnen: [bron2025tv2("bron15"), bron2025tv2("bron16")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["uitgaanscentr", "geluidsoverlast", "drukte"],
        ["gentrificatie"],
        ["huurprijzen", "stegen", "verdreven", "voorzieningen"]
      ],
      formuleerhint: "Lees het oorspronkelijke plan voor De Hallen in bron 15 en noem daarna het bekende stedelijke opwaardeer- en verdringingsproces.",
      scorepunten: [
        { punten: 1, beschrijving: "Uitgaanscentrum kan leiden tot (geluids)overlast / drukte in de buurt." },
        { punten: 1, beschrijving: "Gentrificatie." },
        { punten: 1, beschrijving: "Gevolg: stijgende (huur)prijzen / verdrijving oorspronkelijke bewoners / voorzieningen die niet meer aansluiten." }
      ],
      modelantwoord:
        "• Weerstand: het oorspronkelijke plan (groot [[uitgaanscentrum]]) zou [[(geluids)overlast / drukte]] geven.\n• Proces: [[gentrificatie]].\n• Gevolg: stijgende [[(huur)prijzen]], waardoor oorspronkelijke bewoners werden [[verdreven]] (of voorzieningen die niet meer aansloten bij hun wensen).",
      examentip: "Gentrificatie is een veelgevraagd kernbegrip bij stedelijke transformatie en verdringing."
    },

    // OPGAVE 8 — Stormvloedkeringen in Nederland (Leefomgeving | 9 pt)
    {
      id: "vwo-2025-tv2-vr32",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Stormvloedkeringen in Nederland",
      vraagnummer: 32,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context:
        "Gebruik de bronnen 17 en 18 en het kaartenkatern.\nUitspraak 1: aangelegd naar aanleiding van de overstromingen in 1995.\nUitspraak 2: beschermt het laagstgelegen gebied van Nederland en sluit eerder dan de Maeslantkering.",
      vraagtekst: "Geef aan\n• op welke stormvloedkering uit bron 18 uitspraak 1 van toepassing is;\n• op welke stormvloedkering uit bron 17 uitspraak 2 van toepassing is.",
      bronnen: [bron2025tv2("bron17"), bron2025tv2("bron18"), kaartenkatern2025tv2("kaart Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [["kromme nol"], ["hollandsche ijsselkering"]],
      formuleerhint: "Kijk naar de vier foto's in bron 18 (welke ligt langs een rivier in Brabant?) en op bron 17 welke kering direct achter de Maeslantkering ligt.",
      scorepunten: [
        { punten: 1, beschrijving: "Uitspraak 1: Kromme Nol." },
        { punten: 1, beschrijving: "Uitspraak 2: Hollandsche IJsselkering." }
      ],
      modelantwoord: "Uitspraak 1: [[Kromme Nol]] (bron 18).\nUitspraak 2: [[Hollandsche IJsselkering]] (bron 17).",
      examentip: "Kromme Nol (6) ligt langs de Maas; de Hollandsche IJsselkering (3) beschermt Zuid-Holland (laagste punt bij Nieuwerkerk a/d IJssel)."
    },
    {
      id: "vwo-2025-tv2-vr33",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Stormvloedkeringen in Nederland",
      vraagnummer: 33,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 3,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "In de Zuidwestelijke Delta neemt het overstromingsrisico sterk toe als drie natuurlijke omstandigheden samenvallen.",
      vraagtekst: "Geef de drie natuurlijke omstandigheden die, als ze tegelijkertijd plaatsvinden, leiden tot een vergroot overstromingsrisico in de Zuidwestelijke Delta.",
      bronnen: [],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: false },
      kernbegrippen: [
        ["springtij"],
        ["noordwesterstorm"],
        ["piekafvoer", "rivieren", "hoge rivierafvoer"]
      ],
      formuleerhint: "Combineer de factor van de maan/getij, de factor van de wind op de Noordzee en de factor vanuit de rivieren.",
      scorepunten: [
        { punten: 1, beschrijving: "Springtij." },
        { punten: 1, beschrijving: "Een (zeer zware) noordwesterstorm." },
        { punten: 1, beschrijving: "Piekafvoeren van de rivieren." }
      ],
      modelantwoord: "1. [[Springtij]]\n2. Een (zeer zware) [[noordwesterstorm]]\n3. [[Piekafvoeren]] van de rivieren",
      examentip: "Zeg specifiek 'noordwesterstorm' (niet alleen 'storm') en 'springtij' (niet alleen 'vloed')."
    },
    {
      id: "vwo-2025-tv2-vr34",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Stormvloedkeringen in Nederland",
      vraagnummer: 34,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 17 en het kaartenkatern. Stormvloedkeringen zijn duurder dan gesloten dammen.",
      vraagtekst: "Geef vanuit twee verschillende dimensies een reden waarom de Nederlandse overheid in de Zuidwestelijke Delta toch voor stormvloedkeringen gekozen heeft.",
      bronnen: [bron2025tv2("bron17"), kaartenkatern2025tv2("kaart Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["haven", "scheepvaart", "economisch", "bereikbaar"],
        ["ecologisch", "brakwater", "getijde", "natuur"]
      ],
      formuleerhint: "Kijk naar de belangrijkste havenroute (economisch) én naar het bijzondere zout-zoet/getijdenmilieu (natuur).",
      scorepunten: [
        { punten: 1, beschrijving: "Economisch: havengebieden / scheepvaartroutes blijven goed bereikbaar." },
        { punten: 1, beschrijving: "Natuur: delen van de Zuidwestelijke Delta behouden hun ecologische waarde / brakwatermilieu / getijdewerking. (Opmerking CV: dimensies hoeven niet expliciet genoemd te worden.)" }
      ],
      modelantwoord:
        "1. (Economisch) [[Havengebieden / scheepvaartroutes]] (zoals Rotterdam) blijven open en bereikbaar.\n2. (Natuur) Grote delen van de delta behouden hun [[getijdewerking / brakwatermilieu]] en ecologische waarde.",
      examentip: "Met een beweegbare kering kies je bewust voor veiligheid én behoud van scheepvaart + natuur."
    },
    {
      id: "vwo-2025-tv2-vr35",
      isVoorbeeld: false,
      jaar: 2025,
      tijdvak: "Tijdvak 2",
      opgaveTitel: "Opgave 8 · Stormvloedkeringen in Nederland",
      vraagnummer: 35,
      domein: "Leefomgeving",
      subdomein: "E · Leefomgeving",
      punten: 2,
      vraagtype: "Noem",
      examenwerkwoord: "Geef",
      context: "Gebruik bron 17 en het kaartenkatern. De Afsluitdijk blijft na de renovatie een gesloten dam met sluizen.",
      vraagtekst: "Geef twee redenen waarom de Afsluitdijk een gesloten dam moet blijven.",
      bronnen: [bron2025tv2("bron17"), kaartenkatern2025tv2("kaart Nederland (p. 9).")],
      checks: { oorzaakGevolg: false, vergelijking: false, bronverwijzing: true },
      kernbegrippen: [
        ["drinkwater", "ijsselmeer", "buffer", "zoetwater"],
        ["verzilting", "tegengaan", "laag nederland"]
      ],
      formuleerhint: "Waarom is het cruciaal dat het IJsselmeer zoet blijft in plaats van zout/brak zeewater binnen te laten?",
      scorepunten: [
        { punten: 1, beschrijving: "Het IJsselmeer is een belangrijke nationale drinkwaterbuffer (zoetwatervoorraad)." },
        { punten: 1, beschrijving: "Het zoete water helpt verzilting in Laag-Nederland / rond het IJsselmeer tegen te gaan." }
      ],
      modelantwoord:
        "1. Het IJsselmeer vormt een belangrijke nationale [[drinkwaterbuffer]] / zoetwatervoorraad.\n2. Het zoete water gaat [[verzilting]] in Laag-Nederland en rond het IJsselmeer tegen.",
      examentip: "Noem precies twee functies van het zoete IJsselmeer."
    }
  ];
})();
