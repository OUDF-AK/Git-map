/**
 * ============================================================================
 * Cloudflare Worker — AI-nakijkhulp & Socratische coach (ak-oudf.nl)
 * ============================================================================
 *
 * Veilig doorgeefluik tussen de statische VWO Aardrijkskunde Eindexamentrainer
 * (GitHub Pages / ak-oudf.nl) en de Google Gemini API.
 *
 * Environment variabelen (instellen in Cloudflare Dashboard -> Settings ->
 * Variables and Secrets):
 * - GEMINI_API_KEY   (verplicht, Secret)   : API-sleutel uit Google AI Studio
 * - GEMINI_MODEL     (optioneel, Text)    : standaard "gemini-2.5-flash"
 * - ALLOWED_ORIGINS  (optioneel, Text)    : standaard "https://www.ak-oudf.nl,https://ak-oudf.nl"
 * - ALLOW_LOCAL_DEV  (optioneel, Text)    : "true" om ook localhost / file:// toe te staan
 * - CLASS_CODE       (optioneel, Secret)  : als ingevuld, verplicht veld `classCode`
 *
 * Nul externe packages; direct te plakken in het Cloudflare Dashboard.
 */

const DEFAULT_MODEL = "gemini-2.5-flash";
const DEFAULT_ALLOWED_ORIGINS = "https://www.ak-oudf.nl,https://ak-oudf.nl";
const MAX_BODY_BYTES = 14000;
const MAX_STUDENT_ANSWER_CHARS = 2500;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;

// Eenvoudige in-memory sliding-window rate limiter per IP (per Worker-isolate)
const ipBuckets = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const key = ip || "unknown";
  const recent = (ipBuckets.get(key) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(key, recent);
    return false;
  }
  recent.push(now);
  ipBuckets.set(key, recent);
  if (ipBuckets.size > 2000) {
    for (const [k, list] of ipBuckets.entries()) {
      const alive = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (alive.length === 0) ipBuckets.delete(k);
      else ipBuckets.set(k, alive);
    }
  }
  return true;
}

function getAllowedOrigin(request, env) {
  const origin = request.headers.get("Origin");
  const allowLocal = String(env.ALLOW_LOCAL_DEV || "").toLowerCase() === "true";
  const allowedList = String(env.ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (!origin) return allowLocal ? "*" : null;
  if (allowedList.includes(origin)) return origin;

  if (allowLocal) {
    if (origin === "null") return "null";
    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
      return origin;
    }
  }
  return null;
}

function corsHeaders(allowedOrigin) {
  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
  if (allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
  }
  return headers;
}

function jsonResponse(payload, status, allowedOrigin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(allowedOrigin)
    }
  });
}

function clipText(val, maxLen) {
  return String(val || "").trim().slice(0, maxLen);
}

function buildCoachPrompt(question, studentAnswer, model) {
  const scorepuntenText = (question.scorepunten || [])
    .map((sp, idx) => `${idx + 1}. (${sp.punten} pt) ${clipText(sp.beschrijving, 500)}`)
    .join("\n");

  const systemInstruction = [
    "Je bent een ervaren, bemoedigende docent aardrijkskunde voor 5/6-vwo in Nederland.",
    "Je geeft feedback na de EERSTE poging van een leerling op een Centraal Examenvraag.",
    "STRENGE ANTI-SPOILER REGEL: verklap NOOIT het modelantwoord, noem NOOIT letterlijk ontbrekende kernbegrippen, plaatsnamen, getallen of exacte zinsneden uit het correctievoorschrift die de leerling nog niet heeft genoemd.",
    "Stel in plaats daarvan 2 tot 3 korte, concrete, socratische hulpvragen in helder Nederlands die de leerling zelf laten ontdekken welke stap, dimensie, bronverwijzing of oorzaak-gevolgschakel nog ontbreekt.",
    "Noem ook één kort sterk punt (wat al wel goed op weg is) en één beknopte formuleertip (over redeneerstructuur, vergelijking of examenwerkwoord, zonder inhoudelijke spoilers)."
  ].join(" ");

  const userText = [
    `Examen: ${clipText(question.jaar, 10)} ${clipText(question.tijdvak, 20)} — Vraag ${clipText(question.vraagnummer, 10)} (max. ${Number(question.punten) || 1} pt)`,
    `Domein: ${clipText(question.domein, 40)} | Vraagtype: ${clipText(question.vraagtype, 40)}`,
    question.context ? `Context: ${clipText(question.context, 1400)}` : "",
    `Examenvraag: ${clipText(question.vraagtekst, 1000)}`,
    question.bronnenTekst ? `Relevante brontekst:\n${clipText(question.bronnenTekst, 1800)}` : "",
    `Intern referentie-correctievoorschrift (ALLEEN om te zien wat nog ontbreekt; NOOIT verklappen!):\n${scorepuntenText}`,
    question.examentip ? `Aandachtspunt (niet letterlijk overnemen): ${clipText(question.examentip, 400)}` : "",
    `\nEerste antwoord van de leerling:\n"""\n${studentAnswer}\n"""`
  ]
    .filter(Boolean)
    .join("\n\n");

  const responseSchema = {
    type: "OBJECT",
    properties: {
      sterkPunt: { type: "STRING" },
      hulpvragen: {
        type: "ARRAY",
        items: { type: "STRING" }
      },
      formuleertip: { type: "STRING" }
    },
    required: ["sterkPunt", "hulpvragen", "formuleertip"]
  };

  const generationConfig = {
    temperature: 0.35,
    maxOutputTokens: 650,
    responseMimeType: "application/json",
    responseSchema
  };
  if (String(model || "").toLowerCase().includes("2.5-flash")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  return {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: "user", parts: [{ text: userText }] }],
    generationConfig
  };
}

function buildGradePrompt(question, studentAnswer, model) {
  const scorepuntenText = (question.scorepunten || [])
    .map((sp, idx) => `index ${idx}: (${sp.punten} pt) ${clipText(sp.beschrijving, 550)}`)
    .join("\n");

  const systemInstruction = [
    "Je bent een zorgvuldige, eerlijke corrector voor het Centraal Examen Aardrijkskunde vwo.",
    "Beoordeel het definitieve antwoord van de leerling STRIKT per afzonderlijk scorepunt uit het officiële correctievoorschrift (inclusief 'of een antwoord van gelijke strekking').",
    "Op het CE bestaan per deelpunt geen halve punten: geef status 'behaald' (met adviesVink: true) alleen als het scorepunt inhoudelijk volledig en juist in het leerlingantwoord staat.",
    "Geef status 'deels' (adviesVink: false) als de leerling in de goede richting zit maar een cruciale tussenstap, brongegeven of precisie mist.",
    "Geef status 'gemist' (adviesVink: false) als het scorepunt ontbreekt of onjuist is.",
    "Houd elke toelichting en de samenvatting kort, concreet en vriendelijk in het Nederlands (1 korte zin per punt)."
  ].join(" ");

  const userText = [
    `Examen: ${clipText(question.jaar, 10)} ${clipText(question.tijdvak, 20)} — Vraag ${clipText(question.vraagnummer, 10)} (max. ${Number(question.punten) || 1} pt)`,
    `Domein: ${clipText(question.domein, 40)} | Vraagtype: ${clipText(question.vraagtype, 40)}`,
    question.context ? `Context: ${clipText(question.context, 1400)}` : "",
    `Examenvraag: ${clipText(question.vraagtekst, 1000)}`,
    question.bronnenTekst ? `Relevante brontekst:\n${clipText(question.bronnenTekst, 1800)}` : "",
    question.aanvulling ? `Aanvulling correctievoorschrift:\n${clipText(question.aanvulling, 600)}` : "",
    `Officiële scorepunten:\n${scorepuntenText}`,
    question.modelantwoord ? `Voorbeeldantwoord ter referentie:\n${clipText(question.modelantwoord, 1200)}` : "",
    `\nDefinitief antwoord van de leerling:\n"""\n${studentAnswer}\n"""`
  ]
    .filter(Boolean)
    .join("\n\n");

  const responseSchema = {
    type: "OBJECT",
    properties: {
      beoordeling: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            index: { type: "INTEGER" },
            status: { type: "STRING", enum: ["behaald", "deels", "gemist"] },
            adviesVink: { type: "BOOLEAN" },
            toelichting: { type: "STRING" }
          },
          required: ["index", "status", "adviesVink", "toelichting"]
        }
      },
      totaalVoorstel: { type: "INTEGER" },
      samenvatting: { type: "STRING" }
    },
    required: ["beoordeling", "totaalVoorstel", "samenvatting"]
  };

  const generationConfig = {
    temperature: 0.15,
    maxOutputTokens: 950,
    responseMimeType: "application/json",
    responseSchema
  };
  if (String(model || "").toLowerCase().includes("2.5-flash")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  return {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: "user", parts: [{ text: userText }] }],
    generationConfig
  };
}

function normalizeCoachResponse(raw) {
  const hulpvragen = Array.isArray(raw && raw.hulpvragen)
    ? raw.hulpvragen.map((s) => clipText(s, 320)).filter(Boolean).slice(0, 3)
    : [];
  return {
    sterkPunt: clipText(raw && raw.sterkPunt, 320) || "Je hebt een goede eerste stap gezet door de vraag inhoudelijk te beantwoorden.",
    hulpvragen:
      hulpvragen.length > 0
        ? hulpvragen
        : ["Welke stap in jouw redenering kun je nog preciezer uitleggen met een vakbegrip?"],
    formuleertip: clipText(raw && raw.formuleertip, 320) || "Controleer of elke stap logisch uit de vorige volgt."
  };
}

function normalizeGradeResponse(raw, question) {
  const scorepunten = Array.isArray(question.scorepunten) ? question.scorepunten : [];
  const maxPunten = Math.max(1, Number(question.punten) || scorepunten.reduce((s, p) => s + (Number(p.punten) || 0), 0) || 1);
  const incoming = Array.isArray(raw && raw.beoordeling) ? raw.beoordeling : [];

  const byIndex = new Map();
  incoming.forEach((item) => {
    const idx = Number(item && item.index);
    if (Number.isInteger(idx) && idx >= 0 && idx < scorepunten.length) {
      byIndex.set(idx, item);
    }
  });

  let computedTotal = 0;
  const beoordeling = scorepunten.map((sp, idx) => {
    const found = byIndex.get(idx) || {};
    const status =
      found.status === "behaald" || found.status === "deels" || found.status === "gemist"
        ? found.status
        : "gemist";
    const adviesVink = status === "behaald" ? true : false;
    if (adviesVink) computedTotal += Number(sp.punten) || 0;
    return {
      index: idx,
      status,
      adviesVink,
      toelichting: clipText(found.toelichting, 320) || "Controleer dit scorepunt zelf aan de hand van het correctievoorschrift."
    };
  });

  const clampedTotal = Math.max(0, Math.min(maxPunten, computedTotal));
  return {
    beoordeling,
    totaalVoorstel: clampedTotal,
    samenvatting:
      clipText(raw && raw.samenvatting, 400) ||
      `Voorlopig voorstel: ${clampedTotal} van de ${maxPunten} punten behaald.`
  };
}

export default {
  async fetch(request, env) {
    const allowedOrigin = getAllowedOrigin(request, env);

    if (request.method === "OPTIONS") {
      if (!allowedOrigin) {
        return new Response("Origin not allowed", { status: 403 });
      }
      return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin) });
    }

    if (!allowedOrigin) {
      return jsonResponse(
        { error: "FORBIDDEN_ORIGIN", message: "Deze aanvraag komt niet van een toegestane website." },
        403,
        null
      );
    }

    if (request.method !== "POST") {
      return jsonResponse(
        { error: "METHOD_NOT_ALLOWED", message: "Alleen POST-verzoeken zijn toegestaan." },
        405,
        allowedOrigin
      );
    }

    const apiKey = String(env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return jsonResponse(
        { error: "SERVER_NOT_CONFIGURED", message: "De AI-sleutel is nog niet ingesteld op de Worker." },
        500,
        allowedOrigin
      );
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!checkRateLimit(clientIp)) {
      return jsonResponse(
        {
          error: "RATE_LIMIT",
          message: "Je hebt even veel AI-verzoeken gestuurd. Wacht een minuut en probeer het opnieuw."
        },
        429,
        allowedOrigin
      );
    }

    let rawBody = "";
    try {
      rawBody = await request.text();
    } catch (_) {
      return jsonResponse({ error: "BAD_REQUEST", message: "Kon verzoek niet lezen." }, 400, allowedOrigin);
    }

    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse(
        { error: "PAYLOAD_TOO_LARGE", message: "Het verstuurde antwoord of de vraagcontext is te groot." },
        413,
        allowedOrigin
      );
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch (_) {
      return jsonResponse({ error: "INVALID_JSON", message: "Ongeldige JSON in aanvraag." }, 400, allowedOrigin);
    }

    // Optionele klascode-beveiliging
    const requiredCode = String(env.CLASS_CODE || "").trim().toLowerCase();
    if (requiredCode) {
      const providedCode = String((body && body.classCode) || "").trim().toLowerCase();
      if (!providedCode || providedCode !== requiredCode) {
        return jsonResponse(
          {
            error: "CLASS_CODE_REQUIRED",
            message: "Vul de geldige klascode van je docent in om de AI-hulp te gebruiken."
          },
          401,
          allowedOrigin
        );
      }
    }

    const mode = body && body.mode;
    const studentAnswer = clipText(body && body.studentAnswer, MAX_STUDENT_ANSWER_CHARS);
    const question = body && body.question;

    if (mode !== "coach" && mode !== "grade") {
      return jsonResponse({ error: "INVALID_MODE", message: "Ongeldige modus (gebruik 'coach' of 'grade')." }, 400, allowedOrigin);
    }
    if (studentAnswer.length < 2) {
      return jsonResponse({ error: "EMPTY_ANSWER", message: "Typ eerst een antwoord voordat je AI inschakelt." }, 400, allowedOrigin);
    }
    if (!question || !Array.isArray(question.scorepunten) || question.scorepunten.length === 0) {
      return jsonResponse({ error: "INVALID_QUESTION", message: "Vraaggegevens of scorepunten ontbreken." }, 400, allowedOrigin);
    }

    const model = String(env.GEMINI_MODEL || DEFAULT_MODEL).trim() || DEFAULT_MODEL;
    const geminiPayload =
      mode === "coach"
        ? buildCoachPrompt(question, studentAnswer, model)
        : buildGradePrompt(question, studentAnswer, model);

    let geminiRes;
    try {
      geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
          },
          body: JSON.stringify(geminiPayload)
        }
      );
    } catch (_) {
      return jsonResponse(
        {
          error: "UPSTREAM_UNAVAILABLE",
          message: "De AI-dienst is tijdelijk niet bereikbaar. Je kunt gewoon doorgaan met de lokale formuleercheck en zelf nakijken."
        },
        502,
        allowedOrigin
      );
    }

    if (geminiRes.status === 429) {
      return jsonResponse(
        {
          error: "RATE_LIMIT",
          message: "Het AI-limiet is tijdelijk bereikt. Probeer het over een minuut opnieuw of gebruik de lokale formuleercheck en zelf nakijken."
        },
        429,
        allowedOrigin
      );
    }

    if (!geminiRes.ok) {
      let upstreamReason = "";
      let upstreamDetail = "";
      try {
        const errJson = await geminiRes.json();
        if (errJson && errJson.error) {
          upstreamReason = clipText(errJson.error.status || errJson.error.code || "", 60);
          upstreamDetail = clipText(errJson.error.message || "", 180);
        }
      } catch (_) {
        // negeer onleesbare foutbody
      }
      // Maskeer eventuele API-sleutelpatronen uit de foutmelding
      upstreamDetail = upstreamDetail.replace(/AIza[0-9A-Za-z_-]+/g, "[VERBORGEN]");
      if (apiKey && upstreamDetail.includes(apiKey)) {
        upstreamDetail = upstreamDetail.split(apiKey).join("[VERBORGEN]");
      }
      const codeLabel = upstreamReason
        ? `HTTP ${geminiRes.status} · ${upstreamReason}`
        : `HTTP ${geminiRes.status}`;
      console.error("Gemini upstream error:", codeLabel, upstreamDetail);
      return jsonResponse(
        {
          error: "UPSTREAM_ERROR",
          upstreamStatus: geminiRes.status,
          upstreamReason: upstreamReason || null,
          message: `De AI kon nu geen reactie geven (${codeLabel}${upstreamDetail ? ": " + upstreamDetail : ""}). Gebruik gerust de lokale formuleercheck en zelf nakijken.`
        },
        502,
        allowedOrigin
      );
    }

    let geminiJson;
    try {
      geminiJson = await geminiRes.json();
    } catch (_) {
      return jsonResponse(
        { error: "UPSTREAM_PARSE_ERROR", message: "Onleesbaar antwoord van de AI-dienst." },
        502,
        allowedOrigin
      );
    }

    const textOut =
      geminiJson &&
      geminiJson.candidates &&
      geminiJson.candidates[0] &&
      geminiJson.candidates[0].content &&
      geminiJson.candidates[0].content.parts &&
      geminiJson.candidates[0].content.parts[0]
        ? geminiJson.candidates[0].content.parts[0].text
        : "";

    let parsedOut;
    try {
      parsedOut = JSON.parse(textOut);
    } catch (_) {
      return jsonResponse(
        { error: "INVALID_AI_JSON", message: "De AI gaf geen geldig nakijkformaat terug. Probeer het nog eens." },
        502,
        allowedOrigin
      );
    }

    const result =
      mode === "coach"
        ? normalizeCoachResponse(parsedOut)
        : normalizeGradeResponse(parsedOut, question);

    return jsonResponse(result, 200, allowedOrigin);
  }
};
