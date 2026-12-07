/* ==========================================================================
   Trace & Talk Live Interactive Word Tracer
   1-to-1 port of Trace & Talk's StrokeAlphabet (a-z, A-Z, 0-9), bubble-clipped
   liquid brush shaders, pixel coverage engine, sparkle/confetti particles,
   and Web Speech API pronunciation.
   ========================================================================== */

(() => {
  const ln = (...v) => {
    const pts = [];
    for (let i = 0; i < v.length - 1; i += 2) pts.push({ x: v[i], y: v[i + 1] });
    return pts;
  };
  const arc = (cx, cy, rx, ry, a0, a1) => {
    const steps = Math.max(2, Math.floor(Math.abs(a1 - a0) / 6));
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
      pts.push({ x: cx + rx * Math.cos(a), y: cy - ry * Math.sin(a) });
    }
    return pts;
  };
  const join = (...parts) => parts.flat();

  const LOWER = {
    a: [arc(0.5, 0.5, 0.3, 0.2, 45, 405), ln(0.8, 0.3, 0.8, 0.7)],
    b: [ln(0.2, 0.02, 0.2, 0.7), arc(0.5, 0.5, 0.3, 0.2, 180, -180)],
    c: [arc(0.5, 0.5, 0.3, 0.2, 45, 315)],
    d: [arc(0.5, 0.5, 0.3, 0.2, 45, 405), ln(0.8, 0.02, 0.8, 0.7)],
    e: [join(ln(0.2, 0.5, 0.8, 0.5), arc(0.5, 0.5, 0.3, 0.2, 0, 320))],
    f: [join(arc(0.65, 0.2, 0.2, 0.18, 30, 180), ln(0.45, 0.2, 0.45, 0.7)), ln(0.22, 0.3, 0.7, 0.3)],
    g: [arc(0.5, 0.5, 0.3, 0.2, 45, 405), join(ln(0.8, 0.3, 0.8, 0.82), arc(0.5, 0.82, 0.3, 0.16, 0, -160))],
    h: [ln(0.2, 0.02, 0.2, 0.7), join(arc(0.5, 0.5, 0.3, 0.2, 180, 0), ln(0.8, 0.5, 0.8, 0.7))],
    i: [ln(0.5, 0.3, 0.5, 0.7), ln(0.5, 0.1, 0.5, 0.14)],
    j: [join(ln(0.55, 0.3, 0.55, 0.82), arc(0.3, 0.82, 0.25, 0.16, 0, -150)), ln(0.55, 0.1, 0.55, 0.14)],
    k: [ln(0.2, 0.02, 0.2, 0.7), ln(0.78, 0.3, 0.2, 0.55, 0.78, 0.7)],
    l: [ln(0.5, 0.02, 0.5, 0.7)],
    m: [ln(0.12, 0.3, 0.12, 0.7), join(arc(0.31, 0.47, 0.19, 0.17, 180, 0), ln(0.5, 0.47, 0.5, 0.7)), join(arc(0.69, 0.47, 0.19, 0.17, 180, 0), ln(0.88, 0.47, 0.88, 0.7))],
    n: [ln(0.2, 0.3, 0.2, 0.7), join(arc(0.5, 0.5, 0.3, 0.2, 180, 0), ln(0.8, 0.5, 0.8, 0.7))],
    o: [arc(0.5, 0.5, 0.3, 0.2, 90, 450)],
    p: [ln(0.2, 0.3, 0.2, 0.98), arc(0.5, 0.5, 0.3, 0.2, 180, -180)],
    q: [arc(0.5, 0.5, 0.3, 0.2, 45, 405), ln(0.8, 0.3, 0.8, 0.98)],
    r: [ln(0.25, 0.3, 0.25, 0.7), arc(0.55, 0.52, 0.3, 0.22, 180, 60)],
    s: [join(arc(0.5, 0.4, 0.26, 0.1, 25, 270), arc(0.5, 0.6, 0.26, 0.1, 90, -155))],
    t: [ln(0.45, 0.08, 0.45, 0.7), ln(0.2, 0.3, 0.72, 0.3)],
    u: [join(ln(0.2, 0.3, 0.2, 0.55), arc(0.5, 0.55, 0.3, 0.15, 180, 360), ln(0.8, 0.55, 0.8, 0.3)), ln(0.8, 0.3, 0.8, 0.7)],
    v: [ln(0.2, 0.3, 0.5, 0.7, 0.8, 0.3)],
    w: [ln(0.1, 0.3, 0.28, 0.7, 0.5, 0.36, 0.72, 0.7, 0.9, 0.3)],
    x: [ln(0.2, 0.3, 0.8, 0.7), ln(0.8, 0.3, 0.2, 0.7)],
    y: [ln(0.2, 0.3, 0.5, 0.7), ln(0.8, 0.3, 0.38, 0.98)],
    z: [ln(0.2, 0.3, 0.8, 0.3, 0.2, 0.7, 0.8, 0.7)]
  };

  const UPPER = {
    A: [ln(0.15, 0.7, 0.5, 0.02, 0.85, 0.7), ln(0.3, 0.48, 0.7, 0.48)],
    B: [ln(0.2, 0.02, 0.2, 0.7), join(ln(0.2, 0.02, 0.55, 0.02), arc(0.55, 0.19, 0.25, 0.17, 90, -90), ln(0.55, 0.36, 0.2, 0.36)), join(ln(0.2, 0.36, 0.6, 0.36), arc(0.6, 0.53, 0.27, 0.17, 90, -90), ln(0.6, 0.7, 0.2, 0.7))],
    C: [arc(0.55, 0.36, 0.38, 0.34, 50, 310)],
    D: [ln(0.2, 0.02, 0.2, 0.7), join(ln(0.2, 0.02, 0.45, 0.02), arc(0.45, 0.36, 0.4, 0.34, 90, -90), ln(0.45, 0.7, 0.2, 0.7))],
    E: [ln(0.2, 0.02, 0.2, 0.7), ln(0.2, 0.02, 0.8, 0.02), ln(0.2, 0.36, 0.7, 0.36), ln(0.2, 0.7, 0.8, 0.7)],
    F: [ln(0.2, 0.02, 0.2, 0.7), ln(0.2, 0.02, 0.8, 0.02), ln(0.2, 0.36, 0.7, 0.36)],
    G: [join(arc(0.5, 0.36, 0.38, 0.34, 45, 360), ln(0.88, 0.36, 0.55, 0.36))],
    H: [ln(0.2, 0.02, 0.2, 0.7), ln(0.8, 0.02, 0.8, 0.7), ln(0.2, 0.36, 0.8, 0.36)],
    I: [ln(0.5, 0.02, 0.5, 0.7)],
    J: [join(ln(0.65, 0.02, 0.65, 0.5), arc(0.42, 0.5, 0.23, 0.2, 0, -160))],
    K: [ln(0.2, 0.02, 0.2, 0.7), ln(0.8, 0.02, 0.2, 0.4, 0.8, 0.7)],
    L: [ln(0.2, 0.02, 0.2, 0.7, 0.8, 0.7)],
    M: [ln(0.15, 0.7, 0.15, 0.02, 0.5, 0.55, 0.85, 0.02, 0.85, 0.7)],
    N: [ln(0.2, 0.7, 0.2, 0.02, 0.8, 0.7, 0.8, 0.02)],
    O: [arc(0.5, 0.36, 0.36, 0.34, 90, 450)],
    P: [ln(0.2, 0.02, 0.2, 0.7), join(ln(0.2, 0.02, 0.55, 0.02), arc(0.55, 0.2, 0.28, 0.18, 90, -90), ln(0.55, 0.38, 0.2, 0.38))],
    Q: [arc(0.5, 0.36, 0.36, 0.34, 90, 450), ln(0.6, 0.5, 0.85, 0.72)],
    R: [ln(0.2, 0.02, 0.2, 0.7), join(ln(0.2, 0.02, 0.55, 0.02), arc(0.55, 0.2, 0.28, 0.18, 90, -90), ln(0.55, 0.38, 0.2, 0.38)), ln(0.45, 0.38, 0.82, 0.7)],
    S: [join(arc(0.5, 0.19, 0.3, 0.17, 25, 270), arc(0.5, 0.53, 0.3, 0.17, 90, -155))],
    T: [ln(0.15, 0.02, 0.85, 0.02), ln(0.5, 0.02, 0.5, 0.7)],
    U: [join(ln(0.2, 0.02, 0.2, 0.45), arc(0.5, 0.45, 0.3, 0.25, 180, 360), ln(0.8, 0.45, 0.8, 0.02))],
    V: [ln(0.15, 0.02, 0.5, 0.7, 0.85, 0.02)],
    W: [ln(0.08, 0.02, 0.28, 0.7, 0.5, 0.24, 0.72, 0.7, 0.92, 0.02)],
    X: [ln(0.18, 0.02, 0.82, 0.7), ln(0.82, 0.02, 0.18, 0.7)],
    Y: [ln(0.15, 0.02, 0.5, 0.38), ln(0.85, 0.02, 0.5, 0.38, 0.5, 0.7)],
    Z: [ln(0.18, 0.02, 0.82, 0.02, 0.18, 0.7, 0.82, 0.7)]
  };

  const DIGITS = {
    0: [arc(0.5, 0.36, 0.32, 0.34, 90, 450)],
    1: [ln(0.35, 0.16, 0.5, 0.02, 0.5, 0.7)],
    2: [join(arc(0.48, 0.22, 0.28, 0.2, 180, 0), ln(0.76, 0.22, 0.2, 0.7, 0.8, 0.7))],
    3: [join(arc(0.5, 0.19, 0.28, 0.17, 180, -90), arc(0.5, 0.53, 0.3, 0.17, 90, -180))],
    4: [join(ln(0.7, 0.5, 0.18, 0.5), ln(0.18, 0.02, 0.18, 0.5)), ln(0.7, 0.02, 0.7, 0.7)],
    5: [join(ln(0.76, 0.02, 0.24, 0.02, 0.24, 0.34), arc(0.48, 0.52, 0.32, 0.18, 140, -150))],
    6: [join(arc(0.52, 0.36, 0.3, 0.34, 80, 210), arc(0.5, 0.52, 0.28, 0.18, 180, -180))],
    7: [ln(0.2, 0.02, 0.8, 0.02, 0.35, 0.7)],
    8: [join(arc(0.5, 0.19, 0.24, 0.17, 90, 450), arc(0.5, 0.53, 0.3, 0.17, 90, -270))],
    9: [join(arc(0.5, 0.22, 0.28, 0.2, 0, 360), arc(0.48, 0.36, 0.3, 0.34, 20, -100))]
  };

  const getStrokes = (ch) => LOWER[ch] || UPPER[ch] || DIGITS[ch] || null;

  const BRUSHES = {
    rainbow: { label: "🌈 Rainbow Glow", colors: ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#32ade6", "#007aff", "#af52de"], stamp: null },
    violet: { label: "🎨 Liquid Violet", colors: ["#9e6bfa", "#d8b4fe", "#60a5fa"], stamp: null },
    glitter: { label: "✨ Glitter Ink", colors: ["#ffcc00", "#ff2d55", "#ffffff"], stamp: "✨" },
    slime: { label: "🧪 Slime Neon", colors: ["#34c759", "#00c7be", "#99ff33"], stamp: null },
    candy: { label: "🍬 Candy Cane", colors: ["#f21e33", "#ffffff", "#f21e33", "#ffffff"], stamp: "🍬" },
    pumpkin: { label: "🎃 Pumpkins", colors: ["#ff7300", "#ffc21f", "#d13800"], stamp: "🎃" }
  };

  const canvas = document.getElementById("trace-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const wordInput = document.getElementById("trace-word-input");
  const coverageEl = document.getElementById("trace-coverage");
  const speakBtn = document.getElementById("trace-speak-btn");
  const resetBtn = document.getElementById("trace-reset-btn");
  const caseBtn = document.getElementById("trace-case-btn");
  const dotsBtn = document.getElementById("trace-dots-btn");
  const celebrateBanner = document.getElementById("celebrate-banner");
  const celebrateWord = document.getElementById("celebrate-word");
  const celebrateAgain = document.getElementById("celebrate-again");

  // Offscreen canvases for bubble-clipped fill and pixel coverage mask
  const fillCanvas = document.createElement("canvas");
  const fillCtx = fillCanvas.getContext("2d");
  const maskCanvas = document.createElement("canvas");
  const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });

  let rawWord = "koala";
  let letterCase = "asWritten"; // asWritten | allCaps | allLowercase
  let showStartDots = true;
  let activeBrush = "rainbow";
  let layout = [];
  let bubbleWidth = 26;
  let maskData = null;
  let filledFlags = null;
  let totalMaskPixels = 0;
  let filledMaskPixels = 0;
  let isDrawing = false;
  let lastPt = null;
  let celebrated = false;
  let particles = [];
  let tracedSegments = [];

  function formatWord(w) {
    const clean = (w || "").replace(/[^a-zA-Z0-9 ]/g, "").trim().slice(0, 14) || "koala";
    if (letterCase === "allCaps") return clean.toUpperCase();
    if (letterCase === "allLowercase") return clean.toLowerCase();
    return clean;
  }

  function speakWord(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85;
    u.pitch = 1.08;
    window.speechSynthesis.speak(u);
  }

  function resizeAndLayout() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    fillCanvas.width = w;
    fillCanvas.height = h;
    maskCanvas.width = Math.floor(w * 0.5);
    maskCanvas.height = Math.floor(h * 0.5);

    const display = formatWord(rawWord);
    const chars = [...display].filter((c) => c === " " || getStrokes(c));
    const nonSpaces = chars.filter((c) => c !== " ").length;
    const spaces = chars.length - nonSpaces;
    const aspect = nonSpaces <= 5 ? 0.68 : nonSpaces <= 9 ? 0.58 : 0.48;
    const availW = w - 44;
    const availH = h - 44;
    const units = nonSpaces * aspect + spaces * 0.42 * aspect;
    const letterH = Math.min(availH * 0.82, units > 0 ? availW / units : availH * 0.7);
    const cellW = letterH * aspect;
    const spaceW = cellW * 0.42;
    bubbleWidth = Math.max(14, letterH * 0.13);

    const totalW = nonSpaces * cellW + spaces * spaceW;
    let curX = (w - totalW) / 2;
    const curY = (h - letterH) / 2;

    layout = [];
    for (const ch of chars) {
      if (ch === " ") {
        curX += spaceW;
        continue;
      }
      const strokes = (getStrokes(ch) || []).map((pts) =>
        pts.map((p) => ({ x: curX + p.x * cellW, y: curY + p.y * letterH }))
      );
      layout.push({ ch, strokes });
      curX += cellW;
    }

    // Build coverage mask at 0.5x resolution
    maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    maskCtx.save();
    maskCtx.scale(0.5, 0.5);
    maskCtx.lineCap = "round";
    maskCtx.lineJoin = "round";
    maskCtx.lineWidth = bubbleWidth;
    maskCtx.strokeStyle = "#ffffff";
    for (const item of layout) {
      for (const s of item.strokes) {
        if (!s.length) continue;
        maskCtx.beginPath();
        maskCtx.moveTo(s[0].x, s[0].y);
        for (let i = 1; i < s.length; i++) maskCtx.lineTo(s[i].x, s[i].y);
        maskCtx.stroke();
      }
    }
    maskCtx.restore();

    const img = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    const len = maskCanvas.width * maskCanvas.height;
    maskData = new Uint8Array(len);
    filledFlags = new Uint8Array(len);
    totalMaskPixels = 0;
    filledMaskPixels = 0;
    for (let i = 0; i < len; i++) {
      if (img[i * 4 + 3] > 100) {
        maskData[i] = 1;
        totalMaskPixels++;
      }
    }

    fillCtx.clearRect(0, 0, fillCanvas.width, fillCanvas.height);
    tracedSegments = [];
    particles = [];
    celebrated = false;
    celebrateBanner.classList.remove("is-visible");
    updateCoverageUI();
  }

  function updateCoverageUI() {
    const pct = totalMaskPixels > 0 ? Math.min(100, Math.round((filledMaskPixels / totalMaskPixels) * 100)) : 0;
    coverageEl.textContent = `${pct}%`;
    if (pct >= 88 && !celebrated) {
      celebrated = true;
      coverageEl.textContent = "100%";
      spawnConfetti();
      celebrateWord.textContent = `"${formatWord(rawWord)}"`;
      celebrateBanner.classList.add("is-visible");
      speakWord(formatWord(rawWord));
    }
  }

  function stampMask(x, y) {
    if (!maskData) return 0;
    const mx = Math.round(x * 0.5);
    const my = Math.round(y * 0.5);
    const r = Math.ceil(bubbleWidth * 0.72 * 0.5);
    const r2 = r * r;
    const mw = maskCanvas.width;
    const mh = maskCanvas.height;
    let newlyFilled = 0;
    for (let dy = -r; dy <= r; dy++) {
      const yy = my + dy;
      if (yy < 0 || yy >= mh) continue;
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r2) continue;
        const xx = mx + dx;
        if (xx < 0 || xx >= mw) continue;
        const idx = yy * mw + xx;
        if (maskData[idx] && !filledFlags[idx]) {
          filledFlags[idx] = 1;
          filledMaskPixels++;
          newlyFilled++;
        }
      }
    }
    return newlyFilled;
  }

  function spawnSparkles(x, y) {
    const stamp = BRUSHES[activeBrush].stamp;
    for (let i = 0; i < 2; i++) {
      if (particles.length > 260) break;
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 80,
        vy: -20 - Math.random() * 55,
        life: 0, maxLife: 0.55 + Math.random() * 0.35,
        size: stamp ? 16 : 4 + Math.random() * 4,
        hue: Math.random() * 360,
        confetti: false,
        stamp
      });
    }
  }

  function spawnConfetti() {
    const w = fillCanvas.width;
    const h = fillCanvas.height;
    for (let i = 0; i < 95; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 120 + Math.random() * 340;
      particles.push({
        x: w / 2, y: h * 0.45,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 160,
        life: 0, maxLife: 1.4 + Math.random() * 0.9,
        size: 7 + Math.random() * 5,
        hue: Math.random() * 360,
        rot: Math.random() * 6,
        spin: (Math.random() - 0.5) * 10,
        confetti: true,
        stamp: BRUSHES[activeBrush].stamp
      });
    }
  }

  function drawStrokeSegment(from, to) {
    const w = fillCanvas.width;
    const h = fillCanvas.height;
    fillCtx.save();
    fillCtx.globalCompositeOperation = "source-over";
    fillCtx.lineCap = "round";
    fillCtx.lineJoin = "round";
    fillCtx.lineWidth = bubbleWidth * 1.45;
    const grad = fillCtx.createLinearGradient(0, 0, w, h);
    const cols = BRUSHES[activeBrush].colors;
    cols.forEach((c, i) => grad.addColorStop(i / Math.max(cols.length - 1, 1), c));
    fillCtx.strokeStyle = grad;
    fillCtx.beginPath();
    fillCtx.moveTo(from.x, from.y);
    fillCtx.lineTo(to.x, to.y);
    fillCtx.stroke();
    fillCtx.restore();

    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(dist / 6));
    let gained = 0;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      gained += stampMask(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
    }
    if (gained > 0) {
      spawnSparkles(to.x, to.y);
      updateCoverageUI();
    }
    tracedSegments.push([from, to]);
  }

  function getPointerPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (celebrated) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    const p = getPointerPos(e);
    lastPt = p;
    drawStrokeSegment(p, { x: p.x + 0.2, y: p.y + 0.2 });
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing || celebrated) return;
    const p = getPointerPos(e);
    if (lastPt) drawStrokeSegment(lastPt, p);
    lastPt = p;
  });

  const endDraw = () => { isDrawing = false; lastPt = null; };
  canvas.addEventListener("pointerup", endDraw);
  canvas.addEventListener("pointercancel", endDraw);

  let prevTs = performance.now();
  function renderLoop(now) {
    const dt = Math.min((now - prevTs) / 1000, 0.05);
    prevTs = now;

    const dpr = canvas.width / Math.max(fillCanvas.width, 1);
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, fillCanvas.width, fillCanvas.height);

    // 1. Bubble letter white rim + pale lavender core
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const drawAllSkeletons = (color, width, dash = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      for (const item of layout) {
        for (const s of item.strokes) {
          if (!s.length) continue;
          ctx.beginPath();
          ctx.moveTo(s[0].x, s[0].y);
          for (let i = 1; i < s.length; i++) ctx.lineTo(s[i].x, s[i].y);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
    };

    drawAllSkeletons("#ffffff", bubbleWidth);
    drawAllSkeletons("#efe8ff", Math.max(4, bubbleWidth - 6));

    // 2. Clipped liquid fill using offscreen mask
    const comp = document.createElement("canvas");
    comp.width = fillCanvas.width;
    comp.height = fillCanvas.height;
    const cctx = comp.getContext("2d");
    cctx.lineCap = "round";
    cctx.lineJoin = "round";
    cctx.lineWidth = bubbleWidth;
    cctx.strokeStyle = "#ffffff";
    for (const item of layout) {
      for (const s of item.strokes) {
        if (!s.length) continue;
        cctx.beginPath();
        cctx.moveTo(s[0].x, s[0].y);
        for (let i = 1; i < s.length; i++) cctx.lineTo(s[i].x, s[i].y);
        cctx.stroke();
      }
    }
    cctx.globalCompositeOperation = "source-in";
    cctx.drawImage(fillCanvas, 0, 0);
    ctx.drawImage(comp, 0, 0);

    // 3. Dotted center guide
    drawAllSkeletons("rgba(22, 19, 41, 0.36)", 2.5, [1, 9]);

    // 4. Numbered start dots
    if (showStartDots) {
      for (const item of layout) {
        item.strokes.forEach((s, idx) => {
          if (!s.length) return;
          const p0 = s[0];
          const r = idx === 0 ? 11 : 9;
          ctx.beginPath();
          ctx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
          ctx.fillStyle = idx === 0 ? "#7c4dff" : "rgba(124, 77, 255, 0.65)";
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = "#ffffff";
          ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 ${r}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(idx + 1), p0.x, p0.y + 0.5);
        });
      }
    }

    // 5. Sparkles & Confetti
    particles = particles.filter((p) => {
      p.life += dt;
      if (p.life >= p.maxLife) return false;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.confetti) {
        p.vy += 680 * dt;
        p.vx *= 1 - 1.1 * dt;
        p.rot += p.spin * dt;
      }
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.stamp) {
        ctx.font = `${p.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.stamp, p.x, p.y);
      } else if (p.confetti) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.fillStyle = `hsl(${p.hue}, 85%, 62%)`;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (alpha + 0.3), 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${p.hue}, 85%, 78%)`;
        ctx.fill();
      }
      ctx.restore();
      return true;
    });

    ctx.restore();
    requestAnimationFrame(renderLoop);
  }

  // UI bindings
  wordInput.addEventListener("input", () => {
    rawWord = wordInput.value || "koala";
    resizeAndLayout();
  });

  speakBtn.addEventListener("click", () => speakWord(formatWord(rawWord)));
  resetBtn.addEventListener("click", resizeAndLayout);
  celebrateAgain.addEventListener("click", resizeAndLayout);

  caseBtn.addEventListener("click", () => {
    letterCase = letterCase === "asWritten" ? "allCaps" : letterCase === "allCaps" ? "allLowercase" : "asWritten";
    caseBtn.textContent = letterCase === "allCaps" ? "AA" : letterCase === "allLowercase" ? "aa" : "Aa";
    resizeAndLayout();
  });

  dotsBtn.addEventListener("click", () => {
    showStartDots = !showStartDots;
    dotsBtn.classList.toggle("is-active", showStartDots);
    dotsBtn.textContent = showStartDots ? "Start Dots: On" : "Start Dots: Off";
  });

  document.querySelectorAll("[data-preset-word]").forEach((btn) => {
    btn.addEventListener("click", () => {
      rawWord = btn.dataset.presetWord;
      wordInput.value = rawWord;
      resizeAndLayout();
      speakWord(formatWord(rawWord));
    });
  });

  document.querySelectorAll("[data-brush]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBrush = btn.dataset.brush;
      document.querySelectorAll("[data-brush]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  window.addEventListener("resize", resizeAndLayout);
  resizeAndLayout();
  requestAnimationFrame(renderLoop);
})();
