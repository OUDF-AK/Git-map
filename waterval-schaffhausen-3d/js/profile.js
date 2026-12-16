/* Mathematical 3-Phase Waterfall Erosion Profile (Schaffhausen / Rheinfall)
 *
 * phaseT in [0, 2]:
 *   0.0 = Fase 1: Waterval over hard gesteente (A), beginnende uitholling in zacht gesteente (B)
 *   1.0 = Fase 2: Sterke ondermijning in B, afbrokkelende blokken van A, terugschrijdende erosie
 *   2.0 = Fase 3: Waterval verdwenen -> geleidelijke helling / stroomversnelling over A en B
 */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(t) {
    const x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }

  const X_MIN = -20;
  const X_MAX = 20;
  const Z_MIN = -10;
  const Z_MAX = 10;
  const RIVER_HALF_W = 2.95;
  const LOWER_WATER_Y = 4.55;
  const LAYER_A_THICKNESS = 3.2;

  // Grens tussen Laag B (zacht) en Laag A (hard)
  function yInterfaceAB(x) {
    return 8.55 - 0.045 * (x - X_MIN);
  }

  // Bovenkant van Laag A (hard gesteente)
  function yTopA(x) {
    return yInterfaceAB(x) + LAYER_A_THICKNESS;
  }

  // Afgeleide parameters voor een gegeven phaseT in [0, 2]
  function getState(phaseT) {
    const t = clamp(phaseT, 0, 2);
    const s12 = smoothstep(clamp(t, 0, 1));      // Fase 1 -> 2
    const s23 = smoothstep(clamp(t - 1, 0, 1));  // Fase 2 -> 3

    // Positie van de bovenrand van de waterval (terugschrijding naar links)
    const lipWaterfall = lerp(2.8, -1.6, s12);
    const xLip = lerp(lipWaterfall, -4.4, s23);

    // Onderkant van Laag A op het klif / de schuine helling
    const xBotA = lerp(xLip, xLip + 4.8, s23); // In fase 3 schuin afgesleten (+0.4)

    // Ondermijning (hoe ver Laag B onder Laag A is uitgehold)
    const undercutWaterfall = lerp(2.5, 5.4, s12);
    const undercutDepth = undercutWaterfall * (1 - s23);
    const xUndercutTop = lerp(xLip - undercutWaterfall, xBotA, s23);

    // Kolkgat-parameters (verdwijnen richting fase 3)
    const poolCenterX = lerp(xLip + 2.5, xLip + 1.5, s12);
    const poolMinY = lerp(1.65, 1.05, s12);
    const poolEndX = xLip + lerp(10.2, 11.4, s12);

    // Helling-eindpunt in fase 3
    const rampEndX = 11.8;
    const lowerBedY = lerp(3.15, 2.9, s23);

    // Waterval-hoogte & terugschrijding in meters (educatieve metriek)
    const retreatMeters = Math.round(lerp(0, 135, s12) + lerp(0, 285, s23));
    const dropMeters = Math.round(lerp(23, 22, s12) * (1 - s23) + 6 * s23);

    return {
      t,
      s12,
      s23,
      xLip,
      xBotA,
      undercutDepth,
      xUndercutTop,
      poolCenterX,
      poolMinY,
      poolEndX,
      rampEndX,
      lowerBedY,
      yLip: yTopA(xLip),
      yLipAB: yInterfaceAB(xLip),
      retreatMeters,
      dropMeters
    };
  }

  // 2D-contour van Laag B vanaf het ondermijningspunt naar rechts (48 geordende punten)
  // Garandeert een vloeiende morph tussen Fase 1/2 (holte + kolkgat) en Fase 3 (vloeiende helling)
  function sampleLayerBCurve(state, count) {
    const n = count || 48;
    const pts = [];

    // 1) Waterfall-curve (C-vormige ondermijning -> diepe kolkgatkom -> stijging naar stroomafwaartse bodem)
    const xU = state.xLip - lerp(2.5, 5.4, state.s12);
    const yU = yInterfaceAB(xU);
    const backPocket = lerp(1.25, 2.15, state.s12);
    const poolCx = state.poolCenterX;
    const poolY = state.poolMinY;
    const poolEx = state.poolEndX;
    const bedY = 3.15;

    function waterfallPoint(u) {
      if (u < 0.34) {
        // C-vormige nis onder Laag A (van yU omlaag naar de bodem van de uitholling)
        const k = u / 0.34;
        const ang = k * Math.PI; // 0 -> PI
        const px = xU - Math.sin(ang) * backPocket + k * k * (poolCx - xU) * 0.48;
        const py = lerp(yU, poolY + 0.55, 0.5 - 0.5 * Math.cos(ang));
        return [px, py];
      } else if (u < 0.78) {
        // Gebogen kom van het kolkgat (van nis naar stroomafwaartse rand)
        const k = (u - 0.34) / 0.44;
        const startX = xU + (poolCx - xU) * 0.48;
        const startY = poolY + 0.55;
        const px = lerp(startX, poolEx, k);
        // Parabolische/sinusoidale uitholling met diepste punt rond k = 0.32
        const bowl = Math.sin(Math.pow(k, 0.85) * Math.PI);
        const linearY = lerp(startY, bedY, k);
        const py = linearY - bowl * (linearY - poolY) * 0.92;
        return [px, Math.max(0.85, py)];
      } else {
        // Stroomafwaartse rivierbodem naar X_MAX
        const k = (u - 0.78) / 0.22;
        const px = lerp(poolEx, X_MAX, k);
        const py = lerp(bedY, 2.65, k);
        return [px, py];
      }
    }

    // 2) Ramp-curve voor Fase 3 (vloeiende helling vanaf onderkant Laag A naar de stroomafwaartse bodem)
    const xRampA = -4.4 + 4.8; // +0.4
    const yRampA = yInterfaceAB(xRampA);
    function rampPoint(u) {
      if (u < 0.72) {
        const k = u / 0.72;
        const px = lerp(xRampA, state.rampEndX, k);
        // Zachte concave helling zoals in diagram 3
        const ease = 1 - Math.pow(1 - k, 1.55);
        const py = lerp(yRampA, 2.95, ease);
        return [px, py];
      } else {
        const k = (u - 0.72) / 0.28;
        const px = lerp(state.rampEndX, X_MAX, k);
        const py = lerp(2.95, 2.55, k);
        return [px, py];
      }
    }

    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const wp = waterfallPoint(u);
      const rp = rampPoint(u);
      pts.push({
        x: lerp(wp[0], rp[0], state.s23),
        y: lerp(wp[1], rp[1], state.s23)
      });
    }
    return pts;
  }

  // Bovenstroomse rivierhoogte (volgt licht holle boog bovenop Laag A, zoals in het boekdiagram)
  function getUpperChannelRise(x, state) {
    const span = Math.max(4, state.xLip - X_MIN);
    const u = clamp((state.xLip - x) / span, 0, 1);
    return 3.1 * Math.pow(u, 1.85);
  }

  // Groene dalhelling-hoogte naast de rivier op bovenstroomse gedeelte
  function getBankExtraHeight(x, z, state) {
    const az = Math.abs(z);
    if (az <= RIVER_HALF_W) return 0;
    const bankU = clamp((az - RIVER_HALF_W) / (Z_MAX - RIVER_HALF_W), 0, 1);
    const crossSlope = Math.pow(bankU, 1.35) * 1.45;
    // Iets hoger ver bovenstrooms
    const span = Math.max(4, state.xLip - X_MIN);
    const longU = clamp((state.xLip - x) / span, 0, 1);
    return crossSlope * (0.65 + 0.55 * longU);
  }

  // Totale terrein-Y op de bovenstroomse dalbodem / grashelling (x <= xLip)
  function getUpperSurfaceY(x, z, state) {
    const baseA = yTopA(x);
    const riverCurve = getUpperChannelRise(x, state);
    const bank = getBankExtraHeight(x, z, state);
    const az = Math.abs(z);
    // Lichte verdieping voor de riviergeul
    const channelDip = az < RIVER_HALF_W ? -0.34 * Math.cos((az / RIVER_HALF_W) * (Math.PI * 0.5)) : 0;
    return baseA + riverCurve + bank + channelDip;
  }

  // Oppervlakte-Y voor Fase 3 helling + stroomafwaarts (x >= xLip)
  function getRampSurfaceY(x, z, state) {
    const xStart = state.xLip;
    const yStart = yTopA(xStart);
    const xEnd = state.rampEndX;
    const yEnd = 2.95;

    let centerY;
    if (x <= xStart) {
      centerY = yStart;
    } else if (x <= xEnd) {
      const k = (x - xStart) / Math.max(1, xEnd - xStart);
      const ease = 1 - Math.pow(1 - k, 1.48);
      centerY = lerp(yStart, yEnd, ease);
    } else {
      const k = clamp((x - xEnd) / Math.max(1, X_MAX - xEnd), 0, 1);
      centerY = lerp(yEnd, 2.55, k);
    }

    const az = Math.abs(z);
    const bankU = clamp((az - RIVER_HALF_W) / (Z_MAX - RIVER_HALF_W), 0, 1);
    const bank = az <= RIVER_HALF_W ? 0 : Math.pow(bankU, 1.35) * 1.05;
    const channelDip = az < RIVER_HALF_W ? -0.32 * Math.cos((az / RIVER_HALF_W) * (Math.PI * 0.5)) : 0;
    return centerY + bank + channelDip;
  }

  // Waterval / stroomversnelling hartlijn (u in [0, 1])
  function sampleWaterfallCenterline(u, state) {
    // 1) Vrije parabolische waterval (Fase 1 & 2)
    const yStart = yTopA(state.xLip) - 0.04;
    const ySplash = LOWER_WATER_Y - 0.15;
    const wfX = state.xLip + 1.85 * Math.pow(u, 1.15);
    const wfY = yStart - (yStart - ySplash) * Math.pow(u, 2.15);

    // 2) Stroomversnelling langs de helling (Fase 3)
    const xStart = state.xLip;
    const xEnd = state.rampEndX + 1.2;
    const rX = lerp(xStart, xEnd, u);
    const rY = getRampSurfaceY(rX, 0, state) + 0.28;

    return {
      x: lerp(wfX, rX, state.s23),
      y: lerp(wfY, rY, state.s23)
    };
  }

  RS.Profile = {
    X_MIN,
    X_MAX,
    Z_MIN,
    Z_MAX,
    RIVER_HALF_W,
    LOWER_WATER_Y,
    LAYER_A_THICKNESS,
    clamp,
    lerp,
    smoothstep,
    yInterfaceAB,
    yTopA,
    getState,
    sampleLayerBCurve,
    getUpperChannelRise,
    getBankExtraHeight,
    getUpperSurfaceY,
    getRampSurfaceY,
    sampleWaterfallCenterline
  };
})(window.RheinfallSim);
