/**
 * ============================================================================
 * VWO Aardrijkskunde Eindexamentrainer — Databestand (data/examens.js)
 * ============================================================================
 *
 * FASE 2 (huidige staat):
 * Bevat alle officiële vragen van het Centraal Examen Aardrijkskunde VWO 2026:
 * - Tijdvak 1 (VW-0131-a-26-1): 33 vragen, 68 punten (incl. CvTE-aanvulling
 *   vraag 21a en letterlijke bronteksten uit het Bronnenboekje).
 * - Tijdvak 2 (VW-0131-a-26-2): 34 vragen, 66 punten (8 opgaven, met zuivere
 *   bronverwijzingen naar Bronnenboekje en Kaartenkatern 2026 tijdvak 2).
 * Totaal: 67 officiële CE-vragen, 134 punten.
 *
 * Opmerking:
 * - Dit bestand wordt geladen via <script src="./data/examens.js"></script>,
 *   zodat de app zowel lokaal via file:// als op GitHub Pages zonder CORS-fouten werkt.
 * - Optionele uitgesneden bronafbeeldingen kunnen later in ./bronnen/ geplaatst
 *   en per bron eenmalig hieronder bij `BRONNEN_2026_TV1` gekoppeld worden via
 *   `afbeelding: "./bronnen/2026-tv1-bronX.png"`.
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
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 3) — foto van de finish in Central Park (Manhattan) met op de achtergrond de wolkenkrabbers van New York."
    },
    bron3: {
      titel: "Bron 3 · Leefgebied van de Sami",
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
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 5) — foto's: 4a 'Rendieren van de sami in de herfst, Zweden' (sneeuwvrije toendra) en 4b 'Hondensledetocht in de winter, Zweden' (sneeuwbedekking)."
    },
    bron5: {
      titel: "Bron 5 · IJzerertsmijn van Kiruna",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 6) — tekst, overzichtskaart 'Spoorlijn Narvik Kiruna Luleå' en dwarsdoorsnede 'Winning van de Kiruna-ertsen' (open mijn tot 1965, schachten daarna).",
      tekstLabel: "Lees brontekst (Bron 5)",
      tekst:
        "In het noorden van Zweeds Lapland liggen de Kiruna-ertsen. Dit ijzerertslichaam is 4 kilometer lang, 80 meter breed en 2 kilometer diep. Het ijzererts werd zo’n 1,6 miljard jaar geleden gevormd door vulkanische activiteit. In 1898 werd begonnen met het winnen van ijzererts in een open mijn. Vanaf 1965 zijn schachten gegraven om het ijzererts naar boven te halen. Om het ijzererts te exporteren, werd een spoorlijn naar Luleå en het Noorse Narvik aangelegd."
    },
    bron6: {
      titel: "Bron 6 · Zeldzame aardmetalen in het leefgebied van de Sami",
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
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 8) — kaart met plaatgrenzen nabij Zuid-Azië en locaties a, b en c."
    },
    bron8: {
      titel: "Bron 8 · Beweging van de Indische plaat",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 8) — kaart met posities van de Indische plaat 70, 55, 38 en 10 miljoen jaar geleden."
    },
    bron9: {
      titel: "Bron 9 · De Mount Everest",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 9) — tekst over kalksteen met fossielen op de top en de Yellow Band uit marmer eronder.",
      tekstLabel: "Lees brontekst (Bron 9)",
      tekst:
        "De Mount Everest is met 8.849 meter de hoogste berg op aarde. De Mount Everest ligt in het noordoosten van Nepal op de grens met China. De top van de Mount Everest bestaat uit kalksteen. In het kalksteen worden fossielen gevonden die tot 400 miljoen jaar oud zijn. De geologische laag eronder, de Yellow Band, bestaat uit marmer."
    },
    bron10: {
      titel: "Bron 10 · Dwarsdoorsnede van de Mount Everest en omgeving",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 9) — foto/schets en geologische dwarsdoorsnede van Lhotse-Nuptse, Mount Everest, Changtse en Changzheng."
    },
    bron11: {
      titel: "Bron 11 · Natuurkundige overzichtskaart Peru",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 10) — hoogtekaart met Iquitos, Pacaya-Samiria-reservaat, Ucayali, Trujillo, Lima, Cusco, Arequipa en de Andes."
    },
    bron12: {
      titel: "Bron 12 · Klimaatdiagrammen van vier plaatsen uit bron 11",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 11) — vier klimaatdiagrammen (a, b, c en d) behorend bij Arequipa, Cusco, Iquitos en Trujillo."
    },
    bron13: {
      titel: "Bron 13 · Zuid-Amerika, temperatuur en neerslag",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 12) — kaarten van temperatuur en neerslag in Zuid-Amerika in januari en juli."
    },
    bron14: {
      titel: "Bron 14 · Het Pacaya-Samiria-reservaat",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 13) — tekst en satellietbeeld van de rivieren Marañon en Ucayali.",
      tekstLabel: "Lees brontekst (Bron 14)",
      tekst:
        "Het Pacaya-Samiria-reservaat ligt ten zuidwesten van Iquitos (zie bron 11). Het reservaat ligt tussen de rivieren Marañon en Ucayali. Waar deze rivieren samenkomen, stroomt het water verder als de Amazone."
    },
    bron15: {
      titel: "Bron 15 · Miljoenen Venezolanen gaan naar het buitenland",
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
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 15) — kaart met aantallen Venezolaanse migranten per land in Latijns-Amerika."
    },
    bron17: {
      titel: "Bron 17 · Bebouwing op het strand",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 16) — foto van strandhuisjes direct voor de zeereep/duinen."
    },
    bron18: {
      titel: "Bron 18 · Het westelijk deel van Schouwen-Duiveland",
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 16) — kaart met Brouwersdam, Grevelingenmeer, Renesse, Burgh-Haamstede, Roggenplaat en Oosterscheldekering."
    },
    bron19: {
      titel: "Bron 19 · Levensverwachting in Utrecht",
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
      omschrijving:
        "Bronnenboekje 2026 TV1 (p. 18) — luchtfoto van de grens tussen Overvecht-Zuid (wijk Overvecht) en Tuindorp (wijk Noordoost)."
    },
    bron21: {
      titel: "Bron 21 · De stad als gezonde leefomgeving",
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
      omschrijving: "Pak het officiële Kaartenkatern 2026 tijdvak 1 erbij — " + toelichting
    };
  }

  const BRONNEN_2026_TV2 = {
    bron1: {
      titel: "Bron 1 · Territoriale en internationale wateren",
      omschrijving:
        "Pak bron 1 uit het Bronnenboekje 2026 tijdvak 2 erbij (territoriale en internationale wateren, regelgeving en VN-verdrag 2023)."
    },
    bron2: {
      titel: "Bron 2 · Exclusieve economische zones (EEZ)",
      omschrijving:
        "Pak bron 2 uit het Bronnenboekje 2026 tijdvak 2 erbij (overzicht van territoriale wateren en exclusieve economische zones, o.a. rond de Spratly-eilanden)."
    },
    bron3: {
      titel: "Bron 3 · Productieketen van zonnepanelen",
      omschrijving:
        "Pak bron 3 uit het Bronnenboekje 2026 tijdvak 2 erbij (stappen in de productieketen van zonnepanelen: polysilicium/siliciumstaven, wafers, zonnecellen en assemblage)."
    },
    bron4: {
      titel: "Bron 4 · Mondiale spreiding productie van zonnepanelen",
      omschrijving:
        "Pak bron 4 uit het Bronnenboekje 2026 tijdvak 2 erbij (gegevens over de productie en vraag naar zonnepanelen vanaf 2010)."
    },
    bron5: {
      titel: "Bron 5 · Vulkaanuitbarstingen op Reykjanes",
      omschrijving:
        "Pak bron 5 uit het Bronnenboekje 2026 tijdvak 2 erbij (foto van vulkaantoerisme bij de uitbarstingen op het schiereiland Reykjanes, IJsland)."
    },
    bron6: {
      titel: "Bron 6 · Kaart schiereiland Reykjanes",
      omschrijving:
        "Pak bron 6 uit het Bronnenboekje 2026 tijdvak 2 erbij (kaart van het schiereiland Reykjanes met geomorfologische verschijnselen en monitoring)."
    },
    bron7: {
      titel: "Bron 7 · De Illhorn, Illgraben en Illbach",
      omschrijving:
        "Pak bron 7 uit het Bronnenboekje 2026 tijdvak 2 erbij (de hellingen en dalen van de Illgraben en Illbach bij de Illhorn in Zwitserland)."
    },
    bron8: {
      titel: "Bron 8 · Het Rhônedal",
      omschrijving:
        "Pak bron 8 uit het Bronnenboekje 2026 tijdvak 2 erbij (kaart van de loop van de Rhône van Zwitserland naar Frankrijk)."
    },
    bron9: {
      titel: "Bron 9 · Gletsjers in Patagonië / Perito Moreno",
      omschrijving:
        "Pak bron 9 uit het Bronnenboekje 2026 tijdvak 2 erbij (de gletsjers in Patagonië en de Perito Moreno-gletsjer)."
    },
    bron10: {
      titel: "Bron 10 · De Perito Moreno-gletsjer, Lago Argentino en Brazo Rico",
      omschrijving:
        "Pak bron 10 uit het Bronnenboekje 2026 tijdvak 2 erbij (kaart/overzicht van de Perito Moreno-gletsjer, Lago Argentino, Brazo Rico en omliggende gletsjermeren)."
    },
    bron11: {
      titel: "Bron 11 · Laguna de Los Témpanos en gletsjermeren",
      omschrijving:
        "Pak bron 11 uit het Bronnenboekje 2026 tijdvak 2 erbij (meren en afzettingen in de Andes / Patagonië)."
    },
    bron12: {
      titel: "Bron 12 · Herkomst van de bevolking in vier Zuid-Amerikaanse landen",
      omschrijving:
        "Pak bron 12 uit het Bronnenboekje 2026 tijdvak 2 erbij (diagrammen/gegevens a t/m d over de herkomst van de bevolking in Argentinië, Bolivia, Brazilië en Peru)."
    },
    bron13: {
      titel: "Bron 13 · Ontwikkeling werkgelegenheid en beleid in Argentinië",
      omschrijving:
        "Pak bron 13 uit het Bronnenboekje 2026 tijdvak 2 erbij (gegevens over het politieke beleid en de werkgelegenheid in de secundaire sector in Argentinië rond en na 1970)."
    },
    bron14: {
      titel: "Bron 14 · Exportpakket van Argentinië",
      omschrijving:
        "Pak bron 14 uit het Bronnenboekje 2026 tijdvak 2 erbij (samenstelling van het exportpakket van Argentinië)."
    },
    bron15: {
      titel: "Bron 15 · Samenwerkingsverbanden tussen gemeenten in Nederland",
      omschrijving:
        "Pak bron 15 uit het Bronnenboekje 2026 tijdvak 2 erbij (kaart van gemeentelijke samenwerkingsverbanden in Nederland, o.a. in de Randstad, Noord-Brabant en Drenthe)."
    },
    bron16: {
      titel: "Bron 16 · Nationaal Park Zuid-Kennemerland",
      omschrijving:
        "Pak bron 16 uit het Bronnenboekje 2026 tijdvak 2 erbij (kaart/overzicht van kustbeheer, slufters en windsleuven in Nationaal Park Zuid-Kennemerland)."
    },
    bron17: {
      titel: "Bron 17 · Resultaten windsleuven Nationaal Park Zuid-Kennemerland",
      omschrijving:
        "Pak bron 17 uit het Bronnenboekje 2026 tijdvak 2 erbij (gegevens/kaartbeeld van de effecten van de windsleuven in Nationaal Park Zuid-Kennemerland)."
    }
  };

  function bron2026tv2(key, overrides) {
    return Object.assign({}, BRONNEN_2026_TV2[key], overrides || {});
  }

  function kaartenkatern2026tv2(toelichting) {
    return {
      titel: "Kaartenkatern 2026 TV2",
      omschrijving: "Pak het officiële Kaartenkatern 2026 tijdvak 2 erbij — " + toelichting
    };
  }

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
    }
  ];
})();
