/**
 * ============================================================================
 * VWO Aardrijkskunde Eindexamentrainer — Applicatielogica (app.js)
 * ============================================================================
 *
 * 100% client-side vanilla JavaScript (geen build-stap, geen fetch/CORS,
 * geen backend, geen API-sleutels). Werkt direct via file:// én GitHub Pages.
 */
(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // Constanten & didactische referentiedata
  // --------------------------------------------------------------------------
  const STORAGE_KEY = "vwo_ak_examentrainer_progress_v1";
  const CLASS_CODE_STORAGE_KEY = "vwo_ak_ai_classcode_v1";
  // Optie 1 — AI-coach & AI-nakijkhulp via Cloudflare Worker + Google Gemini API.
  // Vul na het aanmaken van de Worker (zie ./cloudflare-worker/README-AI-SETUP.md)
  // hieronder de Worker-URL in (bijv. "https://ak-oudf-examentrainer-ai.jouwnaam.workers.dev").
  const AI_CONFIG = {
    endpoint: "https://bitter-base-f8b4.oudf.workers.dev",
    requireClassCode: false
  };
  const DOMEINEN = ["Wereld", "Aarde", "Gebieden", "Leefomgeving"];
  const VRAAGTYPEN = [
    "Verklaar / Leg uit",
    "Beredeneer",
    "Vergelijk",
    "Beschrijf",
    "Toon aan",
    "Noem"
  ];

  const CAUSE_EFFECT_SIGNALS = [
    "doordat",
    "waardoor",
    "hierdoor",
    "daardoor",
    "omdat",
    "leidt tot",
    "leidde tot",
    "leiden tot",
    "wat leidt tot",
    "als gevolg van",
    "als gevolg hiervan",
    "ten gevolge van",
    "dus",
    "zodat",
    "zorgt ervoor dat",
    "zorgt voor",
    "veroorzaakt",
    "vanwege",
    "hieruit volgt"
  ];

  const COMPARISON_SIGNALS = [
    "terwijl",
    "daarentegen",
    "hoger dan",
    "lager dan",
    "meer dan",
    "minder dan",
    "groter dan",
    "kleiner dan",
    "sterker dan",
    "zwakker dan",
    "in tegenstelling tot",
    "vergeleken met",
    "ten opzichte van",
    "anders dan",
    "aan de ene kant",
    "aan de andere kant",
    "echter",
    "maar",
    "tegenover",
    "verschilt"
  ];

  const SOURCE_SIGNALS = [
    "bron",
    "kaart",
    "grafiek",
    "tabel",
    "figuur",
    "atlas",
    "afbeelding",
    "diagram",
    "foto",
    "satelliet"
  ];

  const VERB_GUIDE = {
    "Verklaar / Leg uit": {
      title: "Verklaar / Leg uit (ook: Geef aan waarom)",
      expect:
        "Pas het verklarend principe toe (Syllabus CE 2025): geef een volledige oorzaak-gevolgredenering (oorzaak → mechanisme/proces → gevolg). Sla geen logische tussenstap over en gebruik de juiste vakbegrippen.",
      signals: "Handige signaalwoorden: doordat, waardoor, hierdoor, omdat, leidt tot, als gevolg van.",
      example:
        "Voorbeeld: 'Doordat het zand door strandbebouwing minder goed naar het duingebied kan waaien, kunnen de duinen minder goed aangroeien.'"
    },
    Beredeneer: {
      title: "Beredeneer",
      expect:
        "Verbind meerdere logische stappen of argumenten vanuit vakkennis en bronnen tot een onderbouwde conclusie (vaak een keten of wisselwerking).",
      signals: "Handige signaalwoorden: doordat, hierdoor, wat leidt tot, dus, zodat, hieruit volgt.",
      example:
        "Voorbeeld: 'Binnen geherstructureerde wijken worden verschillende woningtypes gebouwd, zodat sociaal-economische verschillen op straatniveau bij een analyse op wijkniveau niet zichtbaar worden.'"
    },
    Vergelijk: {
      title: "Vergelijk",
      expect:
        "Zet overeenkomsten en/of verschillen tussen twee of meer gebieden, steden of situaties expliciet en direct tegenover elkaar op het gevraagde kenmerk.",
      signals: "Handige signaalwoorden: terwijl, daarentegen, hoger dan, lager dan, meer dan, in tegenstelling tot.",
      example:
        "Voorbeeld: 'New York vervult een mondiale functie op economisch, sociaal-cultureel én politiek vlak, terwijl Los Angeles dat op economisch en sociaal-cultureel vlak doet en Washington DC alleen politiek.'"
    },
    Beschrijf: {
      title: "Beschrijf",
      expect:
        "Geef feitelijk en nauwkeurig weer wat je in de bron ziet (patroon, richting, verandering) óf beschrijf een proces zorgvuldig in de gevraagde stappen (bijv. 'in drie stappen').",
      signals: "Handig: volg de gevraagde begin- en eindstap precies en gebruik concrete gebiedsnamen, waarden of processen.",
      example:
        "Voorbeeld: '1. Kalkhoudende sedimenten hopen zich op de oceaanbodem op. 2. Ze worden samengedrukt tot kalksteen. 3. Door hoge druk/temperatuur verandert dit in marmer.'"
    },
    "Toon aan": {
      title: "Toon aan",
      expect:
        "Lever bewijs voor een stelling of verband met een concreet gegeven, klimaat-/kaartfactor of waarneming uit de bron(nen) en koppel dit direct aan de gevraagde conclusie.",
      signals: "Handig: verwijs expliciet naar de bron en laat elke stap van het bewijs zien.",
      example:
        "Voorbeeld: 'Uit bron 6 blijkt dat winbare zeldzame aardmetalen ontstaan door langdurige chemische verwering, en chemische verwering treedt alleen op in een warm en vochtig klimaat.'"
    },
    Noem: {
      title: "Noem (ook: Geef / Noteer)",
      expect:
        "Geef kort en precies het gevraagde feit, kenmerk, begrip, juiste volgorde of letter-begripkoppeling. Een uitgebreide uitleg is niet nodig en kost alleen tijd.",
      signals: "Tip: beantwoord exact het gevraagde aantal (bijv. twee redenen). Meer noemen levert geen extra punten op.",
      example:
        "Voorbeeld: 'Volgorde van oud naar jong: c - b - a.'"
    }
  };

  const SYLLABUS_METHODS = [
    {
      title: "1. Zoomen (schaalniveaus)",
      expect:
        "Schakel bewust tussen lokaal, regionaal, nationaal, continentaal en mondiaal schaalniveau. Een verschijnsel kan op het ene schaalniveau een heel ander beeld geven dan op het andere.",
      signals: "Voorbeeld uit CE 2026 TV1: wijk- vs. straatniveau in Utrecht (vraag 33) of boven- vs. benedenloop van de Ucayali (vraag 19).",
      example: "Checkvraag: Op welk schaalniveau speelt mijn antwoord en moet ik uitzoomen of inzoomen?"
    },
    {
      title: "2. Verbinden (ruimtelijke relaties)",
      expect:
        "Onderzoek hoe gebieden met elkaar samenhangen via natuurlijke of menselijke stromen (zoals wind, zeestromen, grondstoffen, handel of migratie).",
      signals: "Voorbeeld uit CE 2026 TV1: de warme zeestroom voor de Noorse kust (vraag 9) of de Pan-American Highway bij migratie (vraag 23).",
      example: "Checkvraag: Welke invloed van buiten het gebied bepaalt de situatie in dit gebied?"
    },
    {
      title: "3. Dimensies toepassen",
      expect:
        "Onderscheid de fysische (natuur), economische, sociaal-culturele, politieke en demografische dimensie. Gebruik altijd exact de dimensie die in de vraag staat.",
      signals: "Voorbeeld uit CE 2026 TV1: dimensie natuur bij de toendra (vraag 7) of economische vs. politieke dimensie bij Venezuela (vraag 22).",
      example: "Checkvraag: Past mijn argument écht bij de gevraagde dimensie?"
    },
    {
      title: "4. Veranderen in de tijd",
      expect:
        "Volg geologische, klimatologische of sociaal-economische ontwikkelingen in logische chronologische stappen door de tijd.",
      signals: "Voorbeeld uit CE 2026 TV1: het ontstaan van marmer (vraag 15), fossiele energiebronnen (vraag 18) of veranderingen na aanleg van de Brouwersdam (vraag 28).",
      example: "Checkvraag: Begin ik bij de juiste startfase en klopt de volgorde van processen?"
    },
    {
      title: "5. Actoren, belangen & concurrentiestrijd",
      expect:
        "Benoem de verschillende betrokken actoren, koppel elk aan een belang vanuit een duidelijke dimensie en laat zien op welk schaalniveau dat belang speelt.",
      signals: "Voorbeeld uit CE 2026 TV1: de Sami tegenover mijnbouwbedrijven en de overheid in Lapland (vraag 12).",
      example: "Checkvraag: Heb ik zowel meerdere actoren, hun dimensies als de schaalniveaus benoemd?"
    },
    {
      title: "6. Verklarend principe (oorzaak → mechanisme → gevolg)",
      expect:
        "Een verklaring of redenering is pas volledig wanneer oorzaak, onderliggend proces/mechanisme en eindgevolg zonder sprongen aan elkaar gekoppeld zijn.",
      signals: "Signaalwoorden: doordat, waardoor, hierdoor, zodat, als gevolg van, dus.",
      example: "Checkvraag: Kan iemand zonder voorkennis elke stap in mijn zin volgen?"
    }
  ];

  const GOLDEN_RULES = [
    {
      title: "1. Maak je oorzaak-gevolgketen expliciet",
      text: "Laat bij 'verklaar', 'leg uit' en 'beredeneer' zien welke stap uit de vorige volgt met signaalwoorden als doordat, waardoor en hierdoor.",
      bad: "Fout: 'De stad groeit. Er is meer piekafvoer.'",
      good: "Goed: 'Doordat de stad verhard raakt, infiltreert minder water, waardoor de piekafvoer stijgt.'"
    },
    {
      title: "2. Gebruik het juiste geografische vakbegrip",
      text: "Vervang alledaagse omschrijvingen door het exacte examenbegrip (bijv. infiltratie, vertragingstijd, grijze druk, albedo, tertiaire sector).",
      bad: "Fout: 'Het water zakt niet weg in de grond en de spiegel wordt korter.'",
      good: "Goed: 'Er vindt minder infiltratie plaats, waardoor de vertragingstijd afneemt.'"
    },
    {
      title: "3. Noem bij 'vergelijk' altijd álle kanten",
      text: "Een halve vergelijking levert op het CE vrijwel nooit een volledig punt op. Koppel beide gebieden of situaties direct met 'terwijl' of 'hoger dan'.",
      bad: "Fout: 'In Duitsland werken veel mensen in de diensten.'",
      good: "Goed: 'In Duitsland is de tertiaire sector dominant, terwijl in Kenia de primaire sector het grootst is.'"
    },
    {
      title: "4. Werk met concrete gegevens uit de bron",
      text: "Als de vraag verwijst naar een bron, kaart, grafiek of tabel, moet je een concreet gegeven, patroon of cijfer uit die bron verwerken.",
      bad: "Fout: 'Volgens de grafiek verandert het klimaat duidelijk.'",
      good: "Goed: 'Volgens bron 1 daalt het zee-ijsoppervlak sterk in de nazomer, waardoor het albedo afneemt.'"
    },
    {
      title: "5. Schrijf bondig: geen 'schot hagel'",
      text: "Meer opschrijven dan gevraagd levert geen extra punten op en verhoogt de kans op een tegenstrijdigheid. Richtlijn: ca. 1–2 scherpe zinnen per punt.",
      bad: "Fout: Een half A4'tje met alle klimaattermen die je kent.",
      good: "Goed: Eén strakke, logische redenering met precies de benodigde tussenstappen."
    },
    {
      title: "6. Volg het examenwerkwoord letterlijk",
      text: "Bij 'noem' geef je een kort begrip; bij 'beschrijf' geef je alleen wat je ziet; bij 'verklaar' of 'beredeneer' geef je ook het waarom en de tussenstappen.",
      bad: "Fout: Bij 'beschrijf het patroon' meteen een lange oorzaak uitleggen zonder het patroon te noemen.",
      good: "Goed: Eerst zelf controleren wat het werkwoord vraagt (na je eerste poging kun je erop klikken voor uitleg)."
    }
  ];

  // --------------------------------------------------------------------------
  // State
  // --------------------------------------------------------------------------
  const allQuestions = Array.isArray(window.EXAMEN_DATA) ? window.EXAMEN_DATA : [];
  const kaartenkaterns =
    window.KAARTENKATERN_DATA && typeof window.KAARTENKATERN_DATA === "object"
      ? window.KAARTENKATERN_DATA
      : {};
  const examenbladLinks =
    window.EXAMENBLAD_LINKS && typeof window.EXAMENBLAD_LINKS === "object"
      ? window.EXAMENBLAD_LINKS
      : {};

  // Automatische detectie van lokale bronnen (./bronnen/):
  // - Lokaal / besloten (met bronnen/): "available" -> ingebouwde viewer
  // - Publiek op GitHub Pages (zonder bronnen/) of ?bronnen=extern: "missing" -> Examenblad.nl fallback
  const localMediaStatus = {};
  const forceExternalMedia = (function () {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("bronnen") === "extern";
    } catch (_) {
      return false;
    }
  })();

  function isLocalMediaMissing(examKey) {
    if (forceExternalMedia) return true;
    return localMediaStatus[examKey] === "missing";
  }

  function refreshCurrentQuestionMedia() {
    const q = getCurrentQuestion();
    if (!q || state.currentView !== "practice") return;
    updateTopbarKaartenkatern(q);
    renderSources(q);
  }

  function probeLocalMedia() {
    Object.keys(kaartenkaterns).forEach(function (examKey) {
      if (forceExternalMedia) {
        localMediaStatus[examKey] = "missing";
        return;
      }
      const kk = kaartenkaterns[examKey];
      if (!kk || !Array.isArray(kk.paginas) || kk.paginas.length === 0) {
        localMediaStatus[examKey] = "missing";
        return;
      }
      localMediaStatus[examKey] = "unknown";
      const probe = new Image();
      probe.onload = function () {
        if (probe.naturalWidth > 0) {
          localMediaStatus[examKey] = "available";
        } else {
          localMediaStatus[examKey] = "missing";
          refreshCurrentQuestionMedia();
        }
      };
      probe.onerror = function () {
        localMediaStatus[examKey] = "missing";
        refreshCurrentQuestionMedia();
      };
      probe.src = kk.paginas[0].afbeelding;
    });
  }

  const viewerState = {
    items: [],
    index: 0,
    zoom: 0, // 0 = passend, anders schaalfactor t.o.v. viewportbreedte (bijv. 1.5, 2.0, 2.5, 3.0)
    baseTitle: "",
    isDragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartY: 0,
    scrollStartLeft: 0,
    scrollStartTop: 0
  };
  const ZOOM_STEPS = [0, 1.5, 2.0, 2.5, 3.0];

  const state = {
    progress: loadProgress(),
    currentView: "start",
    filters: {
      domein: "alles",
      vraagtype: "alles",
      jaarTijdvak: "alles",
      status: "alles",
      punten: "alles",
      search: "",
      opgaveKey: "",
      mode: "random"
    },
    progressFilters: {
      search: "",
      status: "alles",
      domein: "alles"
    },
    allAccordionsExpanded: false,
    sessionQueue: [],
    sessionIndex: 0,
    sessionResults: [], // { sessionIndex, question, score, maxPunten, gaveUp }
    currentStep: 1,
    draft: {
      firstAnswer: "",
      revisedAnswer: "",
      analysis: null,
      checkedIndices: [],
      gaveUp: false,
      scoreSaved: false,
      activeSourceTab: 0,
      selfChecks: [],
      aiCoach: null,
      aiCoachForAnswer: "",
      aiGrade: null,
      aiGradeForAnswer: "",
      aiBusy: false,
      needsClassCode: Boolean(AI_CONFIG.requireClassCode)
    },
    lastFocusedElement: null
  };

  const FRIENDLY_AI_NETWORK_ERROR =
    "De AI-hulp is op dit moment niet bereikbaar (bijvoorbeeld doordat je offline bent of door een school-/netwerkfilter). Gebruik gewoon de automatische formuleercheck en het correctievoorschrift hieronder.";

  function formatFriendlyAiError(err, fallbackMsg) {
    const raw = err && err.message ? String(err.message) : "";
    const low = raw.toLowerCase();
    if (
      !raw ||
      low.includes("failed to fetch") ||
      low.includes("networkerror") ||
      low.includes("load failed") ||
      low.includes("cors") ||
      low.includes("abort") ||
      low.includes("fetch")
    ) {
      return FRIENDLY_AI_NETWORK_ERROR;
    }
    return raw || fallbackMsg || FRIENDLY_AI_NETWORK_ERROR;
  }

  // --------------------------------------------------------------------------
  // Helpers voor tekst, opslag en veilige DOM-opbouw
  // --------------------------------------------------------------------------
  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {
      // Negeer opslagfouten (bijv. privévenster zonder localStorage)
    }
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\p{L}\p{N}\s%-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function countWords(str) {
    const trimmed = String(str || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function containsTerm(normalizedHaystack, rawTerm) {
    const term = normalizeText(rawTerm);
    if (!term) return false;
    // Gebruik woordgrenzen voor losse korte woorden zodat bijv. "dus" niet matcht in "industrie"
    if (!term.includes(" ") && term.length <= 5) {
      const re = new RegExp("(^|\\s|-)" + escapeRegExp(term) + "($|\\s|-)", "i");
      return re.test(normalizedHaystack);
    }
    return normalizedHaystack.includes(term);
  }

  function findMatchedSignals(text, signalList) {
    const norm = normalizeText(text);
    const hits = [];
    for (let i = 0; i < signalList.length; i++) {
      if (containsTerm(norm, signalList[i])) {
        hits.push(signalList[i]);
      }
    }
    return hits;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function formatYearTerm(q) {
    return q.jaar + " · " + q.tijdvak;
  }

  function getVerbKey(q) {
    if (VERB_GUIDE[q.vraagtype]) return q.vraagtype;
    const w = normalizeText(q.examenwerkwoord || "");
    if (w.includes("verklaar") || w.includes("leg uit")) return "Verklaar / Leg uit";
    if (w.includes("beredeneer")) return "Beredeneer";
    if (w.includes("vergelijk")) return "Vergelijk";
    if (w.includes("beschrijf")) return "Beschrijf";
    if (w.includes("toon aan")) return "Toon aan";
    if (w.includes("noem") || w.includes("geef") || w.includes("noteer")) return "Noem";
    return "Verklaar / Leg uit";
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function scoreBadgeClass(score, maxPunten) {
    if (!maxPunten) return "badge";
    const ratio = score / maxPunten;
    if (ratio >= 0.8) return "badge badge-score-ok";
    if (ratio >= 0.45) return "badge badge-score-mid";
    return "badge badge-score-low";
  }

  function getLengthTargetText(q) {
    if (q.vraagtype === "Noem") {
      return "Richtlijn: kort en precies per gevraagd punt.";
    }
    const minW = q.punten === 1 ? 8 : q.punten * 10;
    const maxW = q.punten === 1 ? 45 : Math.min(130, q.punten * 40);
    return "Richtlijn voor " + q.punten + " pt: ca. " + minW + "–" + maxW + " woorden.";
  }

  // --------------------------------------------------------------------------
  // Lokale formuleeranalyse (anti-spoiler: verklapt geen ontbrekende begrippen)
  // --------------------------------------------------------------------------
  function analyzeAnswer(q, text) {
    const words = countWords(text);
    const norm = normalizeText(text);
    const checks = q.checks || {};
    const items = [];

    const checkCauseEffect =
      typeof checks.oorzaakGevolg === "boolean"
        ? checks.oorzaakGevolg
        : q.vraagtype === "Verklaar / Leg uit" || q.vraagtype === "Beredeneer";

    const checkComparison =
      typeof checks.vergelijking === "boolean"
        ? checks.vergelijking
        : q.vraagtype === "Vergelijk";

    const checkSource = Boolean(checks.bronverwijzing);

    // 1. Oorzaak-gevolgcheck
    if (checkCauseEffect) {
      const found = findMatchedSignals(text, CAUSE_EFFECT_SIGNALS);
      if (found.length > 0) {
        const preview = found.slice(0, 3).join(", ");
        items.push({
          status: "ok",
          title: "Oorzaak-gevolgstructuur herkend",
          message:
            "Goed! Je gebruikt signaalwoorden (" +
            preview +
            "). Controleer nog wel of er geen tussenstap ontbreekt in je redenering."
        });
      } else {
        items.push({
          status: "warn",
          title: "Oorzaak-gevolgcheck: maak je redeneerketen expliciet",
          message:
            "Je gebruikt nog geen duidelijke oorzaak-gevolgwoorden (zoals doordat, waardoor, hierdoor, omdat, leidt tot, als gevolg van, dus of zodat). Laat expliciet zien hoe de ene stap tot de volgende leidt."
        });
      }
    }

    // 2. Vergelijkingscheck
    if (checkComparison) {
      const found = findMatchedSignals(text, COMPARISON_SIGNALS);
      if (found.length > 0) {
        const preview = found.slice(0, 3).join(", ");
        items.push({
          status: "ok",
          title: "Vergelijkingswoorden herkend",
          message:
            "Goed! Je gebruikt vergelijkende taal (" +
            preview +
            "). Controleer of je voor élk gevraagd kenmerk beide gebieden of situaties expliciet benoemt."
        });
      } else {
        items.push({
          status: "warn",
          title: "Vergelijkingscheck: zet beide situaties direct naast elkaar",
          message:
            "Je mist vergelijkingswoorden (zoals terwijl, daarentegen, hoger dan, lager dan, meer dan, minder dan of in tegenstelling tot). Benoem beide gebieden/situaties expliciet in je antwoord."
        });
      }
    }

    // 3. Kernbegrippencheck (zonder spoiler van ontbrekende begrippen!)
    if (Array.isArray(q.kernbegrippen) && q.kernbegrippen.length > 0) {
      let hitCount = 0;
      const totalGroups = q.kernbegrippen.length;
      q.kernbegrippen.forEach(function (synonymGroup) {
        if (Array.isArray(synonymGroup)) {
          const matched = synonymGroup.some(function (syn) {
            return containsTerm(norm, syn);
          });
          if (matched) hitCount++;
        }
      });

      if (hitCount === totalGroups) {
        items.push({
          status: "ok",
          title: "Inhoudelijke kernpunten: " + hitCount + " van de " + totalGroups + " geraakt",
          message:
            "Alle verwachte inhoudelijke bouwstenen lijken in je antwoord terug te komen. Check nog op precisie, formulering en eventueel een ontbrekend verband."
        });
      } else if (hitCount > 0) {
        items.push({
          status: "warn",
          title: "Inhoudelijke kernpunten: " + hitCount + " van de " + totalGroups + " geraakt",
          message:
            "Je raakt " +
            hitCount +
            " van de " +
            totalGroups +
            " verwachte inhoudelijke kernpunten — check of je geen tussenstap, vakbegrip of deelaspect overslaat."
        });
      } else {
        items.push({
          status: "warn",
          title: "Inhoudelijke kernpunten: 0 van de " + totalGroups + " geraakt",
          message:
            "De verwachte geografische kernbegrippen komen nog niet duidelijk terug. Lees de vraag en bron opnieuw en probeer het relevante vakbegrip expliciet te noemen."
        });
      }
    }

    // 4. Lengte- en bondigheidscheck
    const minWords = q.vraagtype === "Noem" ? 1 : q.punten === 1 ? 6 : q.punten * 7;
    const maxWords =
      q.vraagtype === "Noem"
        ? q.punten * 25 + 20
        : Math.max(50, q.punten * 42);

    if (words < minWords) {
      items.push({
        status: "warn",
        title: "Lengtecheck: erg kort (" + words + " woorden)",
        message:
          "Voor een " +
          q.punten +
          "-puntsvraag is dit aan de korte kant. Controleer of je de gevraagde tussenstappen en context wel volledig hebt opgeschreven."
      });
    } else if (words > maxWords) {
      items.push({
        status: "warn",
        title: "Bondigheidscheck: risico op 'schot hagel' (" + words + " woorden)",
        message:
          "Je antwoord is vrij lang voor een " +
          q.punten +
          "-puntsvraag. Probeer het kernachtiger te formuleren zonder herhaling of overbodige zijsporen."
      });
    } else {
      items.push({
        status: "ok",
        title: "Lengtecheck: mooie omvang (" + words + " woorden)",
        message:
          "De lengte past goed bij een " +
          q.punten +
          "-puntsvraag. Focus in de herschrijfronde op scherpe formulering."
      });
    }

    // 5. Bronverwijzingscheck
    if (checkSource) {
      const hasSourceWord = findMatchedSignals(text, SOURCE_SIGNALS).length > 0;
      const hasNumber = /\d/.test(text);
      if (hasSourceWord || hasNumber) {
        items.push({
          status: "info",
          title: "Brongebruik gedetecteerd",
          message:
            "Je verwijst naar een bron of gebruikt concrete getallen/gegevens. Check nog of het genoemde gegeven direct jouw redenering ondersteunt."
        });
      } else {
        items.push({
          status: "info",
          title: "Tip: verwerk een concreet gegeven uit de bron",
          message:
            "De vraag verwijst naar een bron. Noem waar mogelijk kort de bron of een concreet gegeven/waarneming uit die bron in je eindantwoord."
        });
      }
    }

    return {
      words: words,
      items: items
    };
  }

  function getSelfCheckQuestions(q) {
    const checks = q.checks || {};
    const list = [];

    if (
      checks.oorzaakGevolg ||
      q.vraagtype === "Verklaar / Leg uit" ||
      q.vraagtype === "Beredeneer"
    ) {
      list.push("Staat elke tussenstap van oorzaak naar gevolg in een logische volgorde?");
    }

    if (checks.vergelijking || q.vraagtype === "Vergelijk") {
      list.push("Heb ik beide gebieden/situaties expliciet benoemd en direct tegenover elkaar gezet?");
    }

    if (q.vraagtype === "Beschrijf") {
      list.push("Beschrijf ik feitelijk het patroon, de richting of de verandering (zonder te blijven hangen in vage termen)?");
    }

    if (q.vraagtype === "Toon aan") {
      list.push("Onderbouw ik mijn conclusie met een concreet gegeven of getal?");
    }

    if (checks.bronverwijzing) {
      list.push("Heb ik een concreet gegeven of waarneming uit de bron verwerkt?");
    }

    list.push("Heb ik de juiste aardrijkskundige vakbegrippen gebruikt en overbodige tekst geschrapt?");
    return list.slice(0, 3);
  }

  // Veilige parser voor [[vakbegrip]] en {{signaalwoord}} in modelantwoord
  function renderModelAnswer(container, text) {
    clearNode(container);
    const tokenRegex = /(\[\[[^\]]+\]\]|\{\{[^}]+\}\})/g;
    const parts = String(text || "").split(tokenRegex);

    parts.forEach(function (part) {
      if (!part) return;
      if (part.startsWith("[[") && part.endsWith("]]")) {
        container.appendChild(el("span", "hl-concept", part.slice(2, -2)));
      } else if (part.startsWith("{{") && part.endsWith("}}")) {
        container.appendChild(el("span", "hl-signal", part.slice(2, -2)));
      } else {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  // --------------------------------------------------------------------------
  // Filteren & sorteren
  // --------------------------------------------------------------------------
  function getQuestionStatus(q) {
    const entry = state.progress[q.id];
    if (!entry || !entry.attempts) return "unseen";
    const max = Number(entry.maxPunten) || q.punten;
    return Number(entry.lastScore) >= max ? "mastered" : "refresh";
  }

  function getFilteredQuestions() {
    const qNorm = normalizeText(state.filters.search || "");
    return allQuestions.filter(function (q) {
      if (state.filters.domein !== "alles" && q.domein !== state.filters.domein) {
        return false;
      }
      if (state.filters.vraagtype !== "alles" && q.vraagtype !== state.filters.vraagtype) {
        return false;
      }
      if (state.filters.jaarTijdvak !== "alles") {
        const key = q.jaar + "|" + q.tijdvak;
        if (key !== state.filters.jaarTijdvak) return false;
      }
      if (state.filters.status !== "alles" && getQuestionStatus(q) !== state.filters.status) {
        return false;
      }
      if (state.filters.punten !== "alles") {
        const pts = Number(q.punten) || 0;
        if (state.filters.punten === "1" && pts !== 1) return false;
        if (state.filters.punten === "2" && pts !== 2) return false;
        if (state.filters.punten === "3plus" && pts < 3) return false;
      }
      if (qNorm) {
        const hay = normalizeText(
          [q.opgaveTitel, q.context, q.vraagtekst, q.domein, q.subdomein, q.jaar, q.tijdvak, "vraag " + q.vraagnummer].join(" ")
        );
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function getOpgaveKey(q) {
    return q.jaar + "|" + q.tijdvak + "|" + q.opgaveTitel;
  }

  function getOpgaveGroups(list) {
    const ordered = sortOrdered(list);
    const map = new Map();
    ordered.forEach(function (q) {
      const key = getOpgaveKey(q);
      if (!map.has(key)) {
        map.set(key, {
          key: key,
          examKey: q.jaar + "|" + q.tijdvak,
          examLabel: q.jaar + " · " + q.tijdvak,
          opgaveTitel: q.opgaveTitel,
          domein: q.domein,
          questions: []
        });
      }
      map.get(key).questions.push(q);
    });
    return Array.from(map.values());
  }

  function populateOpgavePicker(filtered) {
    if (!dom.opgavePickerRow || !dom.filterOpgave) return;
    const showPicker = state.filters.mode === "opgave";
    dom.opgavePickerRow.hidden = !showPicker;
    const groups = getOpgaveGroups(filtered);
    clearNode(dom.filterOpgave);

    if (groups.length === 0) {
      state.filters.opgaveKey = "";
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Geen opgaven binnen deze filters";
      dom.filterOpgave.appendChild(opt);
      dom.filterOpgave.disabled = true;
      return;
    }

    dom.filterOpgave.disabled = false;
    const exists = groups.some(function (g) { return g.key === state.filters.opgaveKey; });
    if (!exists) {
      state.filters.opgaveKey = groups[0].key;
    }
    groups.forEach(function (g) {
      const opt = document.createElement("option");
      opt.value = g.key;
      opt.textContent = g.examLabel + " — " + g.opgaveTitel + " (" + g.questions.length + " vr.)";
      dom.filterOpgave.appendChild(opt);
    });
    dom.filterOpgave.value = state.filters.opgaveKey;
  }

  function getWeakQuestions(list) {
    const source = list || allQuestions;
    return source
      .filter(function (q) {
        const entry = state.progress[q.id];
        return entry && entry.attempts > 0 && entry.lastScore < entry.maxPunten;
      })
      .sort(function (a, b) {
        const ea = state.progress[a.id];
        const eb = state.progress[b.id];
        const ra = ea.maxPunten ? ea.lastScore / ea.maxPunten : 0;
        const rb = eb.maxPunten ? eb.lastScore / eb.maxPunten : 0;
        return ra - rb;
      });
  }

  function sortOrdered(list) {
    return list.slice().sort(function (a, b) {
      if (a.jaar !== b.jaar) return b.jaar - a.jaar;
      if (a.tijdvak !== b.tijdvak) return String(a.tijdvak).localeCompare(String(b.tijdvak));
      return Number(a.vraagnummer) - Number(b.vraagnummer);
    });
  }

  function getSessionPool() {
    const filtered = getFilteredQuestions();
    if (state.filters.mode === "weakest") {
      return getWeakQuestions(filtered);
    }
    if (state.filters.mode === "opgave") {
      if (!state.filters.opgaveKey) return [];
      return sortOrdered(
        filtered.filter(function (q) { return getOpgaveKey(q) === state.filters.opgaveKey; })
      );
    }
    if (state.filters.mode === "ordered") {
      return sortOrdered(filtered);
    }
    return shuffleArray(filtered);
  }

  // --------------------------------------------------------------------------
  // DOM-referenties
  // --------------------------------------------------------------------------
  const dom = {
    phaseBanner: document.getElementById("phaseBanner"),
    phaseBannerText: document.getElementById("phaseBannerText"),

    navStartBtn: document.getElementById("navStartBtn"),
    navProgressBtn: document.getElementById("navProgressBtn"),
    navProgressBadge: document.getElementById("navProgressBadge"),
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    openSpiekkaartBtn: document.getElementById("openSpiekkaartBtn"),
    openSpiekkaartInlineBtn: document.getElementById("openSpiekkaartInlineBtn"),

    views: {
      start: document.getElementById("view-start"),
      practice: document.getElementById("view-practice"),
      progress: document.getElementById("view-progress")
    },

    // Startscherm
    heroPct: document.getElementById("heroPct"),
    heroDone: document.getElementById("heroDone"),
    filterSearch: document.getElementById("filterSearch"),
    filterDomein: document.getElementById("filterDomein"),
    filterVraagtype: document.getElementById("filterVraagtype"),
    filterJaarTijdvak: document.getElementById("filterJaarTijdvak"),
    filterStatus: document.getElementById("filterStatus"),
    filterPunten: document.getElementById("filterPunten"),
    opgavePickerRow: document.getElementById("opgavePickerRow"),
    filterOpgave: document.getElementById("filterOpgave"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    weakestCountText: document.getElementById("weakestCountText"),
    matchSummary: document.getElementById("matchSummary"),
    startSessionBtn: document.getElementById("startSessionBtn"),
    mobileStartBar: document.getElementById("mobileStartBar"),
    mobileStartSessionBtn: document.getElementById("mobileStartSessionBtn"),
    toggleAllGroupsBtn: document.getElementById("toggleAllGroupsBtn"),
    questionList: document.getElementById("questionList"),

    // Oefenscherm
    backToStartBtn: document.getElementById("backToStartBtn"),
    openKaartenkaternTopBtn: document.getElementById("openKaartenkaternTopBtn"),
    openKaartenkaternSourcesBtn: document.getElementById("openKaartenkaternSourcesBtn"),
    prevQuestionTopBtn: document.getElementById("prevQuestionTopBtn"),
    skipQuestionTopBtn: document.getElementById("skipQuestionTopBtn"),
    sessionCounter: document.getElementById("sessionCounter"),
    stepper: document.getElementById("stepper"),
    mobileJumpSourcesWrap: document.getElementById("mobileJumpSourcesWrap"),
    mobileJumpSourcesBtn: document.getElementById("mobileJumpSourcesBtn"),
    questionCard: document.getElementById("questionCard"),
    questionMetaRow: document.getElementById("questionMetaRow"),
    questionTitle: document.getElementById("questionTitle"),
    questionContext: document.getElementById("questionContext"),
    questionPromptText: document.getElementById("questionPromptText"),
    verbBadgeFallback: document.getElementById("verbBadgeFallback"),
    verbTooltip: document.getElementById("verbTooltip"),
    verbTooltipTitle: document.getElementById("verbTooltipTitle"),
    verbTooltipBody: document.getElementById("verbTooltipBody"),
    verbTooltipSignals: document.getElementById("verbTooltipSignals"),
    closeVerbTooltipBtn: document.getElementById("closeVerbTooltipBtn"),
    sourcesBox: document.getElementById("sourcesBox"),
    sourceTabs: document.getElementById("sourceTabs"),
    sourcesList: document.getElementById("sourcesList"),

    stepPanels: {
      1: document.getElementById("step-1"),
      2: document.getElementById("step-2"),
      3: document.getElementById("step-3"),
      4: document.getElementById("step-4"),
      summary: document.getElementById("step-summary")
    },

    // Stap 1
    firstAnswerInput: document.getElementById("firstAnswerInput"),
    firstWordCount: document.getElementById("firstWordCount"),
    firstLengthTarget: document.getElementById("firstLengthTarget"),
    firstAnswerRequirement: document.getElementById("firstAnswerRequirement"),
    toStep2Btn: document.getElementById("toStep2Btn"),

    // Stap 2
    step2FirstAnswerPreview: document.getElementById("step2FirstAnswerPreview"),
    feedbackList: document.getElementById("feedbackList"),
    aiCoachBox: document.getElementById("aiCoachBox"),
    aiCoachModeBadge: document.getElementById("aiCoachModeBadge"),
    aiCoachDesc: document.getElementById("aiCoachDesc"),
    aiCoachCodeRow: document.getElementById("aiCoachCodeRow"),
    aiCoachCodeInput: document.getElementById("aiCoachCodeInput"),
    aiCoachBtn: document.getElementById("aiCoachBtn"),
    aiCoachStatus: document.getElementById("aiCoachStatus"),
    aiCoachResult: document.getElementById("aiCoachResult"),
    toggleHintBtn: document.getElementById("toggleHintBtn"),
    hintContent: document.getElementById("hintContent"),
    hintText: document.getElementById("hintText"),
    selfCheckList: document.getElementById("selfCheckList"),
    backToStep1Btn: document.getElementById("backToStep1Btn"),
    toStep3Btn: document.getElementById("toStep3Btn"),

    // Stap 3
    step3FirstAnswerPreview: document.getElementById("step3FirstAnswerPreview"),
    step3FeedbackSummary: document.getElementById("step3FeedbackSummary"),
    step3AiQuestions: document.getElementById("step3AiQuestions"),
    toggleHintStep3Btn: document.getElementById("toggleHintStep3Btn"),
    hintContentStep3: document.getElementById("hintContentStep3"),
    hintTextStep3: document.getElementById("hintTextStep3"),
    revisedAnswerInput: document.getElementById("revisedAnswerInput"),
    revisedWordCount: document.getElementById("revisedWordCount"),
    revisedLengthTarget: document.getElementById("revisedLengthTarget"),
    giveUpBtn: document.getElementById("giveUpBtn"),
    backToStep2Btn: document.getElementById("backToStep2Btn"),
    toStep4Btn: document.getElementById("toStep4Btn"),

    // Stap 4
    liveScorePill: document.getElementById("liveScorePill"),
    step4IntroDesc: document.getElementById("step4IntroDesc"),
    compareFirstToggle: document.getElementById("compareFirstToggle"),
    step4FinalAnswer: document.getElementById("step4FinalAnswer"),
    step4FirstCompareBox: document.getElementById("step4FirstCompareBox"),
    step4FirstAnswer: document.getElementById("step4FirstAnswer"),
    step4ExamTip: document.getElementById("step4ExamTip"),
    aiGradeBox: document.getElementById("aiGradeBox"),
    aiGradeModeBadge: document.getElementById("aiGradeModeBadge"),
    aiGradeDesc: document.getElementById("aiGradeDesc"),
    aiGradeCodeRow: document.getElementById("aiGradeCodeRow"),
    aiGradeCodeInput: document.getElementById("aiGradeCodeInput"),
    aiGradeBtn: document.getElementById("aiGradeBtn"),
    applyAiScoreBtn: document.getElementById("applyAiScoreBtn"),
    aiGradeStatus: document.getElementById("aiGradeStatus"),
    aiGradeSummary: document.getElementById("aiGradeSummary"),
    rubricAanvulling: document.getElementById("rubricAanvulling"),
    rubricList: document.getElementById("rubricList"),
    step4ModelAnswer: document.getElementById("step4ModelAnswer"),
    backToStep3Btn: document.getElementById("backToStep3Btn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),

    // Samenvatting
    summaryScoreTitle: document.getElementById("summaryScoreTitle"),
    summaryMessage: document.getElementById("summaryMessage"),
    summaryList: document.getElementById("summaryList"),
    summaryWeakBtn: document.getElementById("summaryWeakBtn"),
    summaryProgressBtn: document.getElementById("summaryProgressBtn"),
    summaryHomeBtn: document.getElementById("summaryHomeBtn"),

    // Voortgang
    progTotalPct: document.getElementById("progTotalPct"),
    progTotalPoints: document.getElementById("progTotalPoints"),
    progAttemptedCount: document.getElementById("progAttemptedCount"),
    progRemainingCount: document.getElementById("progRemainingCount"),
    progFocusArea: document.getElementById("progFocusArea"),
    progFocusHint: document.getElementById("progFocusHint"),
    domainBreakdown: document.getElementById("domainBreakdown"),
    typeBreakdown: document.getElementById("typeBreakdown"),
    progressQuestionTable: document.getElementById("progressQuestionTable"),
    progPracticeWeakBtn: document.getElementById("progPracticeWeakBtn"),
    progSearchInput: document.getElementById("progSearchInput"),
    progStatusFilter: document.getElementById("progStatusFilter"),
    progDomainFilter: document.getElementById("progDomainFilter"),
    exportProgressBtn: document.getElementById("exportProgressBtn"),
    importProgressBtn: document.getElementById("importProgressBtn"),
    importProgressInput: document.getElementById("importProgressInput"),
    progressTransferStatus: document.getElementById("progressTransferStatus"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    resetConfirmBox: document.getElementById("resetConfirmBox"),
    confirmResetBtn: document.getElementById("confirmResetBtn"),
    cancelResetBtn: document.getElementById("cancelResetBtn"),

    // Modals
    spiekkaartModal: document.getElementById("spiekkaartModal"),
    spiekkaartRulesList: document.getElementById("spiekkaartRulesList"),
    spiekkaartVerbsList: document.getElementById("spiekkaartVerbsList"),
    spiekkaartMethodsList: document.getElementById("spiekkaartMethodsList"),
    imageModal: document.getElementById("imageModal"),
    imageModalTitle: document.getElementById("imageModalTitle"),
    imageModalToolbar: document.getElementById("imageModalToolbar"),
    imageModalNav: document.getElementById("imageModalNav"),
    imgPrevBtn: document.getElementById("imgPrevBtn"),
    imageModalPageSelect: document.getElementById("imageModalPageSelect"),
    imgNextBtn: document.getElementById("imgNextBtn"),
    imgZoomOutBtn: document.getElementById("imgZoomOutBtn"),
    imgZoomLevel: document.getElementById("imgZoomLevel"),
    imgZoomInBtn: document.getElementById("imgZoomInBtn"),
    imgZoomFitBtn: document.getElementById("imgZoomFitBtn"),
    imageModalViewport: document.getElementById("imageModalViewport"),
    imageModalImg: document.getElementById("imageModalImg"),
    imageModalCaption: document.getElementById("imageModalCaption")
  };

  // --------------------------------------------------------------------------
  // Navigatie & Modals
  // --------------------------------------------------------------------------
  function switchView(viewName) {
    state.currentView = viewName;
    document.body.classList.toggle("is-practice-view", viewName === "practice");
    Object.keys(dom.views).forEach(function (key) {
      const isActive = key === viewName;
      dom.views[key].hidden = !isActive;
      dom.views[key].classList.toggle("active", isActive);
    });

    dom.navStartBtn.classList.toggle("active", viewName === "start" || viewName === "practice");
    dom.navProgressBtn.classList.toggle("active", viewName === "progress");

    if (viewName === "start") {
      renderStartView();
    } else if (viewName === "progress") {
      dom.resetConfirmBox.hidden = true;
      dom.resetProgressBtn.hidden = false;
      renderProgressView();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    state.lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".icon-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (dom.spiekkaartModal.hidden && dom.imageModal.hidden) {
      document.body.style.overflow = "";
    }
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function applyViewerZoom(zoomValue) {
    viewerState.zoom = zoomValue;
    const isZoomed = zoomValue > 0;
    dom.imageModalViewport.classList.toggle("is-zoomed", isZoomed);
    if (isZoomed) {
      const targetWidth = Math.max(
        320,
        Math.round(dom.imageModalViewport.clientWidth * zoomValue)
      );
      dom.imageModalImg.style.width = targetWidth + "px";
      dom.imageModalImg.style.maxWidth = "none";
      dom.imageModalImg.style.maxHeight = "none";
      dom.imgZoomLevel.textContent = Math.round(zoomValue * 100) + "%";
    } else {
      dom.imageModalImg.style.width = "";
      dom.imageModalImg.style.maxWidth = "";
      dom.imageModalImg.style.maxHeight = "";
      dom.imgZoomLevel.textContent = "Passend";
      dom.imageModalViewport.scrollTop = 0;
      dom.imageModalViewport.scrollLeft = 0;
    }
    const idx = ZOOM_STEPS.indexOf(zoomValue);
    dom.imgZoomOutBtn.disabled = zoomValue === 0;
    dom.imgZoomInBtn.disabled = idx >= ZOOM_STEPS.length - 1 && zoomValue >= 3.0;
    dom.imgZoomFitBtn.disabled = zoomValue === 0;
  }

  function stepViewerZoom(dir) {
    const cur = viewerState.zoom;
    if (dir > 0) {
      const next = ZOOM_STEPS.find(function (z) { return z > cur + 0.01; });
      if (next !== undefined) applyViewerZoom(next);
    } else {
      let prev = 0;
      for (let i = ZOOM_STEPS.length - 1; i >= 0; i--) {
        if (ZOOM_STEPS[i] < cur - 0.01) {
          prev = ZOOM_STEPS[i];
          break;
        }
      }
      applyViewerZoom(prev);
    }
  }

  function renderViewerItem() {
    const item = viewerState.items[viewerState.index];
    if (!item) return;
    dom.imageModalTitle.textContent =
      viewerState.items.length > 1
        ? viewerState.baseTitle + " — " + (item.titel || "Pagina " + (viewerState.index + 1))
        : item.titel || viewerState.baseTitle || "Bronafbeelding";
    dom.imageModalImg.src = item.afbeelding;
    dom.imageModalImg.alt = item.caption || item.titel || "Bronafbeelding";
    dom.imageModalCaption.textContent = item.caption || "";
    dom.imageModalPageSelect.value = String(viewerState.index);
    dom.imgPrevBtn.disabled = viewerState.index <= 0;
    dom.imgNextBtn.disabled = viewerState.index >= viewerState.items.length - 1;
    applyViewerZoom(0);
  }

  function openMediaViewer(items, startIndex, modalTitle) {
    if (!Array.isArray(items) || items.length === 0) return;
    viewerState.items = items;
    viewerState.index = Math.max(0, Math.min(startIndex || 0, items.length - 1));
    viewerState.baseTitle = modalTitle || items[0].titel || "Bronafbeelding";

    const hasMultiple = items.length > 1;
    dom.imageModalNav.hidden = !hasMultiple;
    clearNode(dom.imageModalPageSelect);
    items.forEach(function (it, i) {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = it.titel || "Pagina " + (i + 1);
      dom.imageModalPageSelect.appendChild(opt);
    });

    openModal("imageModal");
    renderViewerItem();
  }

  function openKaartenkaternViewer(key, note, startIndex) {
    const kk = kaartenkaterns[key];
    if (!kk || !Array.isArray(kk.paginas) || kk.paginas.length === 0) return;
    const items = kk.paginas.map(function (pg) {
      return {
        titel: pg.titel || "Pagina " + pg.pagina,
        afbeelding: pg.afbeelding,
        caption: note || kk.titel
      };
    });
    openMediaViewer(items, startIndex || 0, kk.titel || "Kaartenkatern");
  }

  function openImageLightbox(src, title, caption) {
    openMediaViewer(
      [{ titel: title || "Bronafbeelding", afbeelding: src, caption: caption || "" }],
      0,
      title || "Bronafbeelding"
    );
  }

  function populateSpiekkaart() {
    clearNode(dom.spiekkaartRulesList);
    GOLDEN_RULES.forEach(function (rule) {
      const card = el("div", "rule-card");
      card.appendChild(el("h3", "", rule.title));
      card.appendChild(el("p", "", rule.text));
      const mini = el("div", "compare-mini");
      mini.appendChild(el("div", "mini-bad", rule.bad));
      mini.appendChild(el("div", "mini-good", rule.good));
      card.appendChild(mini);
      dom.spiekkaartRulesList.appendChild(card);
    });

    clearNode(dom.spiekkaartVerbsList);
    VRAAGTYPEN.forEach(function (typeKey) {
      const info = VERB_GUIDE[typeKey];
      const card = el("div", "verb-guide-card");
      card.appendChild(el("h3", "", info.title));
      card.appendChild(el("p", "", info.expect));
      card.appendChild(el("p", "", info.signals));
      card.appendChild(el("p", "", info.example));
      dom.spiekkaartVerbsList.appendChild(card);
    });

    if (dom.spiekkaartMethodsList) {
      clearNode(dom.spiekkaartMethodsList);
      SYLLABUS_METHODS.forEach(function (method) {
        const card = el("div", "verb-guide-card");
        card.appendChild(el("h3", "", method.title));
        card.appendChild(el("p", "", method.expect));
        card.appendChild(el("p", "", method.signals));
        card.appendChild(el("p", "", method.example));
        dom.spiekkaartMethodsList.appendChild(card);
      });
    }
  }

  // --------------------------------------------------------------------------
  // Fase-1 banner & filteropties vullen
  // --------------------------------------------------------------------------
  function updatePhaseBanner() {
    const exampleCount = allQuestions.filter(function (q) {
      return q.isVoorbeeld;
    }).length;
    if (exampleCount === 0) {
      dom.phaseBanner.hidden = true;
      return;
    }
    dom.phaseBanner.hidden = false;
    if (exampleCount === allQuestions.length) {
      dom.phaseBannerText.textContent =
        "Voorbeeldmodus: je oefent nu met " +
        exampleCount +
        " voorbeeldvragen om de trainer te testen. In Fase 2 worden deze vervangen door officiële CE-examenvragen en correctievoorschriften.";
    } else {
      dom.phaseBannerText.textContent =
        "Let op: " +
        exampleCount +
        " van de " +
        allQuestions.length +
        " vragen in deze trainer zijn nog gemarkeerd als voorbeeldvraag.";
    }
  }

  function populateYearTermFilter() {
    const seen = new Set();
    const entries = [];
    allQuestions.forEach(function (q) {
      const key = q.jaar + "|" + q.tijdvak;
      if (!seen.has(key)) {
        seen.add(key);
        entries.push({ key: key, jaar: q.jaar, tijdvak: q.tijdvak });
      }
    });
    entries.sort(function (a, b) {
      if (a.jaar !== b.jaar) return b.jaar - a.jaar;
      return String(a.tijdvak).localeCompare(String(b.tijdvak));
    });

    entries.forEach(function (entry) {
      const opt = document.createElement("option");
      opt.value = entry.key;
      opt.textContent = entry.jaar + " · " + entry.tijdvak;
      dom.filterJaarTijdvak.appendChild(opt);
    });
  }

  // --------------------------------------------------------------------------
  // Voortgangsstatistieken berekenen
  // --------------------------------------------------------------------------
  function computeOverallStats() {
    let earned = 0;
    let possible = 0;
    let attempted = 0;

    allQuestions.forEach(function (q) {
      const entry = state.progress[q.id];
      if (entry && entry.attempts > 0) {
        attempted++;
        earned += Number(entry.lastScore) || 0;
        possible += Number(entry.maxPunten) || q.punten;
      }
    });

    const pct = possible > 0 ? Math.round((earned / possible) * 100) : null;
    return {
      earned: earned,
      possible: possible,
      attempted: attempted,
      total: allQuestions.length,
      pct: pct
    };
  }

  function updateGlobalBadges() {
    const stats = computeOverallStats();
    dom.heroPct.textContent = stats.pct === null ? "–" : stats.pct + "%";
    dom.heroDone.textContent = stats.attempted + " / " + stats.total;

    if (stats.pct === null) {
      dom.navProgressBadge.hidden = true;
    } else {
      dom.navProgressBadge.hidden = false;
      dom.navProgressBadge.textContent = stats.pct + "%";
    }
  }

  // --------------------------------------------------------------------------
  // Start- en filterscherm renderen
  // --------------------------------------------------------------------------
  function renderStartView() {
    updateGlobalBadges();
    const filtered = getFilteredQuestions();
    const weakAll = getWeakQuestions(allQuestions);
    const weakFiltered = getWeakQuestions(filtered);

    populateOpgavePicker(filtered);

    if (weakAll.length === 0) {
      dom.weakestCountText.textContent = "Nog geen zwakke vragen opgeslagen";
    } else {
      dom.weakestCountText.textContent =
        weakFiltered.length +
        " binnen deze selectie (" +
        weakAll.length +
        " totaal)";
    }

    const pool = getSessionPool();
    if (state.filters.mode === "weakest" && pool.length === 0) {
      dom.matchSummary.textContent =
        "Geen zwakke vragen binnen deze filters. Kies een andere oefenmodus of oefen eerst een vraag.";
      dom.startSessionBtn.disabled = true;
    } else if (pool.length === 0) {
      dom.matchSummary.textContent = "0 vragen gevonden met deze filters.";
      dom.startSessionBtn.disabled = true;
    } else {
      const totalPts = pool.reduce(function (sum, q) {
        return sum + q.punten;
      }, 0);
      dom.matchSummary.textContent =
        pool.length +
        (pool.length === 1 ? " vraag" : " vragen") +
        " geselecteerd (" +
        totalPts +
        " punten totaal)";
      dom.startSessionBtn.disabled = false;
    }

    if (dom.mobileStartSessionBtn) {
      dom.mobileStartSessionBtn.disabled = pool.length === 0;
      dom.mobileStartSessionBtn.textContent =
        pool.length === 0
          ? "Geen vragen geselecteerd"
          : "Start oefensessie (" + pool.length + (pool.length === 1 ? " vraag" : " vragen") + ") →";
    }

    const displayList =
      state.filters.mode === "weakest"
        ? weakFiltered
        : state.filters.mode === "opgave"
          ? pool
          : sortOrdered(filtered);
    renderQuestionList(displayList);
  }

  function renderQuestionList(list) {
    clearNode(dom.questionList);

    if (list.length === 0) {
      if (dom.toggleAllGroupsBtn) dom.toggleAllGroupsBtn.hidden = true;
      const empty = el("div", "empty-state");
      empty.appendChild(
        el(
          "p",
          "",
          state.filters.mode === "weakest"
            ? "Je hebt nog geen zwakke vragen binnen deze filterselectie. Goed bezig, of oefen eerst een nieuwe vraag!"
            : "Geen vragen gevonden voor de gekozen filters."
        )
      );
      const resetBtn = el("button", "btn btn-outline btn-sm", "Toon alle vragen");
      resetBtn.type = "button";
      resetBtn.addEventListener("click", resetFilters);
      empty.appendChild(resetBtn);
      dom.questionList.appendChild(empty);
      return;
    }

    const groups = getOpgaveGroups(list);
    if (dom.toggleAllGroupsBtn) {
      dom.toggleAllGroupsBtn.hidden = groups.length <= 2;
      dom.toggleAllGroupsBtn.textContent = state.allAccordionsExpanded
        ? "Alles inklappen"
        : "Alles uitklappen";
    }

    const openAllByDefault = list.length <= 12 || state.allAccordionsExpanded;
    let lastExamKey = "";

    groups.forEach(function (group, gIdx) {
      if (group.examKey !== lastExamKey) {
        lastExamKey = group.examKey;
        dom.questionList.appendChild(el("h3", "exam-section-heading", group.examLabel));
      }

      const details = document.createElement("details");
      details.className = "opgave-accordion";
      details.open = openAllByDefault || gIdx < 2;

      const summary = el("summary", "opgave-accordion-summary");
      const left = el("div", "opgave-summary-left");
      left.appendChild(el("span", "opgave-chevron", "▸"));
      const textWrap = el("div", "opgave-summary-text");
      textWrap.appendChild(el("strong", "", group.opgaveTitel));
      left.appendChild(textWrap);
      summary.appendChild(left);

      const right = el("div", "opgave-summary-right");
      const totalPts = group.questions.reduce(function (s, q) { return s + q.punten; }, 0);
      const doneCount = group.questions.filter(function (q) {
        const e = state.progress[q.id];
        return e && e.attempts > 0;
      }).length;
      right.appendChild(el("span", "badge badge-domain", group.domein));
      right.appendChild(el("span", "badge badge-points", group.questions.length + " vr. · " + totalPts + " pt"));
      if (doneCount > 0) {
        right.appendChild(
          el("span", doneCount === group.questions.length ? "badge badge-score-ok" : "badge badge-score-mid", doneCount + "/" + group.questions.length + " gedaan")
        );
      }

      const practiceGroupBtn = el("button", "btn btn-outline btn-sm", "Oefen opgave →");
      practiceGroupBtn.type = "button";
      practiceGroupBtn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        startSession(group.questions);
      });
      right.appendChild(practiceGroupBtn);
      summary.appendChild(right);
      details.appendChild(summary);

      const body = el("div", "opgave-accordion-body");
      const grid = el("div", "question-grid");

      group.questions.forEach(function (q) {
        const card = el("article", "q-card");

        const meta = el("div", "meta-row");
        meta.appendChild(el("span", "badge badge-domain", q.domein));
        meta.appendChild(el("span", "badge", q.vraagtype));
        meta.appendChild(el("span", "badge badge-points", q.punten + " pt"));
        if (q.isVoorbeeld) {
          meta.appendChild(el("span", "badge badge-example", "Voorbeeld"));
        }
        card.appendChild(meta);

        card.appendChild(
          el(
            "h3",
            "q-card-title",
            q.jaar + " · " + q.tijdvak + " · Vraag " + q.vraagnummer
          )
        );
        card.appendChild(el("p", "q-card-excerpt", q.opgaveTitel));

        const footer = el("div", "q-card-footer");
        const entry = state.progress[q.id];
        if (entry && entry.attempts > 0) {
          footer.appendChild(
            el(
              "span",
              scoreBadgeClass(entry.lastScore, entry.maxPunten),
              "Laatste score: " + entry.lastScore + " / " + entry.maxPunten
            )
          );
        } else {
          footer.appendChild(el("span", "badge", "Nog niet geoefend"));
        }

        const openBtn = el("button", "btn btn-outline btn-sm", entry ? "Opnieuw" : "Oefen");
        openBtn.type = "button";
        openBtn.addEventListener("click", function () {
          startSession([q]);
        });
        footer.appendChild(openBtn);
        card.appendChild(footer);

        grid.appendChild(card);
      });

      body.appendChild(grid);
      details.appendChild(body);
      dom.questionList.appendChild(details);
    });
  }

  function resetFilters() {
    state.filters.domein = "alles";
    state.filters.vraagtype = "alles";
    state.filters.jaarTijdvak = "alles";
    state.filters.status = "alles";
    state.filters.punten = "alles";
    state.filters.search = "";
    state.filters.opgaveKey = "";
    state.filters.mode = "random";
    if (dom.filterSearch) dom.filterSearch.value = "";
    dom.filterDomein.value = "alles";
    dom.filterVraagtype.value = "alles";
    dom.filterJaarTijdvak.value = "alles";
    if (dom.filterStatus) dom.filterStatus.value = "alles";
    if (dom.filterPunten) dom.filterPunten.value = "alles";
    const radio = document.querySelector('input[name="practiceMode"][value="random"]');
    if (radio) radio.checked = true;
    renderStartView();
  }

  // --------------------------------------------------------------------------
  // Oefensessie starten & vraag renderen
  // --------------------------------------------------------------------------
  function startSession(questions) {
    if (!Array.isArray(questions) || questions.length === 0) return;
    state.sessionQueue = questions.slice();
    state.sessionIndex = 0;
    state.sessionResults = [];
    switchView("practice");
    loadCurrentQuestion();
  }

  function getCurrentQuestion() {
    return state.sessionQueue[state.sessionIndex] || null;
  }

  function updateSessionNavButtons() {
    const total = state.sessionQueue.length;
    dom.sessionCounter.textContent =
      "Vraag " + (state.sessionIndex + 1) + " van " + total;
    if (dom.prevQuestionTopBtn) {
      dom.prevQuestionTopBtn.disabled = state.sessionIndex <= 0;
    }
    if (dom.skipQuestionTopBtn) {
      const isLast = state.sessionIndex >= total - 1;
      dom.skipQuestionTopBtn.textContent = isLast
        ? "Afronden →"
        : "Sla over / Volgende →";
      dom.skipQuestionTopBtn.disabled = isLast && state.sessionResults.length === 0;
    }
  }

  function goToPrevQuestion() {
    if (state.sessionIndex > 0) {
      state.sessionIndex--;
      loadCurrentQuestion();
    }
  }

  function skipOrNextQuestion() {
    if (state.sessionIndex < state.sessionQueue.length - 1) {
      state.sessionIndex++;
      loadCurrentQuestion();
    } else if (state.sessionResults.length > 0) {
      showStep("summary");
    }
  }

  function updateTopbarKaartenkatern(q) {
    const kkKey = q.jaar + "|" + q.tijdvak;
    const kk = kaartenkaterns[kkKey];
    const eb = examenbladLinks[kkKey];
    const hasLocal = kk && Array.isArray(kk.paginas) && kk.paginas.length > 0 && !isLocalMediaMissing(kkKey);

    let text = "";
    let show = false;
    if (hasLocal) {
      const tvShort = q.tijdvak === "Tijdvak 1" ? "TV1" : "TV2";
      text = "Kaartenkatern " + q.jaar + " " + tvShort;
      show = true;
    } else if (eb && eb.url) {
      text = "Bronnen & Kaartenkatern (Examenblad.nl) ↗";
      show = true;
    }

    if (dom.openKaartenkaternTopBtn) {
      dom.openKaartenkaternTopBtn.textContent = text;
      dom.openKaartenkaternTopBtn.hidden = !show;
    }
    if (dom.openKaartenkaternSourcesBtn) {
      dom.openKaartenkaternSourcesBtn.textContent = hasLocal ? "Kaartenkatern" : text;
      dom.openKaartenkaternSourcesBtn.hidden = !show;
    }
  }

  function loadCurrentQuestion() {
    const q = getCurrentQuestion();
    if (!q) {
      switchView("start");
      return;
    }

    const existingResult = state.sessionResults.find(function (r) {
      return r.sessionIndex === state.sessionIndex;
    });

    state.currentStep = 1;
    state.draft = {
      firstAnswer: "",
      revisedAnswer: "",
      analysis: null,
      checkedIndices: [],
      gaveUp: false,
      scoreSaved: Boolean(existingResult),
      activeSourceTab: 0,
      selfChecks: [],
      aiCoach: null,
      aiCoachForAnswer: "",
      aiGrade: null,
      aiGradeForAnswer: "",
      aiBusy: false,
      needsClassCode: Boolean(AI_CONFIG.requireClassCode)
    };

    updateSessionNavButtons();
    updateTopbarKaartenkatern(q);

    dom.questionCard.hidden = false;
    dom.verbTooltip.hidden = true;

    // Metadata
    clearNode(dom.questionMetaRow);
    dom.questionMetaRow.appendChild(el("span", "badge badge-points", formatYearTerm(q)));
    dom.questionMetaRow.appendChild(el("span", "badge", "Vraag " + q.vraagnummer));
    dom.questionMetaRow.appendChild(el("span", "badge badge-domain", q.domein));
    if (q.subdomein) {
      dom.questionMetaRow.appendChild(el("span", "badge", q.subdomein));
    }
    dom.questionMetaRow.appendChild(el("span", "badge", q.vraagtype));
    dom.questionMetaRow.appendChild(el("span", "badge badge-points", "Max. " + q.punten + " pt"));
    if (q.isVoorbeeld) {
      dom.questionMetaRow.appendChild(el("span", "badge badge-example", "Voorbeeldvraag (Fase 1)"));
    }

    dom.questionTitle.textContent = q.opgaveTitel;
    dom.questionContext.textContent = q.context;
    renderPromptWithVerbHighlight(q, false);
    renderSources(q);

    // Formuliervelden & hints resetten
    dom.firstAnswerInput.value = "";
    dom.revisedAnswerInput.value = "";
    dom.firstLengthTarget.textContent = getLengthTargetText(q);
    dom.revisedLengthTarget.textContent = getLengthTargetText(q);
    updateFirstAnswerControls();
    updateRevisedWordCount();

    dom.hintContent.hidden = true;
    dom.toggleHintBtn.setAttribute("aria-expanded", "false");
    dom.toggleHintBtn.textContent = "Toon formuleerhint";
    dom.hintText.textContent = q.formuleerhint || "Geen extra hint beschikbaar.";

    dom.hintContentStep3.hidden = true;
    dom.toggleHintStep3Btn.setAttribute("aria-expanded", "false");
    dom.toggleHintStep3Btn.textContent = "Toon formuleerhint";
    dom.hintTextStep3.textContent = q.formuleerhint || "Geen extra hint beschikbaar.";

    dom.compareFirstToggle.checked = false;
    dom.step4FirstCompareBox.hidden = true;

    showStep(1);
  }

  function renderPromptWithVerbHighlight(q, enableHighlight) {
    dom.verbTooltip.hidden = true;
    clearNode(dom.questionPromptText);
    clearNode(dom.verbBadgeFallback);
    dom.verbBadgeFallback.hidden = true;

    const prompt = String(q.vraagtekst || "");
    if (!enableHighlight) {
      dom.questionPromptText.textContent = prompt;
      return;
    }

    const verbKey = getVerbKey(q);
    const targetVerb = String(q.examenwerkwoord || "").trim();

    if (targetVerb) {
      if (targetVerb.includes("...")) {
        const parts = targetVerb
          .split(/\s*\.\.\.\s*/)
          .map(function (p) {
            return p.trim();
          })
          .filter(Boolean);
        if (parts.length === 2) {
          const sepRe = new RegExp(
            "\\b(" + escapeRegExp(parts[0]) + ")\\b([\\s\\S]*?)\\b(" + escapeRegExp(parts[1]) + ")\\b",
            "i"
          );
          const sepMatch = sepRe.exec(prompt);
          if (sepMatch) {
            const start = sepMatch.index;
            const end = start + sepMatch[0].length;
            const btns = [];
            const makeBtn = function (label) {
              const b = el("button", "verb-highlight", label);
              b.type = "button";
              b.setAttribute("aria-expanded", "false");
              b.setAttribute("aria-controls", "verbTooltip");
              b.title = "Klik voor uitleg over dit examenwerkwoord";
              b.addEventListener("click", function () {
                toggleVerbTooltip(verbKey, btns);
              });
              btns.push(b);
              return b;
            };
            dom.questionPromptText.appendChild(document.createTextNode(prompt.slice(0, start)));
            dom.questionPromptText.appendChild(makeBtn(sepMatch[1]));
            dom.questionPromptText.appendChild(document.createTextNode(sepMatch[2]));
            dom.questionPromptText.appendChild(makeBtn(sepMatch[3]));
            dom.questionPromptText.appendChild(document.createTextNode(prompt.slice(end)));
            return;
          }
        }
      }

      const re = new RegExp("\\b(" + escapeRegExp(targetVerb) + ")\\b", "i");
      const match = re.exec(prompt);
      if (match) {
        const start = match.index;
        const end = start + match[0].length;
        dom.questionPromptText.appendChild(document.createTextNode(prompt.slice(0, start)));

        const verbBtn = el("button", "verb-highlight", match[0]);
        verbBtn.type = "button";
        verbBtn.setAttribute("aria-expanded", "false");
        verbBtn.setAttribute("aria-controls", "verbTooltip");
        verbBtn.title = "Klik voor uitleg over dit examenwerkwoord";
        verbBtn.addEventListener("click", function () {
          toggleVerbTooltip(verbKey, verbBtn);
        });
        dom.questionPromptText.appendChild(verbBtn);

        dom.questionPromptText.appendChild(document.createTextNode(prompt.slice(end)));
        return;
      }
    }

    // Fallback als het werkwoord niet letterlijk in de vraagzin staat
    dom.questionPromptText.textContent = prompt;
    const fallbackBtn = el("button", "verb-highlight", "Uitleg: " + verbKey);
    fallbackBtn.type = "button";
    fallbackBtn.setAttribute("aria-expanded", "false");
    fallbackBtn.setAttribute("aria-controls", "verbTooltip");
    fallbackBtn.addEventListener("click", function () {
      toggleVerbTooltip(verbKey, fallbackBtn);
    });
    dom.verbBadgeFallback.appendChild(fallbackBtn);
    dom.verbBadgeFallback.hidden = false;
  }

  function toggleVerbTooltip(verbKey, triggerBtn) {
    const info = VERB_GUIDE[verbKey];
    if (!info) return;

    const willShow = dom.verbTooltip.hidden;
    if (willShow) {
      dom.verbTooltipTitle.textContent = "Wat verwacht het CE bij '" + info.title + "'?";
      dom.verbTooltipBody.textContent = info.expect;
      dom.verbTooltipSignals.textContent = info.signals;
      dom.verbTooltip.hidden = false;
    } else {
      dom.verbTooltip.hidden = true;
    }
    if (triggerBtn) {
      if (Array.isArray(triggerBtn)) {
        triggerBtn.forEach(function (b) {
          b.setAttribute("aria-expanded", String(willShow));
        });
      } else {
        triggerBtn.setAttribute("aria-expanded", String(willShow));
      }
    }
  }

  function findBestKaartenkaternIndex(kk, toelichting) {
    if (!kk || !Array.isArray(kk.paginas) || kk.paginas.length === 0) return 0;
    const pages = kk.paginas;
    const norm = normalizeText(toelichting || "");

    function findIdx(pred) {
      const idx = pages.findIndex(function (pg) {
        return pg.pagina !== 1 && pred(normalizeText(pg.titel || ""));
      });
      return idx >= 0 ? idx : -1;
    }

    let match = -1;
    if (norm.includes("hoogtebestand") || norm.includes("actueel")) {
      match = findIdx(function (t) { return t.includes("hoogtebestand") || t.includes("actueel"); });
    } else if (norm.includes("relief")) {
      match = findIdx(function (t) { return t.includes("relief"); });
    } else if (norm.includes("bodemgebruik")) {
      match = findIdx(function (t) { return t.includes("bodemgebruik"); });
    } else if (norm.includes("landschapszone")) {
      match = findIdx(function (t) { return t.includes("landschapszone"); });
    } else if (norm.includes("china") && (norm.includes("etnische") || norm.includes("administratieve"))) {
      match = findIdx(function (t) { return t.includes("china") && (t.includes("etnische") || t.includes("administratieve")); });
    } else if (norm.includes("china") && (norm.includes("mijnbouw") || norm.includes("industrie") || norm.includes("dienstverlening"))) {
      match = findIdx(function (t) { return t.includes("china") && (t.includes("mijnbouw") || t.includes("industrie")); });
    } else if (norm.includes("migratie")) {
      match = findIdx(function (t) { return t.includes("migratie"); });
    } else if (norm.includes("new york")) {
      match = findIdx(function (t) { return t.includes("new york"); });
    } else if (
      norm.includes("zuid-nederland") ||
      norm.includes("deltawerken") ||
      norm.includes("brouwersdam") ||
      norm.includes("oosterschelde")
    ) {
      match = findIdx(function (t) { return t.includes("zuid-nederland"); });
    } else if (norm.includes("midden-nederland")) {
      match = findIdx(function (t) { return t.includes("midden-nederland"); });
    } else if (norm.includes("noord-nederland") || norm.includes("eems-dollard")) {
      match = findIdx(function (t) { return t.includes("noord-nederland"); });
    } else if (norm.includes("nederland")) {
      match = findIdx(function (t) {
        return (
          t.includes("nederland") &&
          !t.includes("zuid-nederland") &&
          !t.includes("midden-nederland") &&
          !t.includes("noord-nederland")
        );
      });
    } else if (norm.includes("zuidoost-azie") || norm.includes("zuid-chinese")) {
      match = findIdx(function (t) { return t.includes("zuidoost-azie"); });
    } else if (norm.includes("midden-oosten") || norm.includes("zuid-azie")) {
      match = findIdx(function (t) {
        return t.includes("midden-oosten") || t.includes("zuid-azie");
      });
    } else if (norm.includes("platentektoniek") || norm.includes("plaatgrenzen")) {
      match = findIdx(function (t) { return t.includes("platentektoniek"); });
    } else if (norm.includes("zeestrom") || norm.includes("thermohaliene")) {
      match = findIdx(function (t) {
        return t.includes("zeestrom") || t.includes("klimaat");
      });
    } else if (
      norm.includes("luchtdruk") ||
      norm.includes("passat") ||
      norm.includes("itcz") ||
      norm.includes("wind")
    ) {
      match = findIdx(function (t) {
        return t.includes("luchtdruk") || t.includes("wind");
      });
    } else if (norm.includes("oost-azie") || norm.includes("china")) {
      match = findIdx(function (t) { return t.includes("oost-azie"); });
    } else if (norm.includes("nieuw-zeeland") || norm.includes("australi")) {
      match = findIdx(function (t) { return t.includes("nieuw-zeeland") || t.includes("australi"); });
    } else if (norm.includes("energie") || norm.includes("waterkracht")) {
      match = findIdx(function (t) { return t.includes("energie"); });
    } else if (
      norm.includes("beroepsbevolking") ||
      norm.includes("bevolkingsdichtheid")
    ) {
      match = findIdx(function (t) {
        return t.includes("economie") || t.includes("europa");
      });
    } else if (
      norm.includes("noord-europa") ||
      norm.includes("scandinavi") ||
      norm.includes("lapland")
    ) {
      match = findIdx(function (t) { return t.includes("noord-europa"); });
    } else if (norm.includes("caribisch") || norm.includes("midden-amerika")) {
      match = findIdx(function (t) { return t.includes("midden-amerika"); });
    } else if (norm.includes("noord-amerika") || norm.includes("groenland")) {
      match = findIdx(function (t) { return t.includes("noord-amerika"); });
    } else if (
      norm.includes("zuid-amerika") ||
      norm.includes("amazone") ||
      norm.includes("brazili") ||
      norm.includes("chili") ||
      norm.includes("atacama")
    ) {
      if (norm.includes("landschap")) {
        match = findIdx(function (t) { return t.includes("landschappen"); });
      } else if (norm.includes("temperatuur") || norm.includes("neerslag")) {
        match = findIdx(function (t) { return t.includes("temperatuur"); });
      } else if (norm.includes("natuur") && !norm.includes("natuurkundig")) {
        match = findIdx(function (t) {
          return t.includes("zuid-amerika") && t.includes("natuur") && !t.includes("natuurkundig");
        });
      } else if (
        norm.includes("taal") ||
        norm.includes("infrastructuur") ||
        norm.includes("welvaart")
      ) {
        match = findIdx(function (t) {
          return t.includes("zuid-amerika") && t.includes("staatkundig");
        });
      }
      if (match < 0) {
        match = findIdx(function (t) {
          return t.includes("zuid-amerika") && t.includes("natuurkundig");
        });
      }
      if (match < 0) {
        match = findIdx(function (t) {
          return (
            t.includes("zuid-amerika") &&
            !t.includes("landschap") &&
            !t.includes("temperatuur") &&
            !t.includes("natuur")
          );
        });
      }
    } else if (norm.includes("middellandse")) {
      match = findIdx(function (t) { return t.includes("middellandse"); });
    } else if (norm.includes("europa")) {
      match = findIdx(function (t) { return t.includes("europa"); });
    } else if (norm.includes("azie") || norm.includes("wereld")) {
      match = findIdx(function (t) { return t.includes("wereld"); });
    }

    if (match >= 0) return match;
    const firstNonToc = pages.findIndex(function (pg) { return pg.pagina !== 1; });
    return firstNonToc >= 0 ? firstNonToc : 0;
  }

  function getShortSourceLabel(src, idx) {
    if (src.kaartenkaternKey) return "Kaartenkatern";
    const t = String(src.titel || "");
    const m = t.match(/^(Bron\s+\d+)/i);
    if (m) return m[1];
    return t.length > 18 ? "Bron " + (idx + 1) : t || "Bron " + (idx + 1);
  }

  function renderSources(q) {
    clearNode(dom.sourcesList);
    if (dom.sourceTabs) clearNode(dom.sourceTabs);

    const hasSources = Array.isArray(q.bronnen) && q.bronnen.length > 0;
    if (dom.mobileJumpSourcesWrap) {
      dom.mobileJumpSourcesWrap.hidden = !hasSources || state.currentStep === "summary";
    }
    if (!hasSources) {
      dom.sourcesBox.hidden = true;
      if (dom.sourceTabs) dom.sourceTabs.hidden = true;
      return;
    }
    dom.sourcesBox.hidden = state.currentStep === "summary";

    const examKey = q.jaar + "|" + q.tijdvak;
    const eb = examenbladLinks[examKey] || null;
    const useExternal = isLocalMediaMissing(examKey);

    if (useExternal && eb && eb.url) {
      const notice = el("div", "sources-external-notice");
      notice.setAttribute("role", "note");
      const noticeText = el(
        "p",
        "",
        "Tip: open het officiële Bronnenboekje (" +
          eb.bronnenboekjeCode +
          ") en Kaartenkatern (" +
          eb.kaartenkaternCode +
          ") via Examenblad.nl in een tweede tabblad naast deze trainer."
      );
      notice.appendChild(noticeText);
      dom.sourcesList.appendChild(notice);
    }

    function handleMediaError() {
      if (localMediaStatus[examKey] !== "missing") {
        localMediaStatus[examKey] = "missing";
        refreshCurrentQuestionMedia();
      }
    }

    // Verzamel alle bronafbeeldingen van deze vraag zodat de lightbox met pijlen door ALLE bronnen bladert
    const allBronMediaItems = [];
    const bronMediaStartIdx = [];
    q.bronnen.forEach(function (src) {
      const paths = Array.isArray(src.afbeeldingen) && src.afbeeldingen.length > 0
        ? src.afbeeldingen
        : src.afbeelding
          ? [src.afbeelding]
          : [];
      bronMediaStartIdx.push(allBronMediaItems.length);
      paths.forEach(function (p, i) {
        allBronMediaItems.push({
          titel:
            paths.length > 1
              ? (src.titel || "Bron") + " (" + (i + 1) + "/" + paths.length + ")"
              : src.titel || "Bronafbeelding",
          afbeelding: p,
          caption: src.omschrijving || ""
        });
      });
    });

    const sourceItems = [];
    q.bronnen.forEach(function (src, srcIdx) {
      const item = el("div", "source-item");
      const head = el("div", "source-item-head");
      const meta = el("div", "source-item-meta");
      meta.appendChild(el("strong", "", src.titel || "Bron"));
      if (src.omschrijving) {
        meta.appendChild(el("p", "", src.omschrijving));
      }
      head.appendChild(meta);

      const imgPaths = Array.isArray(src.afbeeldingen) && src.afbeeldingen.length > 0
        ? src.afbeeldingen
        : src.afbeelding
          ? [src.afbeelding]
          : [];
      const kk = src.kaartenkaternKey ? kaartenkaterns[src.kaartenkaternKey] : null;
      const hasKk = kk && Array.isArray(kk.paginas) && kk.paginas.length > 0;
      const kkEb = src.kaartenkaternKey ? examenbladLinks[src.kaartenkaternKey] || eb : eb;

      const actions = el("div", "source-actions");
      const mediaContainers = [];

      if (useExternal) {
        if (imgPaths.length > 0 && eb && eb.url) {
          const extBron = document.createElement("a");
          extBron.className = "btn btn-outline btn-sm";
          extBron.href = eb.url;
          extBron.target = "_blank";
          extBron.rel = "noopener noreferrer";
          extBron.textContent = "Open Bronnenboekje op Examenblad.nl ↗";
          actions.appendChild(extBron);
        }
        if (hasKk && kkEb && kkEb.url) {
          const extKk = document.createElement("a");
          extKk.className = "btn btn-primary btn-sm";
          extKk.href = kkEb.url;
          extKk.target = "_blank";
          extKk.rel = "noopener noreferrer";
          extKk.textContent = "Open Kaartenkatern op Examenblad.nl ↗";
          actions.appendChild(extKk);
        }
      } else {
        if (imgPaths.length > 0) {
          const startAt = bronMediaStartIdx[srcIdx];
          const openBtn = el(
            "button",
            "btn btn-outline btn-sm",
            allBronMediaItems.length > 1
              ? "Volledig scherm (" + allBronMediaItems.length + " br.)"
              : "Vergroot / inzoomen"
          );
          openBtn.type = "button";
          openBtn.addEventListener("click", function () {
            openMediaViewer(allBronMediaItems, startAt, q.opgaveTitel || src.titel || "Bronafbeelding");
          });
          actions.appendChild(openBtn);

          const mediaWrap = el("div", "source-media-inline");
          imgPaths.forEach(function (p, i) {
            const fig = el("figure", "source-inline-figure");
            if (imgPaths.length > 1) {
              fig.appendChild(
                el("figcaption", "source-inline-caption", "Pagina " + (i + 1) + " van " + imgPaths.length)
              );
            }
            const imgBtn = el("button", "source-inline-img-btn");
            imgBtn.type = "button";
            imgBtn.title = "Klik om extra in te zoomen (tot 300%) en door alle bronnen te bladeren";
            const img = document.createElement("img");
            img.className = "source-inline-img";
            img.src = p;
            img.loading = "lazy";
            img.alt =
              imgPaths.length > 1
                ? (src.titel || "Bronafbeelding") + " pagina " + (i + 1)
                : src.titel || "Bronafbeelding";
            img.addEventListener("error", handleMediaError);
            imgBtn.addEventListener("click", function () {
              openMediaViewer(allBronMediaItems, startAt + i, q.opgaveTitel || src.titel || "Bronafbeelding");
            });
            imgBtn.appendChild(img);
            fig.appendChild(imgBtn);
            mediaWrap.appendChild(fig);
          });
          mediaContainers.push(mediaWrap);
        }

        if (hasKk) {
          let activeIdx = findBestKaartenkaternIndex(kk, src.omschrijving || "");
          let showAll = false;

          const zoomKkBtn = el("button", "btn btn-primary btn-sm", "Vergroot kaart");
          zoomKkBtn.type = "button";
          zoomKkBtn.addEventListener("click", function () {
            openKaartenkaternViewer(src.kaartenkaternKey, src.omschrijving || "", activeIdx);
          });
          actions.appendChild(zoomKkBtn);

          const toggleAllBtn = el(
            "button",
            "btn btn-outline btn-sm",
            "Toon alle kaarten (" + kk.paginas.length + ")"
          );
          toggleAllBtn.type = "button";
          actions.appendChild(toggleAllBtn);

          const kkWrap = el("div", "kk-inline-viewer");

          // Navigatiebalk
          const navBar = el("div", "kk-inline-bar");
          const prevBtn = el("button", "btn btn-outline btn-sm", "← Vorige");
          prevBtn.type = "button";
          const select = document.createElement("select");
          select.className = "kk-inline-select";
          select.setAttribute("aria-label", "Kies kaart uit kaartenkatern");
          kk.paginas.forEach(function (pg, i) {
            const opt = document.createElement("option");
            opt.value = String(i);
            opt.textContent = pg.titel || "Pagina " + pg.pagina;
            select.appendChild(opt);
          });
          const nextBtn = el("button", "btn btn-outline btn-sm", "Volgende →");
          nextBtn.type = "button";
          navBar.appendChild(prevBtn);
          navBar.appendChild(select);
          navBar.appendChild(nextBtn);
          kkWrap.appendChild(navBar);

          // Klikbare kaart-pills
          const pillsWrap = el("div", "kk-page-pills");
          const pillButtons = kk.paginas.map(function (pg, i) {
            const pill = el("button", "kk-page-pill", pg.titel || "p. " + pg.pagina);
            pill.type = "button";
            pill.addEventListener("click", function () {
              activeIdx = i;
              if (showAll) {
                showAll = false;
                updateKkView();
              } else {
                updateKkView();
              }
            });
            pillsWrap.appendChild(pill);
            return pill;
          });
          kkWrap.appendChild(pillsWrap);

          // Enkele actieve kaart
          const singleStage = el("div", "kk-single-stage");
          const singleFig = el("figure", "source-inline-figure");
          const singleCap = el("figcaption", "source-inline-caption", "");
          const singleImgBtn = el("button", "source-inline-img-btn");
          singleImgBtn.type = "button";
          singleImgBtn.title = "Klik om extra in te zoomen (tot 300%)";
          const singleImg = document.createElement("img");
          singleImg.className = "source-inline-img";
          singleImg.addEventListener("error", handleMediaError);
          singleImgBtn.addEventListener("click", function () {
            openKaartenkaternViewer(src.kaartenkaternKey, src.omschrijving || "", activeIdx);
          });
          singleImgBtn.appendChild(singleImg);
          singleFig.appendChild(singleCap);
          singleFig.appendChild(singleImgBtn);
          singleStage.appendChild(singleFig);
          kkWrap.appendChild(singleStage);

          // Alle kaarten overzicht (lazy gevuld zodra de leerling op "Toon alle kaarten" klikt)
          const allStage = el("div", "kk-all-stage");
          allStage.hidden = true;
          let allRendered = false;
          function ensureAllRendered() {
            if (allRendered) return;
            allRendered = true;
            kk.paginas.forEach(function (pg, i) {
              const fig = el("figure", "source-inline-figure");
              fig.appendChild(
                el("figcaption", "source-inline-caption", pg.titel || "Pagina " + pg.pagina)
              );
              const btn = el("button", "source-inline-img-btn");
              btn.type = "button";
              btn.title = "Klik om extra in te zoomen (tot 300%)";
              const im = document.createElement("img");
              im.className = "source-inline-img";
              im.src = pg.afbeelding;
              im.loading = "lazy";
              im.alt = (kk.titel || "Kaartenkatern") + " — " + (pg.titel || "Pagina " + pg.pagina);
              im.addEventListener("error", handleMediaError);
              btn.addEventListener("click", function () {
                openKaartenkaternViewer(src.kaartenkaternKey, src.omschrijving || "", i);
              });
              btn.appendChild(im);
              fig.appendChild(btn);
              allStage.appendChild(fig);
            });
          }
          kkWrap.appendChild(allStage);

          function updateKkView() {
            const pg = kk.paginas[activeIdx];
            if (!pg) return;
            select.value = String(activeIdx);
            prevBtn.disabled = activeIdx <= 0;
            nextBtn.disabled = activeIdx >= kk.paginas.length - 1;
            pillButtons.forEach(function (p, i) {
              p.classList.toggle("active", !showAll && i === activeIdx);
            });
            singleCap.textContent = pg.titel || "Pagina " + pg.pagina;
            singleImg.src = pg.afbeelding;
            singleImg.alt = (kk.titel || "Kaartenkatern") + " — " + (pg.titel || "Pagina " + pg.pagina);
            if (showAll) {
              ensureAllRendered();
              singleStage.hidden = true;
              allStage.hidden = false;
              toggleAllBtn.textContent = "Toon enkele kaart";
            } else {
              singleStage.hidden = false;
              allStage.hidden = true;
              toggleAllBtn.textContent = "Toon alle kaarten (" + kk.paginas.length + ")";
            }
          }

          prevBtn.addEventListener("click", function () {
            if (activeIdx > 0) {
              activeIdx--;
              showAll = false;
              updateKkView();
            }
          });
          nextBtn.addEventListener("click", function () {
            if (activeIdx < kk.paginas.length - 1) {
              activeIdx++;
              showAll = false;
              updateKkView();
            }
          });
          select.addEventListener("change", function () {
            activeIdx = Number(select.value) || 0;
            showAll = false;
            updateKkView();
          });
          toggleAllBtn.addEventListener("click", function () {
            showAll = !showAll;
            updateKkView();
          });

          updateKkView();
          mediaContainers.push(kkWrap);
        }
      }

      if (actions.children.length > 0) {
        head.appendChild(actions);
      }
      item.appendChild(head);

      mediaContainers.forEach(function (node) {
        item.appendChild(node);
      });

      if (src.tekst) {
        const details = el("details", "source-text-details");
        details.open = Boolean(src.autoOpen);
        const summary = el(
          "summary",
          "",
          src.tekstLabel || "Lees brontekst (" + (src.titel || "bron") + ")"
        );
        const textBlock = el("div", "source-verbatim-text", src.tekst);
        details.appendChild(summary);
        details.appendChild(textBlock);
        item.appendChild(details);
      }
      if (src.link) {
        const a = document.createElement("a");
        a.className = "source-ext-link";
        a.href = src.link;
        a.textContent = src.linkTekst || "Open bron";
        if (/^https?:\/\//i.test(src.link)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        item.appendChild(a);
      }
      dom.sourcesList.appendChild(item);
      sourceItems.push(item);
    });

    // Wissel-pills bij meerdere bronnen
    if (dom.sourceTabs && q.bronnen.length > 1) {
      dom.sourceTabs.hidden = false;
      const tabButtons = [];
      function applySourceTab(val) {
        state.draft.activeSourceTab = val;
        tabButtons.forEach(function (tb) {
          const isActive = tb.getAttribute("data-src-tab") === String(val);
          tb.classList.toggle("active", isActive);
          tb.setAttribute("aria-selected", String(isActive));
        });
        sourceItems.forEach(function (elItem, i) {
          elItem.hidden = val !== "all" && i !== val;
        });
      }

      q.bronnen.forEach(function (src, i) {
        const pill = el("button", "source-tab-pill", getShortSourceLabel(src, i));
        pill.type = "button";
        pill.setAttribute("role", "tab");
        pill.setAttribute("data-src-tab", String(i));
        pill.addEventListener("click", function () {
          applySourceTab(i);
        });
        dom.sourceTabs.appendChild(pill);
        tabButtons.push(pill);
      });

      const allPill = el("button", "source-tab-pill", "Alle (" + q.bronnen.length + ")");
      allPill.type = "button";
      allPill.setAttribute("role", "tab");
      allPill.setAttribute("data-src-tab", "all");
      allPill.addEventListener("click", function () {
        applySourceTab("all");
      });
      dom.sourceTabs.appendChild(allPill);
      tabButtons.push(allPill);

      const initialTab =
        state.draft.activeSourceTab === "all" ||
        (typeof state.draft.activeSourceTab === "number" &&
          state.draft.activeSourceTab >= 0 &&
          state.draft.activeSourceTab < q.bronnen.length)
          ? state.draft.activeSourceTab
          : 0;
      applySourceTab(initialTab);
    } else if (dom.sourceTabs) {
      dom.sourceTabs.hidden = true;
    }
  }

  // --------------------------------------------------------------------------
  // 4-staps navigatie
  // --------------------------------------------------------------------------
  function updateStepper(activeStep) {
    const items = dom.stepper.querySelectorAll(".stepper-item");
    items.forEach(function (item) {
      const stepNum = Number(item.getAttribute("data-step"));
      item.classList.remove("active", "done");
      if (activeStep === "summary") {
        item.classList.add("done");
      } else if (stepNum < activeStep) {
        item.classList.add("done");
      } else if (stepNum === activeStep) {
        item.classList.add("active");
      }
    });
  }

  function showStep(stepKey) {
    state.currentStep = stepKey;
    Object.keys(dom.stepPanels).forEach(function (key) {
      dom.stepPanels[key].hidden = String(stepKey) !== key;
    });
    updateStepper(stepKey);

    if (stepKey === "summary") {
      dom.questionCard.hidden = true;
      dom.sourcesBox.hidden = true;
      if (dom.mobileJumpSourcesWrap) dom.mobileJumpSourcesWrap.hidden = true;
      dom.stepper.hidden = true;
      renderSessionSummary();
    } else {
      dom.stepper.hidden = false;
      dom.questionCard.hidden = false;
      const curQ = getCurrentQuestion();
      if (curQ) {
        renderPromptWithVerbHighlight(curQ, stepKey !== 1);
      }
      const hasSrc = Boolean(curQ && Array.isArray(curQ.bronnen) && curQ.bronnen.length > 0);
      dom.sourcesBox.hidden = !hasSrc;
      if (dom.mobileJumpSourcesWrap) dom.mobileJumpSourcesWrap.hidden = !hasSrc;
    }

    const panel = dom.stepPanels[stepKey];
    if (panel) {
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function updateFirstAnswerControls() {
    const text = dom.firstAnswerInput.value;
    const words = countWords(text);
    dom.firstWordCount.textContent = words + (words === 1 ? " woord" : " woorden");
    const valid = text.trim().length >= 3;
    dom.toStep2Btn.disabled = !valid;
    dom.firstAnswerRequirement.textContent = valid
      ? "Klaar voor de automatische formuleercheck."
      : "Vul eerst een antwoord in om door te gaan.";
  }

  function updateRevisedWordCount() {
    const words = countWords(dom.revisedAnswerInput.value);
    dom.revisedWordCount.textContent = words + (words === 1 ? " woord" : " woorden");
  }

  // --------------------------------------------------------------------------
  // AI-coach & AI-nakijkhulp (Optie 1: Cloudflare Worker + Gemini API)
  // --------------------------------------------------------------------------
  function getAiMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("ai") === "demo") return "demo";
    } catch (_) {
      // negeer URLSearchParams-fout
    }
    if (AI_CONFIG && String(AI_CONFIG.endpoint || "").trim()) {
      return "live";
    }
    try {
      const proto = window.location.protocol;
      const host = window.location.hostname;
      if (proto === "file:" || host === "localhost" || host === "127.0.0.1") {
        return "local-demo";
      }
    } catch (_) {
      // negeer
    }
    return "disabled";
  }

  function loadClassCode() {
    try {
      return window.sessionStorage.getItem(CLASS_CODE_STORAGE_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function saveClassCode(code) {
    const clean = String(code || "").trim();
    try {
      if (clean) window.sessionStorage.setItem(CLASS_CODE_STORAGE_KEY, clean);
      else window.sessionStorage.removeItem(CLASS_CODE_STORAGE_KEY);
    } catch (_) {
      // negeer opslagfout
    }
    if (dom.aiCoachCodeInput && dom.aiCoachCodeInput.value !== clean) {
      dom.aiCoachCodeInput.value = clean;
    }
    if (dom.aiGradeCodeInput && dom.aiGradeCodeInput.value !== clean) {
      dom.aiGradeCodeInput.value = clean;
    }
  }

  function buildAiPayload(mode, q, studentAnswer) {
    const bronnenTekst = Array.isArray(q.bronnen)
      ? q.bronnen
          .map(function (b) {
            const parts = [];
            if (b.titel) parts.push(b.titel);
            if (b.omschrijving) parts.push(b.omschrijving);
            if (b.tekst) parts.push(String(b.tekst).slice(0, 800));
            return parts.join(" — ");
          })
          .join("\n")
          .slice(0, 1800)
      : "";

    return {
      mode: mode,
      classCode: loadClassCode(),
      studentAnswer: String(studentAnswer || "").trim().slice(0, 2500),
      question: {
        jaar: q.jaar,
        tijdvak: q.tijdvak,
        opgaveTitel: q.opgaveTitel,
        vraagnummer: q.vraagnummer,
        domein: q.domein,
        vraagtype: q.vraagtype,
        punten: q.punten,
        context: q.context || "",
        vraagtekst: q.vraagtekst || "",
        bronnenTekst: bronnenTekst,
        scorepunten: Array.isArray(q.scorepunten) ? q.scorepunten : [],
        modelantwoord: q.modelantwoord || "",
        examentip: q.examentip || "",
        aanvulling: q.aanvulling || ""
      }
    };
  }

  function generateDemoAiResponse(mode, q, studentAnswer) {
    const norm = normalizeText(studentAnswer);
    const analysis = analyzeAnswer(q, studentAnswer);

    if (mode === "coach") {
      const hasCause = findMatchedSignals(studentAnswer, CAUSE_EFFECT_SIGNALS).length > 0;
      const hasComp = findMatchedSignals(studentAnswer, COMPARISON_SIGNALS).length > 0;
      const hasSource = findMatchedSignals(studentAnswer, SOURCE_SIGNALS).length > 0 || /\d/.test(studentAnswer);
      const hits = [];
      const totalGroups = Array.isArray(q.kernbegrippen) ? q.kernbegrippen.length : 0;
      if (totalGroups > 0) {
        q.kernbegrippen.forEach(function (group) {
          if (Array.isArray(group) && group.some(function (syn) { return containsTerm(norm, syn); })) {
            hits.push(true);
          }
        });
      }

      const hulpvragen = [];
      if (totalGroups > 0 && hits.length < totalGroups) {
        hulpvragen.push(
          "Je noemt nog niet alle verwachte deelaspecten (" +
            hits.length +
            " van " +
            totalGroups +
            " kernpunten herkend). Welk onderdeel van de vraag of welk gedachtestreepje kun je nog verder uitwerken?"
        );
      }
      if ((q.vraagtype === "Verklaar / Leg uit" || q.vraagtype === "Beredeneer") && !hasCause) {
        hulpvragen.push(
          "Hoe leidt jouw eerste constatering precies tot het eindgevolg? Welke tussenstap kun je nog met 'doordat' of 'waardoor' verbinden?"
        );
      }
      if (q.vraagtype === "Vergelijk" && !hasComp) {
        hulpvragen.push(
          "Staan beide gebieden of situaties direct naast elkaar op hetzelfde kenmerk? Hoe zou je het contrast in één zin kunnen verwoorden?"
        );
      }
      if (q.checks && q.checks.bronverwijzing && !hasSource) {
        hulpvragen.push(
          "Welk concreet gegeven, getal of patroon uit de bron onderbouwt jouw redenering?"
        );
      }
      if (hulpvragen.length < 2) {
        hulpvragen.push(
          "Welk aardrijkskundig vakbegrip of schaalniveau maakt jouw formulering nog scherper en examengerichter?"
        );
      }
      if (hulpvragen.length < 2) {
        hulpvragen.push(
          "Lees de vraagzin nog eens streng na: beantwoord je exact wat het examenwerkwoord vraagt zonder overbodige zijsporen?"
        );
      }

      return {
        isDemo: true,
        sterkPunt:
          hits.length > 0
            ? "Je zet een goede basis neer en raakt al " + hits.length + " van de " + totalGroups + " inhoudelijke kernpunten."
            : "Je hebt een duidelijke eerste poging gedaan (" + analysis.words + " woorden) om de vraag te beantwoorden.",
        hulpvragen: hulpvragen.slice(0, 3),
        formuleertip:
          q.vraagtype === "Vergelijk"
            ? "Koppel beide kanten expliciet in één vergelijkende zin (bijv. met 'terwijl' of 'in tegenstelling tot')."
            : q.vraagtype === "Noem"
              ? "Houd het kort, overzichtelijk en geef precies het gevraagde aantal punten."
              : "Bouw je antwoord op als korte keten: oorzaak → mechanisme/proces → gevolg."
      };
    }

    // Demo-nakijken: schat per scorepunt op basis van woordoverlap / kernbegrippen
    const scorepunten = Array.isArray(q.scorepunten) ? q.scorepunten : [];
    const groups = Array.isArray(q.kernbegrippen) ? q.kernbegrippen : [];
    let total = 0;
    const beoordeling = scorepunten.map(function (sp, idx) {
      let matched = false;
      let partial = false;

      if (groups[idx] && Array.isArray(groups[idx])) {
        matched = groups[idx].some(function (syn) { return containsTerm(norm, syn); });
      }
      if (!matched) {
        const words = normalizeText(sp.beschrijving)
          .split(" ")
          .filter(function (w) {
            return w.length >= 6 && !["antwoord", "moet", "blijken", "gelijke", "strekking", "tussen", "waardoor", "worden", "uitspraak"].includes(w);
          });
        const unique = Array.from(new Set(words)).slice(0, 8);
        const hits = unique.filter(function (w) { return norm.includes(w); }).length;
        if (unique.length > 0 && hits >= 2) matched = true;
        else if (hits === 1) partial = true;
      }

      const status = matched ? "behaald" : partial ? "deels" : "gemist";
      const adviesVink = status === "behaald";
      if (adviesVink) total += Number(sp.punten) || 0;
      const toelichting =
        status === "behaald"
          ? "(Demo) Dit kernpunt lijkt aanwezig in jouw antwoord; controleer nog even de exacte formulering."
          : status === "deels"
            ? "(Demo) Je zit in de richting, maar controleer of de hele tussenstap en het juiste vakbegrip er staan."
            : "(Demo) Dit scorepunt wordt nog niet duidelijk herkend in jouw antwoord.";
      return { index: idx, status: status, adviesVink: adviesVink, toelichting: toelichting };
    });

    const clamped = Math.min(q.punten, total);
    return {
      isDemo: true,
      beoordeling: beoordeling,
      totaalVoorstel: clamped,
      samenvatting:
        "Voorbeeldbeoordeling (DEMO): " +
        clamped +
        " van de " +
        q.punten +
        " punten herkend. Koppel een Cloudflare Worker om echt met Gemini na te kijken."
    };
  }

  async function requestAi(mode, q, studentAnswer) {
    const aiMode = getAiMode();
    if (aiMode === "disabled") {
      throw new Error("AI-koppeling is nog niet geactiveerd.");
    }
    if (aiMode === "demo" || aiMode === "local-demo") {
      await new Promise(function (resolve) { setTimeout(resolve, 250); });
      return generateDemoAiResponse(mode, q, studentAnswer);
    }

    const payload = buildAiPayload(mode, q, studentAnswer);
    let res;
    try {
      res = await fetch(AI_CONFIG.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      throw new Error(FRIENDLY_AI_NETWORK_ERROR);
    }

    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      data = null;
    }

    if (!res.ok) {
      const err = new Error(
        formatFriendlyAiError(
          { message: data && data.message ? data.message : "" },
          "De AI-dienst gaf een foutmelding (" + res.status + ")."
        )
      );
      err.code = data && data.error ? data.error : "HTTP_" + res.status;
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function updateAiCoachUI(q) {
    if (!dom.aiCoachBox) return;
    const aiMode = getAiMode();
    if (aiMode === "disabled") {
      dom.aiCoachBox.hidden = true;
      return;
    }
    dom.aiCoachBox.hidden = false;

    const isDemo = aiMode === "demo" || aiMode === "local-demo";
    dom.aiCoachModeBadge.textContent = isDemo ? "DEMO · Anti-spoiler" : "Anti-spoiler";
    dom.aiCoachDesc.textContent = isDemo
      ? "Voorbeeldmodus (lokaal): probeer hieronder hoe de AI-coach socratische hulpvragen geeft zonder het antwoord te verklappen. Vul in app.js de Worker-URL in om live met Gemini te koppelen."
      : "Wil je gerichte denkvragen op basis van jouw eerste antwoord? De AI-coach verklapt het antwoord niet, maar helpt je ontbrekende stappen zelf te vinden.";

    const showCode = aiMode === "live" && (state.draft.needsClassCode || Boolean(AI_CONFIG.requireClassCode));
    dom.aiCoachCodeRow.hidden = !showCode;
    if (showCode) dom.aiCoachCodeInput.value = loadClassCode();

    dom.aiCoachBtn.disabled = Boolean(state.draft.aiBusy);
    clearNode(dom.aiCoachResult);

    if (state.draft.aiCoach && state.draft.aiCoachForAnswer === state.draft.firstAnswer) {
      const data = state.draft.aiCoach;
      dom.aiCoachResult.hidden = false;
      dom.aiCoachResult.classList.remove("ai-result-error");

      if (data.sterkPunt) {
        const strongWrap = el("div", "ai-result-section");
        strongWrap.appendChild(el("strong", "", "Wat al goed gaat"));
        strongWrap.appendChild(el("p", "", data.sterkPunt));
        dom.aiCoachResult.appendChild(strongWrap);
      }

      if (Array.isArray(data.hulpvragen) && data.hulpvragen.length > 0) {
        const qWrap = el("div", "ai-result-section");
        qWrap.appendChild(el("strong", "", "Hulpvragen voor jouw herschrijfronde"));
        const ol = el("ol", "ai-questions-list");
        data.hulpvragen.forEach(function (hq) {
          ol.appendChild(el("li", "", hq));
        });
        qWrap.appendChild(ol);
        dom.aiCoachResult.appendChild(qWrap);
      }

      if (data.formuleertip) {
        const tipWrap = el("div", "ai-result-section ai-result-tip");
        tipWrap.appendChild(el("strong", "", "Formuleertip"));
        tipWrap.appendChild(el("p", "", data.formuleertip));
        dom.aiCoachResult.appendChild(tipWrap);
      }
      dom.aiCoachBtn.textContent = "Vernieuw AI-hulpvragen";
    } else {
      dom.aiCoachResult.hidden = true;
      dom.aiCoachBtn.textContent = "Vraag AI-hulpvragen";
    }
  }

  function renderStep3AiQuestions() {
    if (!dom.step3AiQuestions) return;
    clearNode(dom.step3AiQuestions);
    const data = state.draft.aiCoach;
    if (!data || !Array.isArray(data.hulpvragen) || data.hulpvragen.length === 0) {
      dom.step3AiQuestions.hidden = true;
      return;
    }
    dom.step3AiQuestions.hidden = false;
    dom.step3AiQuestions.appendChild(el("strong", "ai-reminder-title", "AI-hulpvragen bij het herschrijven"));
    const ol = el("ol", "ai-questions-list");
    data.hulpvragen.forEach(function (hq) {
      ol.appendChild(el("li", "", hq));
    });
    dom.step3AiQuestions.appendChild(ol);
  }

  function updateAiGradeUI(q) {
    if (!dom.aiGradeBox) return;
    const aiMode = getAiMode();
    if (aiMode === "disabled") {
      dom.aiGradeBox.hidden = true;
      return;
    }
    dom.aiGradeBox.hidden = false;

    const isDemo = aiMode === "demo" || aiMode === "local-demo";
    dom.aiGradeModeBadge.textContent = isDemo ? "DEMO · jij houdt de eindcontrole" : "jij houdt de eindcontrole";
    dom.aiGradeDesc.textContent = isDemo
      ? "Voorbeeldmodus (lokaal): bekijk hoe een voorlopige AI-beoordeling per scorepunt verschijnt. Vul in app.js de Worker-URL in om live met Gemini na te kijken."
      : "Laat AI je definitieve antwoord per scorepunt langs het correctievoorschrift leggen. Controleer het voorstel altijd zelf.";

    const showCode = aiMode === "live" && (state.draft.needsClassCode || Boolean(AI_CONFIG.requireClassCode));
    dom.aiGradeCodeRow.hidden = !showCode;
    if (showCode) dom.aiGradeCodeInput.value = loadClassCode();

    dom.aiGradeBtn.disabled = Boolean(state.draft.aiBusy);
    clearNode(dom.aiGradeSummary);

    if (state.draft.aiGrade && state.draft.aiGradeForAnswer === state.draft.revisedAnswer) {
      const g = state.draft.aiGrade;
      dom.aiGradeSummary.hidden = false;
      dom.aiGradeSummary.classList.remove("ai-result-error");
      dom.aiGradeSummary.appendChild(
        el("strong", "", "AI-voorstel: " + g.totaalVoorstel + " / " + q.punten + " punten")
      );
      dom.aiGradeSummary.appendChild(el("p", "", g.samenvatting || ""));
      dom.applyAiScoreBtn.hidden = false;
      dom.aiGradeBtn.textContent = "Opnieuw laten nakijken";
    } else {
      dom.aiGradeSummary.hidden = true;
      dom.applyAiScoreBtn.hidden = true;
      dom.aiGradeBtn.textContent = "Laat AI mijn antwoord nakijken";
    }
  }

  async function handleAiCoachClick() {
    const q = getCurrentQuestion();
    const answer = state.draft.firstAnswer || dom.firstAnswerInput.value.trim();
    if (!q || answer.length < 3 || state.draft.aiBusy) return;

    state.draft.aiBusy = true;
    dom.aiCoachBtn.disabled = true;
    dom.aiCoachStatus.textContent = "AI denkt even mee...";
    dom.aiCoachResult.classList.remove("ai-result-error");

    try {
      const result = await requestAi("coach", q, answer);
      state.draft.aiCoach = result;
      state.draft.aiCoachForAnswer = answer;
      dom.aiCoachStatus.textContent = result && result.isDemo ? "Voorbeeldhulpvragen geladen (DEMO)." : "Hulpvragen klaar.";
      updateAiCoachUI(q);
    } catch (err) {
      if (err && err.code === "CLASS_CODE_REQUIRED") {
        state.draft.needsClassCode = true;
      }
      dom.aiCoachStatus.textContent = "";
      updateAiCoachUI(q);
      dom.aiCoachResult.hidden = false;
      dom.aiCoachResult.classList.add("ai-result-error");
      clearNode(dom.aiCoachResult);
      dom.aiCoachResult.appendChild(
        el("p", "", formatFriendlyAiError(err, "Kon geen AI-hulpvragen ophalen."))
      );
    } finally {
      state.draft.aiBusy = false;
      dom.aiCoachBtn.disabled = false;
    }
  }

  async function handleAiGradeClick() {
    const q = getCurrentQuestion();
    const answer = state.draft.revisedAnswer || dom.revisedAnswerInput.value.trim() || state.draft.firstAnswer;
    if (!q || !answer || state.draft.aiBusy) return;

    state.draft.aiBusy = true;
    dom.aiGradeBtn.disabled = true;
    dom.aiGradeStatus.textContent = "AI kijkt na...";
    dom.aiGradeSummary.classList.remove("ai-result-error");

    try {
      const result = await requestAi("grade", q, answer);
      state.draft.aiGrade = result;
      state.draft.aiGradeForAnswer = answer;
      dom.aiGradeStatus.textContent = result && result.isDemo ? "Voorbeeldbeoordeling geladen (DEMO)." : "Nakijkvoorstel klaar.";
      updateAiGradeUI(q);
      renderRubric(q);
    } catch (err) {
      if (err && err.code === "CLASS_CODE_REQUIRED") {
        state.draft.needsClassCode = true;
      }
      dom.aiGradeStatus.textContent = "";
      updateAiGradeUI(q);
      dom.aiGradeSummary.hidden = false;
      dom.aiGradeSummary.classList.add("ai-result-error");
      clearNode(dom.aiGradeSummary);
      dom.aiGradeSummary.appendChild(
        el("p", "", formatFriendlyAiError(err, "Kon antwoord niet laten nakijken."))
      );
    } finally {
      state.draft.aiBusy = false;
      dom.aiGradeBtn.disabled = false;
    }
  }

  function applyAiScoreCheckboxes() {
    const q = getCurrentQuestion();
    const grade = state.draft.aiGrade;
    if (!q || !grade || !Array.isArray(grade.beoordeling)) return;

    q.scorepunten.forEach(function (_sp, idx) {
      const item = grade.beoordeling.find(function (b) { return Number(b.index) === idx; });
      state.draft.checkedIndices[idx] = Boolean(item && item.adviesVink);
    });
    renderRubric(q);
    persistCurrentQuestionScore(q);
    dom.aiGradeStatus.textContent = "AI-vinkjes overgenomen — pas gerust aan als je het ergens anders over denkt.";
  }

  function enterStep2() {
    const q = getCurrentQuestion();
    const first = dom.firstAnswerInput.value.trim();
    if (!q || first.length < 3) return;

    if (first !== state.draft.aiCoachForAnswer) {
      state.draft.aiCoach = null;
      state.draft.aiCoachForAnswer = "";
    }
    state.draft.firstAnswer = first;
    state.draft.analysis = analyzeAnswer(q, first);
    if (!state.draft.revisedAnswer) {
      state.draft.revisedAnswer = first;
    }

    dom.step2FirstAnswerPreview.textContent = first;
    dom.aiCoachStatus.textContent = "";

    // Feedbackkaarten
    clearNode(dom.feedbackList);
    state.draft.analysis.items.forEach(function (item) {
      const card = el("div", "feedback-card " + item.status);
      const iconChar = item.status === "ok" ? "✓" : item.status === "warn" ? "!" : "i";
      card.appendChild(el("span", "feedback-icon", iconChar));
      const body = el("div", "feedback-body");
      body.appendChild(el("strong", "", item.title));
      body.appendChild(el("p", "", item.message));
      card.appendChild(body);
      dom.feedbackList.appendChild(card);
    });

    updateAiCoachUI(q);

    // Zelfcheck-vinkjes
    const questions = getSelfCheckQuestions(q);
    clearNode(dom.selfCheckList);
    questions.forEach(function (labelText, idx) {
      const label = el("label", "selfcheck-item");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = Boolean(state.draft.selfChecks[idx]);
      input.addEventListener("change", function () {
        state.draft.selfChecks[idx] = input.checked;
      });
      label.appendChild(input);
      label.appendChild(el("span", "", labelText));
      dom.selfCheckList.appendChild(label);
    });

    showStep(2);
  }

  function enterStep3() {
    dom.step3FirstAnswerPreview.textContent = state.draft.firstAnswer;
    dom.revisedAnswerInput.value = state.draft.revisedAnswer || state.draft.firstAnswer;
    updateRevisedWordCount();

    clearNode(dom.step3FeedbackSummary);
    if (state.draft.analysis && state.draft.analysis.items) {
      state.draft.analysis.items.forEach(function (item) {
        const chip = el("div", "mini-feedback-item " + item.status, item.title);
        dom.step3FeedbackSummary.appendChild(chip);
      });
    }

    renderStep3AiQuestions();
    showStep(3);
  }

  function enterStep4(gaveUp) {
    const q = getCurrentQuestion();
    if (!q) return;

    state.draft.gaveUp = Boolean(gaveUp);
    const revised = dom.revisedAnswerInput.value.trim();
    const finalAnswer = revised || state.draft.firstAnswer;
    if (finalAnswer !== state.draft.aiGradeForAnswer) {
      state.draft.aiGrade = null;
      state.draft.aiGradeForAnswer = "";
    }
    state.draft.revisedAnswer = finalAnswer;
    dom.aiGradeStatus.textContent = "";

    dom.step4FinalAnswer.textContent = state.draft.gaveUp
      ? state.draft.revisedAnswer + "\n\n(Gekozen om het nakijkmodel direct te bekijken.)"
      : state.draft.revisedAnswer;
    dom.step4FirstAnswer.textContent = state.draft.firstAnswer;

    dom.step4IntroDesc.textContent = state.draft.gaveUp
      ? "Bekijk rustig de scorepunten en het voorbeeldantwoord. Vink alleen punten aan die echt al in jouw antwoord stonden — je score wordt pas opgeslagen zodra je een punt aanvinkt of op bevestigen klikt."
      : "Vink eerlijk per deelpunt aan wat echt in jouw definitieve antwoord staat (of een antwoord van gelijke strekking). Je score wordt opgeslagen zodra je een punt aanvinkt of bevestigt.";

    // Reset of behoud vinkjes binnen huidige vraagpoging
    if (state.draft.checkedIndices.length !== q.scorepunten.length) {
      state.draft.checkedIndices = q.scorepunten.map(function () {
        return false;
      });
    }

    const alreadySaved = state.sessionResults.some(function (r) {
      return r.sessionIndex === state.sessionIndex;
    });
    state.draft.scoreSaved = alreadySaved;

    updateAiGradeUI(q);
    renderRubric(q);
    renderModelAnswer(dom.step4ModelAnswer, q.modelantwoord);
    dom.step4ExamTip.textContent = q.examentip || "";
    updateNextQuestionBtnLabel();
    showStep(4);
  }

  function updateNextQuestionBtnLabel() {
    const isLast = state.sessionIndex >= state.sessionQueue.length - 1;
    if (!state.draft.scoreSaved) {
      dom.nextQuestionBtn.textContent = isLast
        ? "Bevestig score & bekijk resultaat →"
        : "Bevestig score & volgende →";
    } else {
      dom.nextQuestionBtn.textContent = isLast
        ? "Bekijk sessieresultaat →"
        : "Volgende vraag →";
    }
  }

  function renderRubric(q) {
    if (dom.rubricAanvulling) {
      if (q.aanvulling) {
        dom.rubricAanvulling.textContent = q.aanvulling;
        dom.rubricAanvulling.hidden = false;
      } else {
        dom.rubricAanvulling.textContent = "";
        dom.rubricAanvulling.hidden = true;
      }
    }
    const aiAssessments =
      state.draft.aiGrade &&
      state.draft.aiGradeForAnswer === state.draft.revisedAnswer &&
      Array.isArray(state.draft.aiGrade.beoordeling)
        ? state.draft.aiGrade.beoordeling
        : null;

    clearNode(dom.rubricList);
    q.scorepunten.forEach(function (sp, idx) {
      const isChecked = Boolean(state.draft.checkedIndices[idx]);
      const label = el("label", "rubric-item" + (isChecked ? " checked" : ""));
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = isChecked;
      checkbox.addEventListener("change", function () {
        state.draft.checkedIndices[idx] = checkbox.checked;
        label.classList.toggle("checked", checkbox.checked);
        persistCurrentQuestionScore(q);
      });

      const textWrap = el("div", "rubric-item-text");
      textWrap.appendChild(el("span", "rubric-pts", "+" + sp.punten + " pt"));
      textWrap.appendChild(document.createTextNode(sp.beschrijving));

      if (aiAssessments) {
        const aiItem = aiAssessments.find(function (b) { return Number(b.index) === idx; });
        if (aiItem) {
          const note = el("div", "rubric-ai-note");
          const badgeLabel =
            aiItem.status === "behaald"
              ? "AI: Behaald"
              : aiItem.status === "deels"
                ? "AI: Deels (0 pt)"
                : "AI: Gemist";
          note.appendChild(el("span", "ai-status-badge " + aiItem.status, badgeLabel));
          note.appendChild(document.createTextNode(" " + (aiItem.toelichting || "")));
          textWrap.appendChild(note);
        }
      }

      label.appendChild(checkbox);
      label.appendChild(textWrap);
      dom.rubricList.appendChild(label);
    });
    updateLiveScorePill(q);
  }

  function calculateDraftScore(q) {
    let score = 0;
    q.scorepunten.forEach(function (sp, idx) {
      if (state.draft.checkedIndices[idx]) {
        score += Number(sp.punten) || 0;
      }
    });
    return Math.min(score, q.punten);
  }

  function updateLiveScorePill(q) {
    const score = calculateDraftScore(q);
    if (state.draft.scoreSaved) {
      dom.liveScorePill.textContent = score + " / " + q.punten + " punten · opgeslagen";
      dom.liveScorePill.classList.remove("is-provisional");
    } else {
      dom.liveScorePill.textContent = score + " / " + q.punten + " punten (voorlopig)";
      dom.liveScorePill.classList.add("is-provisional");
    }
  }

  function persistCurrentQuestionScore(q) {
    const score = calculateDraftScore(q);
    state.draft.scoreSaved = true;
    updateLiveScorePill(q);
    updateNextQuestionBtnLabel();

    const prev = state.progress[q.id];
    const attempts = prev && prev.attempts ? prev.attempts : 0;
    // Tel 1 poging per geopende vraag in de sessie (niet bij elk vinkje)
    const alreadyRecordedInSession = state.sessionResults.some(function (r) {
      return r.sessionIndex === state.sessionIndex;
    });

    state.progress[q.id] = {
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      lastScore: score,
      maxPunten: q.punten,
      attempts: alreadyRecordedInSession ? attempts : attempts + 1,
      checkedIndices: state.draft.checkedIndices.slice(),
      lastUpdated: new Date().toISOString(),
      gaveUp: state.draft.gaveUp
    };
    saveProgress();

    const record = {
      sessionIndex: state.sessionIndex,
      question: q,
      score: score,
      maxPunten: q.punten,
      gaveUp: state.draft.gaveUp
    };
    const existingIdx = state.sessionResults.findIndex(function (r) {
      return r.sessionIndex === state.sessionIndex;
    });
    if (existingIdx >= 0) {
      state.sessionResults[existingIdx] = record;
    } else {
      state.sessionResults.push(record);
    }
    updateGlobalBadges();
    updateSessionNavButtons();
  }

  function goToNextQuestion() {
    const q = getCurrentQuestion();
    if (q && state.currentStep === 4 && !state.draft.scoreSaved) {
      persistCurrentQuestionScore(q);
    }
    if (state.sessionIndex < state.sessionQueue.length - 1) {
      state.sessionIndex++;
      loadCurrentQuestion();
    } else {
      showStep("summary");
    }
  }

  function renderSessionSummary() {
    let totalEarned = 0;
    let totalPossible = 0;
    const weakInSession = [];

    clearNode(dom.summaryList);
    state.sessionResults.forEach(function (res) {
      totalEarned += res.score;
      totalPossible += res.maxPunten;
      if (res.score < res.maxPunten) {
        weakInSession.push(res.question);
      }

      const row = el("div", "summary-row");
      const left = el("div");
      left.appendChild(
        el(
          "strong",
          "",
          res.question.jaar + " · " + res.question.tijdvak + " · Vraag " + res.question.vraagnummer
        )
      );
      left.appendChild(
        el("div", "hint-muted", res.question.domein + " · " + res.question.vraagtype)
      );
      row.appendChild(left);
      row.appendChild(
        el(
          "span",
          scoreBadgeClass(res.score, res.maxPunten),
          res.score + " / " + res.maxPunten + " pt"
        )
      );
      dom.summaryList.appendChild(row);
    });

    const pct = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;
    dom.summaryScoreTitle.textContent =
      totalEarned + " / " + totalPossible + " punten (" + pct + "%)";

    if (pct >= 80) {
      dom.summaryMessage.textContent =
        "Sterk geformuleerd! Je zet duidelijke redeneerketens en vakbegrippen neer.";
    } else if (pct >= 50) {
      dom.summaryMessage.textContent =
        "Goede basis. Bekijk de gemiste deelpunten en oefen die vragen nog eens scherp door.";
    } else {
      dom.summaryMessage.textContent =
        "Mooi oefenmoment! Gebruik de spiekkaart en probeer de zwakste vragen nogmaals in eigen woorden te formuleren.";
    }

    if (weakInSession.length > 0) {
      dom.summaryWeakBtn.hidden = false;
      dom.summaryWeakBtn.onclick = function () {
        startSession(weakInSession);
      };
    } else {
      dom.summaryWeakBtn.hidden = true;
    }
  }

  // --------------------------------------------------------------------------
  // Voortgangsoverzicht renderen
  // --------------------------------------------------------------------------
  function renderBreakdown(container, labels, fieldName) {
    clearNode(container);
    const results = [];

    labels.forEach(function (label) {
      const qs = allQuestions.filter(function (q) {
        return q[fieldName] === label;
      });
      let earned = 0;
      let possible = 0;
      let attempted = 0;
      qs.forEach(function (q) {
        const entry = state.progress[q.id];
        if (entry && entry.attempts > 0) {
          attempted++;
          earned += Number(entry.lastScore) || 0;
          possible += Number(entry.maxPunten) || q.punten;
        }
      });

      const pct = possible > 0 ? Math.round((earned / possible) * 100) : null;
      if (pct !== null) {
        results.push({ label: label, pct: pct, earned: earned, possible: possible });
      }

      const row = el("div", "breakdown-row");
      const head = el("div", "breakdown-row-head");
      head.appendChild(el("strong", "", label));
      if (qs.length === 0) {
        head.appendChild(el("span", "hint-muted", "Nog geen vragen geladen"));
      } else if (pct === null) {
        head.appendChild(el("span", "hint-muted", "0 / " + qs.length + " geoefend"));
      } else {
        head.appendChild(
          el("span", "", pct + "% (" + earned + "/" + possible + " pt · " + attempted + "/" + qs.length + ")")
        );
      }
      row.appendChild(head);

      const bar = el("div", "breakdown-bar");
      const fillClass =
        pct === null ? "breakdown-fill" : pct >= 80 ? "breakdown-fill ok" : pct >= 45 ? "breakdown-fill mid" : "breakdown-fill low";
      const fill = el("div", fillClass);
      fill.style.width = (pct === null ? 0 : pct) + "%";
      bar.appendChild(fill);
      row.appendChild(bar);
      container.appendChild(row);
    });

    return results;
  }

  function renderProgressView() {
    updateGlobalBadges();
    const stats = computeOverallStats();
    dom.progTotalPct.textContent = stats.pct === null ? "–" : stats.pct + "%";
    dom.progTotalPoints.textContent = stats.earned + " / " + stats.possible + " punten behaald";
    dom.progAttemptedCount.textContent = stats.attempted + " / " + stats.total;
    dom.progRemainingCount.textContent = "Nog " + Math.max(0, stats.total - stats.attempted) + " te gaan";

    const domainScores = renderBreakdown(dom.domainBreakdown, DOMEINEN, "domein");
    const typeScores = renderBreakdown(dom.typeBreakdown, VRAAGTYPEN, "vraagtype");

    // Waar zit de meeste puntenwinst?
    const combined = domainScores
      .map(function (d) {
        return { kind: "Domein", label: d.label, pct: d.pct };
      })
      .concat(
        typeScores.map(function (t) {
          return { kind: "Vraagtype", label: t.label, pct: t.pct };
        })
      );

    if (combined.length === 0) {
      dom.progFocusArea.textContent = "Nog geen data";
      dom.progFocusHint.textContent = "Oefen een vraag om persoonlijk advies te krijgen.";
    } else {
      combined.sort(function (a, b) {
        return a.pct - b.pct;
      });
      const lowest = combined[0];
      dom.progFocusArea.textContent = lowest.label + " (" + lowest.pct + "%)";
      dom.progFocusHint.textContent =
        lowest.pct === 100
          ? "Je scoort overal voluit! Klaar voor meer examenvragen."
          : lowest.kind + " met de laagste score — hier valt nu de meeste winst te behalen.";
    }

    const weak = getWeakQuestions(allQuestions);
    dom.progPracticeWeakBtn.hidden = weak.length === 0;
    dom.progPracticeWeakBtn.onclick = function () {
      startSession(weak);
    };

    // Overzicht per vraag (met zoek-/status-/domeinfilter)
    renderProgressQuestionTable();
  }

  function renderProgressQuestionTable() {
    clearNode(dom.progressQuestionTable);
    const searchNorm = normalizeText(state.progressFilters.search || "");
    const statusFilter = state.progressFilters.status || "alles";
    const domainFilter = state.progressFilters.domein || "alles";

    const list = sortOrdered(allQuestions).filter(function (q) {
      if (domainFilter !== "alles" && q.domein !== domainFilter) return false;
      const st = getQuestionStatus(q);
      if (statusFilter === "attempted" && st === "unseen") return false;
      if (statusFilter === "unseen" && st !== "unseen") return false;
      if (statusFilter === "refresh" && st !== "refresh") return false;
      if (statusFilter === "mastered" && st !== "mastered") return false;
      if (searchNorm) {
        const hay = normalizeText(
          [q.opgaveTitel, formatYearTerm(q), "vraag " + q.vraagnummer, q.domein, q.vraagtype].join(" ")
        );
        if (!hay.includes(searchNorm)) return false;
      }
      return true;
    });

    if (list.length === 0) {
      const empty = el("div", "empty-state");
      empty.appendChild(el("p", "", "Geen vragen gevonden binnen deze voortgangsfilters."));
      dom.progressQuestionTable.appendChild(empty);
      return;
    }

    list.forEach(function (q) {
      const entry = state.progress[q.id];
      const row = el("div", "pq-row");

      const main = el("div", "pq-main");
      main.appendChild(el("strong", "", q.opgaveTitel));
      main.appendChild(
        el(
          "span",
          "hint-muted",
          formatYearTerm(q) + " · Vraag " + q.vraagnummer + " · " + q.domein + " · " + q.vraagtype
        )
      );
      row.appendChild(main);

      const actions = el("div", "pq-actions");
      if (entry && entry.attempts > 0) {
        actions.appendChild(
          el(
            "span",
            scoreBadgeClass(entry.lastScore, entry.maxPunten),
            entry.lastScore + " / " + entry.maxPunten + " pt"
          )
        );
      } else {
        actions.appendChild(el("span", "badge", "Nog niet geoefend"));
      }

      const btn = el("button", "btn btn-outline btn-sm", entry ? "Opnieuw" : "Start");
      btn.type = "button";
      btn.addEventListener("click", function () {
        startSession([q]);
      });
      actions.appendChild(btn);
      row.appendChild(actions);

      dom.progressQuestionTable.appendChild(row);
    });
  }

  function showProgressTransferStatus(msg, kind) {
    if (!dom.progressTransferStatus) return;
    dom.progressTransferStatus.textContent = msg;
    dom.progressTransferStatus.className = "progress-transfer-status" + (kind ? " " + kind : "");
    dom.progressTransferStatus.hidden = false;
  }

  function exportProgressBackup() {
    const payload = {
      app: "ak-oudf-examentrainer",
      niveau: STORAGE_KEY.startsWith("havo") ? "havo" : "vwo",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: state.progress
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = "ak-oudf-" + payload.niveau + "-voortgang-" + stamp + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showProgressTransferStatus("Back-up gedownload (" + Object.keys(state.progress).length + " opgeslagen vragen).", "ok");
  }

  function importProgressFromText(rawText) {
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (_) {
      showProgressTransferStatus("Dit bestand bevat geen geldige JSON-back-up.", "error");
      return false;
    }
    const sourceObj =
      parsed && typeof parsed === "object" && parsed.progress && typeof parsed.progress === "object"
        ? parsed.progress
        : null;
    if (!sourceObj) {
      showProgressTransferStatus("Ongeldig back-upformaat: voortgangsgegevens ontbreken.", "error");
      return false;
    }
    const validIds = new Set(allQuestions.map(function (q) { return q.id; }));
    let importedCount = 0;
    const nextProgress = Object.assign({}, state.progress);
    Object.keys(sourceObj).forEach(function (id) {
      if (!validIds.has(id)) return;
      const entry = sourceObj[id];
      if (!entry || typeof entry !== "object") return;
      const maxP = Number(entry.maxPunten) || 1;
      const lastS = Math.max(0, Math.min(maxP, Number(entry.lastScore) || 0));
      const bestS = Math.max(lastS, Math.min(maxP, Number(entry.bestScore) || lastS));
      nextProgress[id] = {
        bestScore: bestS,
        lastScore: lastS,
        maxPunten: maxP,
        attempts: Math.max(1, Number(entry.attempts) || 1),
        checkedIndices: Array.isArray(entry.checkedIndices) ? entry.checkedIndices.map(Boolean) : [],
        lastUpdated: typeof entry.lastUpdated === "string" ? entry.lastUpdated : new Date().toISOString(),
        gaveUp: Boolean(entry.gaveUp)
      };
      importedCount++;
    });
    if (importedCount === 0) {
      showProgressTransferStatus("Geen bijbehorende vragen gevonden in deze back-up (controleer of het juiste niveau is gekozen).", "error");
      return false;
    }
    state.progress = nextProgress;
    saveProgress();
    renderProgressView();
    showProgressTransferStatus("Back-up geïmporteerd: " + importedCount + " vragen bijgewerkt.", "ok");
    return true;
  }

  // --------------------------------------------------------------------------
  // Event listeners koppelen
  // --------------------------------------------------------------------------
  function bindEvents() {
    dom.brandHomeBtn.addEventListener("click", function () {
      switchView("start");
    });
    dom.navStartBtn.addEventListener("click", function () {
      switchView("start");
    });
    dom.navProgressBtn.addEventListener("click", function () {
      switchView("progress");
    });
    dom.openSpiekkaartBtn.addEventListener("click", function () {
      openModal("spiekkaartModal");
    });
    dom.openSpiekkaartInlineBtn.addEventListener("click", function () {
      openModal("spiekkaartModal");
    });

    // Filters
    if (dom.filterSearch) {
      dom.filterSearch.addEventListener("input", function () {
        state.filters.search = dom.filterSearch.value;
        renderStartView();
      });
    }
    dom.filterDomein.addEventListener("change", function () {
      state.filters.domein = dom.filterDomein.value;
      renderStartView();
    });
    dom.filterVraagtype.addEventListener("change", function () {
      state.filters.vraagtype = dom.filterVraagtype.value;
      renderStartView();
    });
    dom.filterJaarTijdvak.addEventListener("change", function () {
      state.filters.jaarTijdvak = dom.filterJaarTijdvak.value;
      renderStartView();
    });
    if (dom.filterStatus) {
      dom.filterStatus.addEventListener("change", function () {
        state.filters.status = dom.filterStatus.value;
        renderStartView();
      });
    }
    if (dom.filterPunten) {
      dom.filterPunten.addEventListener("change", function () {
        state.filters.punten = dom.filterPunten.value;
        renderStartView();
      });
    }
    if (dom.filterOpgave) {
      dom.filterOpgave.addEventListener("change", function () {
        state.filters.opgaveKey = dom.filterOpgave.value;
        renderStartView();
      });
    }
    document.querySelectorAll('input[name="practiceMode"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        if (radio.checked) {
          state.filters.mode = radio.value;
          renderStartView();
        }
      });
    });
    dom.resetFiltersBtn.addEventListener("click", resetFilters);
    dom.startSessionBtn.addEventListener("click", function () {
      startSession(getSessionPool());
    });
    if (dom.mobileStartSessionBtn) {
      dom.mobileStartSessionBtn.addEventListener("click", function () {
        startSession(getSessionPool());
      });
    }
    if (dom.toggleAllGroupsBtn) {
      dom.toggleAllGroupsBtn.addEventListener("click", function () {
        state.allAccordionsExpanded = !state.allAccordionsExpanded;
        dom.questionList.querySelectorAll("details.opgave-accordion").forEach(function (d) {
          d.open = state.allAccordionsExpanded;
        });
        dom.toggleAllGroupsBtn.textContent = state.allAccordionsExpanded
          ? "Alles inklappen"
          : "Alles uitklappen";
      });
    }

    // Oefenflow
    dom.backToStartBtn.addEventListener("click", function () {
      switchView("start");
    });
    if (dom.prevQuestionTopBtn) {
      dom.prevQuestionTopBtn.addEventListener("click", goToPrevQuestion);
    }
    if (dom.skipQuestionTopBtn) {
      dom.skipQuestionTopBtn.addEventListener("click", skipOrNextQuestion);
    }
    if (dom.mobileJumpSourcesBtn) {
      dom.mobileJumpSourcesBtn.addEventListener("click", function () {
        if (dom.sourcesBox && !dom.sourcesBox.hidden) {
          dom.sourcesBox.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    dom.closeVerbTooltipBtn.addEventListener("click", function () {
      dom.verbTooltip.hidden = true;
      const btn = dom.questionCard.querySelector(".verb-highlight");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });

    dom.firstAnswerInput.addEventListener("input", updateFirstAnswerControls);
    dom.firstAnswerInput.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter" && !dom.toStep2Btn.disabled) {
        ev.preventDefault();
        enterStep2();
      }
    });
    dom.toStep2Btn.addEventListener("click", enterStep2);

    if (dom.aiCoachBtn) {
      dom.aiCoachBtn.addEventListener("click", handleAiCoachClick);
    }
    if (dom.aiGradeBtn) {
      dom.aiGradeBtn.addEventListener("click", handleAiGradeClick);
    }
    if (dom.applyAiScoreBtn) {
      dom.applyAiScoreBtn.addEventListener("click", applyAiScoreCheckboxes);
    }
    if (dom.aiCoachCodeInput) {
      dom.aiCoachCodeInput.addEventListener("input", function () {
        saveClassCode(dom.aiCoachCodeInput.value);
      });
    }
    if (dom.aiGradeCodeInput) {
      dom.aiGradeCodeInput.addEventListener("input", function () {
        saveClassCode(dom.aiGradeCodeInput.value);
      });
    }

    dom.toggleHintBtn.addEventListener("click", function () {
      const open = dom.hintContent.hidden;
      dom.hintContent.hidden = !open;
      dom.toggleHintBtn.setAttribute("aria-expanded", String(open));
      dom.toggleHintBtn.textContent = open ? "Verberg formuleerhint" : "Toon formuleerhint";
    });
    dom.backToStep1Btn.addEventListener("click", function () {
      showStep(1);
    });
    dom.toStep3Btn.addEventListener("click", enterStep3);

    dom.revisedAnswerInput.addEventListener("input", function () {
      state.draft.revisedAnswer = dom.revisedAnswerInput.value;
      updateRevisedWordCount();
    });
    dom.revisedAnswerInput.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
        ev.preventDefault();
        enterStep4(false);
      }
    });
    dom.toggleHintStep3Btn.addEventListener("click", function () {
      const open = dom.hintContentStep3.hidden;
      dom.hintContentStep3.hidden = !open;
      dom.toggleHintStep3Btn.setAttribute("aria-expanded", String(open));
      dom.toggleHintStep3Btn.textContent = open ? "Verberg formuleerhint" : "Toon formuleerhint";
    });
    dom.backToStep2Btn.addEventListener("click", function () {
      showStep(2);
    });
    dom.toStep4Btn.addEventListener("click", function () {
      enterStep4(false);
    });
    dom.giveUpBtn.addEventListener("click", function () {
      enterStep4(true);
    });

    dom.compareFirstToggle.addEventListener("change", function () {
      dom.step4FirstCompareBox.hidden = !dom.compareFirstToggle.checked;
    });
    dom.backToStep3Btn.addEventListener("click", function () {
      showStep(3);
    });
    dom.nextQuestionBtn.addEventListener("click", goToNextQuestion);

    // Samenvatting
    dom.summaryProgressBtn.addEventListener("click", function () {
      switchView("progress");
    });
    dom.summaryHomeBtn.addEventListener("click", function () {
      switchView("start");
    });

    // Voortgangsfilters & back-up export/import
    if (dom.progSearchInput) {
      dom.progSearchInput.addEventListener("input", function () {
        state.progressFilters.search = dom.progSearchInput.value;
        renderProgressQuestionTable();
      });
    }
    if (dom.progStatusFilter) {
      dom.progStatusFilter.addEventListener("change", function () {
        state.progressFilters.status = dom.progStatusFilter.value;
        renderProgressQuestionTable();
      });
    }
    if (dom.progDomainFilter) {
      dom.progDomainFilter.addEventListener("change", function () {
        state.progressFilters.domein = dom.progDomainFilter.value;
        renderProgressQuestionTable();
      });
    }
    if (dom.exportProgressBtn) {
      dom.exportProgressBtn.addEventListener("click", exportProgressBackup);
    }
    if (dom.importProgressBtn && dom.importProgressInput) {
      dom.importProgressBtn.addEventListener("click", function () {
        dom.importProgressInput.value = "";
        dom.importProgressInput.click();
      });
      dom.importProgressInput.addEventListener("change", function () {
        const file = dom.importProgressInput.files && dom.importProgressInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          importProgressFromText(String(reader.result || ""));
        };
        reader.onerror = function () {
          showProgressTransferStatus("Kon het geselecteerde bestand niet lezen.", "error");
        };
        reader.readAsText(file, "utf-8");
      });
    }

    // Voortgang reset (tweetraps-bevestiging)
    dom.resetProgressBtn.addEventListener("click", function () {
      dom.resetProgressBtn.hidden = true;
      dom.resetConfirmBox.hidden = false;
    });
    dom.cancelResetBtn.addEventListener("click", function () {
      dom.resetConfirmBox.hidden = true;
      dom.resetProgressBtn.hidden = false;
    });
    dom.confirmResetBtn.addEventListener("click", function () {
      state.progress = {};
      saveProgress();
      dom.resetConfirmBox.hidden = true;
      dom.resetProgressBtn.hidden = false;
      renderProgressView();
    });

    // Modals sluiten & tabs
    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(btn.getAttribute("data-close-modal"));
      });
    });

    [dom.spiekkaartModal, dom.imageModal].forEach(function (backdrop) {
      backdrop.addEventListener("click", function (ev) {
        if (ev.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    function openCurrentKaartenkatern() {
      const q = getCurrentQuestion();
      if (!q) return;
      const key = q.jaar + "|" + q.tijdvak;
      if (isLocalMediaMissing(key)) {
        const eb = examenbladLinks[key];
        if (eb && eb.url) {
          window.open(eb.url, "_blank", "noopener,noreferrer");
        }
        return;
      }
      const kkSrc = Array.isArray(q.bronnen)
        ? q.bronnen.find(function (b) { return b && b.kaartenkaternKey === key; })
        : null;
      const startIdx = kkSrc
        ? findBestKaartenkaternIndex(kaartenkaterns[key], kkSrc.omschrijving || "")
        : 0;
      openKaartenkaternViewer(
        key,
        kkSrc && kkSrc.omschrijving ? kkSrc.omschrijving : "Officieel kaartenkatern bij " + q.jaar + " · " + q.tijdvak,
        startIdx
      );
    }

    if (dom.openKaartenkaternTopBtn) {
      dom.openKaartenkaternTopBtn.addEventListener("click", openCurrentKaartenkatern);
    }
    if (dom.openKaartenkaternSourcesBtn) {
      dom.openKaartenkaternSourcesBtn.addEventListener("click", openCurrentKaartenkatern);
    }

    // Viewer-navigatie, zoom & drag-to-pan
    dom.imgPrevBtn.addEventListener("click", function () {
      if (viewerState.index > 0) {
        viewerState.index--;
        renderViewerItem();
      }
    });
    dom.imgNextBtn.addEventListener("click", function () {
      if (viewerState.index < viewerState.items.length - 1) {
        viewerState.index++;
        renderViewerItem();
      }
    });
    dom.imageModalPageSelect.addEventListener("change", function () {
      viewerState.index = Number(dom.imageModalPageSelect.value) || 0;
      renderViewerItem();
    });
    dom.imgZoomInBtn.addEventListener("click", function () {
      stepViewerZoom(1);
    });
    dom.imgZoomOutBtn.addEventListener("click", function () {
      stepViewerZoom(-1);
    });
    dom.imgZoomFitBtn.addEventListener("click", function () {
      applyViewerZoom(0);
    });

    dom.imageModalViewport.addEventListener("mousedown", function (ev) {
      if (viewerState.zoom <= 0 || ev.button !== 0) return;
      viewerState.isDragging = true;
      viewerState.dragMoved = false;
      viewerState.dragStartX = ev.clientX;
      viewerState.dragStartY = ev.clientY;
      viewerState.scrollStartLeft = dom.imageModalViewport.scrollLeft;
      viewerState.scrollStartTop = dom.imageModalViewport.scrollTop;
      dom.imageModalViewport.classList.add("is-dragging");
      ev.preventDefault();
    });
    window.addEventListener("mousemove", function (ev) {
      if (!viewerState.isDragging) return;
      const dx = ev.clientX - viewerState.dragStartX;
      const dy = ev.clientY - viewerState.dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) viewerState.dragMoved = true;
      dom.imageModalViewport.scrollLeft = viewerState.scrollStartLeft - dx;
      dom.imageModalViewport.scrollTop = viewerState.scrollStartTop - dy;
    });
    window.addEventListener("mouseup", function () {
      if (!viewerState.isDragging) return;
      viewerState.isDragging = false;
      dom.imageModalViewport.classList.remove("is-dragging");
    });
    dom.imageModalImg.addEventListener("click", function () {
      if (viewerState.dragMoved) {
        viewerState.dragMoved = false;
        return;
      }
      applyViewerZoom(viewerState.zoom > 0 ? 0 : 1.75);
    });

    document.addEventListener("keydown", function (ev) {
      if (!dom.imageModal.hidden) {
        if (ev.key === "Escape") {
          closeModal("imageModal");
        } else if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          if (viewerState.index > 0) {
            viewerState.index--;
            renderViewerItem();
          }
        } else if (ev.key === "ArrowRight") {
          ev.preventDefault();
          if (viewerState.index < viewerState.items.length - 1) {
            viewerState.index++;
            renderViewerItem();
          }
        } else if (ev.key === "+" || ev.key === "=") {
          stepViewerZoom(1);
        } else if (ev.key === "-") {
          stepViewerZoom(-1);
        } else if (ev.key === "0") {
          applyViewerZoom(0);
        }
        return;
      }
      if (ev.key === "Escape" && !dom.spiekkaartModal.hidden) {
        closeModal("spiekkaartModal");
      }
    });

    document.querySelectorAll(".tab-btn").forEach(function (tab) {
      tab.addEventListener("click", function () {
        const target = tab.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach(function (t) {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        ["rules", "verbs", "methods"].forEach(function (id) {
          const panel = document.getElementById("tab-" + id);
          if (panel) panel.hidden = target !== id;
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // Initialisatie
  // --------------------------------------------------------------------------
  function init() {
    populateSpiekkaart();
    populateYearTermFilter();
    updatePhaseBanner();
    probeLocalMedia();
    bindEvents();
    renderStartView();
  }

  init();
})();
