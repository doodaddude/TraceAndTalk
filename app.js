/* ==========================================================================
   Trace & Talk — Full 1-to-1 Browser Application
   Hub + Instant Word Trace + 23 Preloaded & Custom Lists + Guided/Free-Form
   Tracing Engine + 12 Brushes + Speech Recognition + Shape Tracing +
   80-Sticker Book & Scrapbook + Parent Gate & Dashboard
   ========================================================================== */

(() => {
  // MARK: - Themes, Brushes, Stickers & StrokeAlphabet
  const THEMES = [
    { id: "sunshineYellow", title: "Sunshine", hex: "#ffcc2e", rgb: "255, 204, 46" },
    { id: "electricOcean", title: "Ocean Blue", hex: "#1fa1f2", rgb: "31, 161, 242" },
    { id: "candyCoral", title: "Candy Coral", hex: "#fa6170", rgb: "250, 97, 112" },
    { id: "liquidViolet", title: "Liquid Violet", hex: "#9e6bfa", rgb: "158, 107, 250" },
    { id: "mintSplash", title: "Mint Splash", hex: "#2ed9a6", rgb: "46, 217, 166" },
    { id: "bubbleGumPink", title: "Bubble Gum", hex: "#fa73d1", rgb: "250, 115, 209" },
    { id: "lavaOrange", title: "Lava Orange", hex: "#ff7a26", rgb: "255, 122, 38" },
    { id: "cosmicEmerald", title: "Emerald", hex: "#33d173", rgb: "51, 209, 115" }
  ];

  const BRUSHES = [
    { id: "themeGradient", title: "Theme Gradient", icon: "🎨", colors: null, stamp: null },
    { id: "rainbow", title: "Rainbow Glow", icon: "🌈", colors: ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#32ade6", "#007aff", "#af52de"], stamp: null },
    { id: "sparkleGlitter", title: "Glitter Ink", icon: "✨", colors: ["#ffcc00", "#ff2d55", "#ffffff"], stamp: "✨" },
    { id: "slimeFluid", title: "Slime Neon", icon: "🧪", colors: ["#34c759", "#00c7be", "#99ff33"], stamp: null },
    { id: "fireflyTrails", title: "Firefly Trails", icon: "🌟", colors: ["#ff9500", "#ffcc00", "#ffffff"], stamp: "⭐" },
    { id: "pumpkinJack", title: "Halloween Pumpkins 🎃", icon: "🎃", colors: ["#ff7300", "#ffc21f", "#d13800"], stamp: "🎃" },
    { id: "holidayHolly", title: "Christmas Holly 🌿", icon: "🌿", colors: ["#149440", "#47d16b", "#eb1f38"], stamp: "🎄" },
    { id: "candyCane", title: "Candy Cane Stripes 🍬", icon: "🍬", colors: ["#f21e33", "#ffffff", "#f21e33", "#ffffff"], stamp: "🍬" },
    { id: "sweetHearts", title: "Valentine Hearts 💖", icon: "💖", colors: ["#ff61a6", "#fa1f73", "#ffc7e0"], stamp: "💖" },
    { id: "luckyClovers", title: "Lucky Clovers 🍀", icon: "🍀", colors: ["#0dc752", "#ffd91f", "#52eb73"], stamp: "🍀" },
    { id: "spookyGhosts", title: "Spooky Ghosts 👻", icon: "👻", colors: ["#8ce0ff", "#c77afa", "#ffffff"], stamp: "👻" },
    { id: "starryNight", title: "Starry Twilight 🌟", icon: "⭐", colors: ["#1f2685", "#7a38bf", "#ffe052"], stamp: "⭐" }
  ];

  const SIX_COLORS = ["#f24236", "#ff9400", "#ffd600", "#33c759", "#2196f2", "#ad4ce6"];

  const STICKER_CATALOG = [
    ["🦖","T-Rex"],["🦕","Bronto"],["🦁","Lion"],["🐼","Panda"],["🐶","Puppy"],["🐱","Kitty"],["🦄","Unicorn"],["🐰","Bunny"],
    ["🐻","Teddy Bear"],["🦊","Fox"],["🐨","Koala"],["🐯","Tiger"],["🐸","Froggy"],["🐵","Monkey"],["🐧","Penguin"],["🐬","Dolphin"],
    ["🐳","Whale"],["🐙","Octopus"],["🦋","Butterfly"],["🐝","Honeybee"],["🐞","Ladybug"],["🐢","Turtle"],["🦉","Owl"],["🦔","Hedgehog"],
    ["🚀","Rocket"],["🛸","UFO"],["🚗","Race Car"],["🚒","Fire Truck"],["🚓","Police Car"],["🚑","Ambulance"],["✈️","Airplane"],["🚁","Helicopter"],
    ["🚜","Tractor"],["🚂","Train"],["⛵️","Sailboat"],["🚤","Speedboat"],["🚲","Bicycle"],["🛴","Scooter"],["🛹","Skateboard"],["🪐","Planet Saturn"],
    ["🌟","Super Star"],["🌈","Rainbow"],["☀️","Sunshine"],["🌙","Crescent Moon"],["✨","Magic Sparkles"],["🔥","Fire"],["⚡️","Lightning"],["🌸","Cherry Blossom"],
    ["🌻","Sunflower"],["🍀","Lucky Clover"],["🍄","Mushroom"],["🌴","Palm Tree"],["🍎","Red Apple"],["🍓","Strawberry"],["🍌","Banana"],["🍉","Watermelon"],
    ["🍩","Donut"],["🍦","Ice Cream"],["🍕","Pizza"],["🍔","Burger"],["🍟","Fries"],["🧁","Cupcake"],["🍪","Cookie"],["🍿","Popcorn"],
    ["🍭","Lollipop"],["🍫","Chocolate"],["🥞","Pancake"],["🎂","Birthday Cake"],
    ["⚽️","Soccer Ball"],["🏀","Basketball"],["⚾️","Baseball"],["🎾","Tennis"],["🎸","Guitar"],["🎨","Artist Palette"],["👑","Royal Crown"],["💎","Diamond Gem"],
    ["🎈","Balloon"],["🎁","Gift Box"],["🧸","Stuffed Bear"],["🪄","Magic Wand"]
  ];

  const STICKER_CATS = [
    { id: "all", title: "All", emoji: "🌟", range: [0, 80] },
    { id: "animals", title: "Animals", emoji: "🦁", range: [0, 24] },
    { id: "vehicles", title: "Vehicles", emoji: "🚀", range: [24, 40] },
    { id: "nature", title: "Nature", emoji: "🌈", range: [40, 56] },
    { id: "treats", title: "Treats", emoji: "🍦", range: [56, 68] },
    { id: "fun", title: "Fun", emoji: "⚽️", range: [68, 80] }
  ];

  // Hand-authored 62-glyph StrokeAlphabet (a-z, A-Z, 0-9)
  const ln = (...v) => { const p = []; for (let i = 0; i < v.length - 1; i += 2) p.push({ x: v[i], y: v[i + 1] }); return p; };
  const arc = (cx, cy, rx, ry, a0, a1) => {
    const n = Math.max(2, Math.floor(Math.abs(a1 - a0) / 6));
    return Array.from({ length: n + 1 }, (_, i) => {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
      return { x: cx + rx * Math.cos(a), y: cy - ry * Math.sin(a) };
    });
  };
  const join = (...parts) => parts.flat();
  const GLYPHS = {
    a: [arc(0.5,0.5,0.3,0.2,45,405), ln(0.8,0.3,0.8,0.7)],
    b: [ln(0.2,0.02,0.2,0.7), arc(0.5,0.5,0.3,0.2,180,-180)],
    c: [arc(0.5,0.5,0.3,0.2,45,315)],
    d: [arc(0.5,0.5,0.3,0.2,45,405), ln(0.8,0.02,0.8,0.7)],
    e: [join(ln(0.2,0.5,0.8,0.5), arc(0.5,0.5,0.3,0.2,0,320))],
    f: [join(arc(0.65,0.2,0.2,0.18,30,180), ln(0.45,0.2,0.45,0.7)), ln(0.22,0.3,0.7,0.3)],
    g: [arc(0.5,0.5,0.3,0.2,45,405), join(ln(0.8,0.3,0.8,0.82), arc(0.5,0.82,0.3,0.16,0,-160))],
    h: [ln(0.2,0.02,0.2,0.7), join(arc(0.5,0.5,0.3,0.2,180,0), ln(0.8,0.5,0.8,0.7))],
    i: [ln(0.5,0.3,0.5,0.7), ln(0.5,0.1,0.5,0.14)],
    j: [join(ln(0.55,0.3,0.55,0.82), arc(0.3,0.82,0.25,0.16,0,-150)), ln(0.55,0.1,0.55,0.14)],
    k: [ln(0.2,0.02,0.2,0.7), ln(0.78,0.3,0.2,0.55,0.78,0.7)],
    l: [ln(0.5,0.02,0.5,0.7)],
    m: [ln(0.12,0.3,0.12,0.7), join(arc(0.31,0.47,0.19,0.17,180,0), ln(0.5,0.47,0.5,0.7)), join(arc(0.69,0.47,0.19,0.17,180,0), ln(0.88,0.47,0.88,0.7))],
    n: [ln(0.2,0.3,0.2,0.7), join(arc(0.5,0.5,0.3,0.2,180,0), ln(0.8,0.5,0.8,0.7))],
    o: [arc(0.5,0.5,0.3,0.2,90,450)],
    p: [ln(0.2,0.3,0.2,0.98), arc(0.5,0.5,0.3,0.2,180,-180)],
    q: [arc(0.5,0.5,0.3,0.2,45,405), ln(0.8,0.3,0.8,0.98)],
    r: [ln(0.25,0.3,0.25,0.7), arc(0.55,0.52,0.3,0.22,180,60)],
    s: [join(arc(0.5,0.4,0.26,0.1,25,270), arc(0.5,0.6,0.26,0.1,90,-155))],
    t: [ln(0.45,0.08,0.45,0.7), ln(0.2,0.3,0.72,0.3)],
    u: [join(ln(0.2,0.3,0.2,0.55), arc(0.5,0.55,0.3,0.15,180,360), ln(0.8,0.55,0.8,0.3)), ln(0.8,0.3,0.8,0.7)],
    v: [ln(0.2,0.3,0.5,0.7,0.8,0.3)],
    w: [ln(0.1,0.3,0.28,0.7,0.5,0.36,0.72,0.7,0.9,0.3)],
    x: [ln(0.2,0.3,0.8,0.7), ln(0.8,0.3,0.2,0.7)],
    y: [ln(0.2,0.3,0.5,0.7), ln(0.8,0.3,0.38,0.98)],
    z: [ln(0.2,0.3,0.8,0.3,0.2,0.7,0.8,0.7)],
    A: [ln(0.15,0.7,0.5,0.02,0.85,0.7), ln(0.3,0.48,0.7,0.48)],
    B: [ln(0.2,0.02,0.2,0.7), join(ln(0.2,0.02,0.55,0.02), arc(0.55,0.19,0.25,0.17,90,-90), ln(0.55,0.36,0.2,0.36)), join(ln(0.2,0.36,0.6,0.36), arc(0.6,0.53,0.27,0.17,90,-90), ln(0.6,0.7,0.2,0.7))],
    C: [arc(0.55,0.36,0.38,0.34,50,310)],
    D: [ln(0.2,0.02,0.2,0.7), join(ln(0.2,0.02,0.45,0.02), arc(0.45,0.36,0.4,0.34,90,-90), ln(0.45,0.7,0.2,0.7))],
    E: [ln(0.2,0.02,0.2,0.7), ln(0.2,0.02,0.8,0.02), ln(0.2,0.36,0.7,0.36), ln(0.2,0.7,0.8,0.7)],
    F: [ln(0.2,0.02,0.2,0.7), ln(0.2,0.02,0.8,0.02), ln(0.2,0.36,0.7,0.36)],
    G: [join(arc(0.5,0.36,0.38,0.34,45,360), ln(0.88,0.36,0.55,0.36))],
    H: [ln(0.2,0.02,0.2,0.7), ln(0.8,0.02,0.8,0.7), ln(0.2,0.36,0.8,0.36)],
    I: [ln(0.5,0.02,0.5,0.7)],
    J: [join(ln(0.65,0.02,0.65,0.5), arc(0.42,0.5,0.23,0.2,0,-160))],
    K: [ln(0.2,0.02,0.2,0.7), ln(0.8,0.02,0.2,0.4,0.8,0.7)],
    L: [ln(0.2,0.02,0.2,0.7,0.8,0.7)],
    M: [ln(0.15,0.7,0.15,0.02,0.5,0.55,0.85,0.02,0.85,0.7)],
    N: [ln(0.2,0.7,0.2,0.02,0.8,0.7,0.8,0.02)],
    O: [arc(0.5,0.36,0.36,0.34,90,450)],
    P: [ln(0.2,0.02,0.2,0.7), join(ln(0.2,0.02,0.55,0.02), arc(0.55,0.2,0.28,0.18,90,-90), ln(0.55,0.38,0.2,0.38))],
    Q: [arc(0.5,0.36,0.36,0.34,90,450), ln(0.6,0.5,0.85,0.72)],
    R: [ln(0.2,0.02,0.2,0.7), join(ln(0.2,0.02,0.55,0.02), arc(0.55,0.2,0.28,0.18,90,-90), ln(0.55,0.38,0.2,0.38)), ln(0.45,0.38,0.82,0.7)],
    S: [join(arc(0.5,0.19,0.3,0.17,25,270), arc(0.5,0.53,0.3,0.17,90,-155))],
    T: [ln(0.15,0.02,0.85,0.02), ln(0.5,0.02,0.5,0.7)],
    U: [join(ln(0.2,0.02,0.2,0.45), arc(0.5,0.45,0.3,0.25,180,360), ln(0.8,0.45,0.8,0.02))],
    V: [ln(0.15,0.02,0.5,0.7,0.85,0.02)],
    W: [ln(0.08,0.02,0.28,0.7,0.5,0.24,0.72,0.7,0.92,0.02)],
    X: [ln(0.18,0.02,0.82,0.7), ln(0.82,0.02,0.18,0.7)],
    Y: [ln(0.15,0.02,0.5,0.38), ln(0.85,0.02,0.5,0.38,0.5,0.7)],
    Z: [ln(0.18,0.02,0.82,0.02,0.18,0.7,0.82,0.7)],
    0: [arc(0.5,0.36,0.32,0.34,90,450)], 1: [ln(0.35,0.16,0.5,0.02,0.5,0.7)],
    2: [join(arc(0.48,0.22,0.28,0.2,180,0), ln(0.76,0.22,0.2,0.7,0.8,0.7))],
    3: [join(arc(0.5,0.19,0.28,0.17,180,-90), arc(0.5,0.53,0.3,0.17,90,-180))],
    4: [join(ln(0.7,0.5,0.18,0.5), ln(0.18,0.02,0.18,0.5)), ln(0.7,0.02,0.7,0.7)],
    5: [join(ln(0.76,0.02,0.24,0.02,0.24,0.34), arc(0.48,0.52,0.32,0.18,140,-150))],
    6: [join(arc(0.52,0.36,0.3,0.34,80,210), arc(0.5,0.52,0.28,0.18,180,-180))],
    7: [ln(0.2,0.02,0.8,0.02,0.35,0.7)],
    8: [join(arc(0.5,0.19,0.24,0.17,90,450), arc(0.5,0.53,0.3,0.17,90,-270))],
    9: [join(arc(0.5,0.22,0.28,0.2,0,360), arc(0.48,0.36,0.3,0.34,20,-100))]
  };

  // MARK: - Persisted State
  const STORAGE_KEY = "trace_and_talk_web_v1";
  const defaultState = () => ({
    settings: {
      theme: "liquidViolet",
      brushStyle: "rainbow",
      letterCase: "asWritten",
      mysteryMode: true,
      guidedStrokes: false,
      showStartDots: true,
      requireSpokenWord: true,
      preferParentVoice: true,
      autoPlaySpeech: true,
      speechRate: 0.8,
      useDyslexiaFont: false,
      gateStyle: "arithmetic"
    },
    lists: structuredClone(window.TRACE_PRELOADED_SETS || []),
    masteredWords: [],
    sessions: [],
    scrapbook: [
      {
        id: "starter-dino",
        title: "Dino World 🦖",
        updatedAt: Date.now(),
        stickers: [
          { id: "s1", emoji: "🦖", name: "T-Rex", xRatio: 0.35, yRatio: 0.50, scale: 1.3, rot: -6, z: 1 },
          { id: "s2", emoji: "🌟", name: "Super Star", xRatio: 0.72, yRatio: 0.30, scale: 1.1, rot: 15, z: 2 },
          { id: "s3", emoji: "🌴", name: "Palm Tree", xRatio: 0.20, yRatio: 0.65, scale: 1.2, rot: 4, z: 3 },
          { id: "s4", emoji: "🦕", name: "Bronto", xRatio: 0.65, yRatio: 0.62, scale: 1.25, rot: 8, z: 4 }
        ],
        doodles: []
      }
    ],
    activePageId: "starter-dino"
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed, settings: { ...defaultState().settings, ...(parsed.settings || {}) } };
    } catch { return defaultState(); }
  }
  let state = loadState();
  const saveState = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} };

  // MARK: - Helpers (Theme, Speech, Sticker Audio)
  const $ = (id) => document.getElementById(id);
  const currentTheme = () => THEMES.find((t) => t.id === state.settings.theme) || THEMES[3];

  function applyTheme() {
    const t = currentTheme();
    document.documentElement.style.setProperty("--accent", t.hex);
    document.documentElement.style.setProperty("--accent-rgb", t.rgb);
    document.body.classList.toggle("dyslexia-font", !!state.settings.useDyslexiaFont);
    $("btn-case").textContent = state.settings.letterCase === "allCaps" ? "AA" : state.settings.letterCase === "allLowercase" ? "aa" : "Aa";
    renderThemeSwatches();
  }

  function applyCase(text) {
    if (state.settings.letterCase === "allCaps") return text.toUpperCase();
    if (state.settings.letterCase === "allLowercase") return text.toLowerCase();
    return text;
  }

  // MARK: - Parent Voice Store (IndexedDB + MediaRecorder, 1-to-1 with iOS AudioRecorderService)
  const VOICE_DB_NAME = "trace_and_talk_voices_v1";
  const VOICE_STORE = "recordings";
  const voiceUrlCache = new Map(); // normalized word -> objectURL
  let voiceDbPromise = null;
  let activeVoiceAudio = null;

  function normVoiceKey(text) {
    return String(text || "").trim().toLowerCase();
  }

  function openVoiceDB() {
    if (voiceDbPromise) return voiceDbPromise;
    voiceDbPromise = new Promise((resolve) => {
      if (!("indexedDB" in window)) { resolve(null); return; }
      const req = indexedDB.open(VOICE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(VOICE_STORE)) db.createObjectStore(VOICE_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return voiceDbPromise;
  }

  async function hydrateVoiceCache() {
    const db = await openVoiceDB();
    if (!db) return;
    const tx = db.transaction(VOICE_STORE, "readonly");
    const store = tx.objectStore(VOICE_STORE);
    const req = store.openCursor();
    req.onsuccess = () => {
      const cur = req.result;
      if (cur) {
        if (cur.value instanceof Blob) {
          voiceUrlCache.set(cur.key, URL.createObjectURL(cur.value));
        }
        cur.continue();
      } else {
        updateTraceVoiceBadge();
      }
    };
  }

  async function saveVoiceBlob(wordText, blob) {
    const key = normVoiceKey(wordText);
    if (!key || !blob) return;
    if (voiceUrlCache.has(key)) URL.revokeObjectURL(voiceUrlCache.get(key));
    voiceUrlCache.set(key, URL.createObjectURL(blob));
    const db = await openVoiceDB();
    if (db) {
      const tx = db.transaction(VOICE_STORE, "readwrite");
      tx.objectStore(VOICE_STORE).put(blob, key);
    }
    updateTraceVoiceBadge();
  }

  async function deleteVoiceBlob(wordText) {
    const key = normVoiceKey(wordText);
    if (!key) return;
    if (voiceUrlCache.has(key)) {
      URL.revokeObjectURL(voiceUrlCache.get(key));
      voiceUrlCache.delete(key);
    }
    const db = await openVoiceDB();
    if (db) {
      const tx = db.transaction(VOICE_STORE, "readwrite");
      tx.objectStore(VOICE_STORE).delete(key);
    }
    updateTraceVoiceBadge();
  }

  function hasRecordedVoice(wordText) {
    return voiceUrlCache.has(normVoiceKey(wordText));
  }

  function playRecordedVoice(wordText) {
    const url = voiceUrlCache.get(normVoiceKey(wordText));
    if (!url) return false;
    try {
      if (activeVoiceAudio) { activeVoiceAudio.pause(); activeVoiceAudio.currentTime = 0; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      activeVoiceAudio = new Audio(url);
      activeVoiceAudio.play().catch(() => {});
      return true;
    } catch { return false; }
  }

  let activeRecorder = null;
  let activeRecorderStream = null;
  let activeRecorderTag = null;
  let activeRecorderOnStop = null;

  function stopAnyRecording() {
    if (activeRecorder && activeRecorder.state !== "inactive") {
      try { activeRecorder.stop(); } catch {}
    }
  }

  async function startVoiceRecording(tag, onBlobReady, onError) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      if (onError) onError("Voice recording is not supported in this browser.");
      return false;
    }
    stopAnyRecording();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((m) => MediaRecorder.isTypeSupported(m)) || "";
      const mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      const chunks = [];
      activeRecorder = mr;
      activeRecorderStream = stream;
      activeRecorderTag = tag;
      activeRecorderOnStop = onBlobReady;
      mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
        const cb = activeRecorderOnStop;
        activeRecorder = null; activeRecorderStream = null; activeRecorderTag = null; activeRecorderOnStop = null;
        if (cb && blob.size > 0) cb(blob);
      };
      mr.start();
      return true;
    } catch (err) {
      if (onError) onError("Microphone permission denied.");
      return false;
    }
  }

  function updateTraceVoiceBadge() {
    const speakBtn = $("btn-trace-speak");
    if (!speakBtn || !activeWord) return;
    const has = hasRecordedVoice(activeWord.text);
    speakBtn.classList.toggle("has-voice-badge", has);
    speakBtn.title = has ? "Hear recorded parent voice" : "Hear word";
  }

  function speak(text, rate = state.settings.speechRate) {
    if (!text) return;
    if (state.settings.preferParentVoice !== false && playRecordedVoice(text)) return;
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = Math.max(0.5, Math.min(1.0, rate));
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  }

  let activeAudio = null;
  function playStickerSound(emoji, name) {
    const n = (name || "").toLowerCase();
    let file = "sweet_pop";
    // 1. Animals, Dinosaurs & Insects
    if (["🦖","🦕","🦁","🐯"].includes(emoji) || n.includes("rex") || n.includes("bronto") || n.includes("lion") || n.includes("tiger")) file = "roar";
    else if (["🐻","🐼"].includes(emoji) || n.includes("panda") || (n.includes("bear") && !n.includes("stuffed"))) file = "bear_growl";
    else if (["🐶","🦊"].includes(emoji) || n.includes("dog") || n.includes("puppy") || n.includes("fox")) file = "bark";
    else if (emoji === "🐱" || n.includes("cat") || n.includes("kitty")) file = "meow";
    else if (emoji === "🦄" || n.includes("unicorn")) file = "unicorn_chime";
    else if (emoji === "🐰" || n.includes("bunny") || n.includes("rabbit")) file = "bunny_hop";
    else if (["🐨","🦔"].includes(emoji) || n.includes("koala") || n.includes("hedgehog")) file = "koala_squeak";
    else if (emoji === "🐸" || n.includes("frog")) file = "frog";
    else if (emoji === "🐵" || n.includes("monkey")) file = "monkey";
    else if (emoji === "🐧" || n.includes("penguin")) file = "penguin_honk";
    else if (emoji === "🦉" || n.includes("owl")) file = "owl_hoot";
    else if (emoji === "🐦" || n.includes("bird")) file = "chirp";
    else if (emoji === "🐬" || n.includes("dolphin")) file = "dolphin_click";
    else if (emoji === "🐳" || n.includes("whale")) file = "whale_song";
    else if (emoji === "🐙" || n.includes("octopus")) file = "octopus_splash";
    else if (emoji === "🐢" || n.includes("turtle")) file = "turtle_plop";
    else if (emoji === "🐝" || n.includes("bee")) file = "bee_buzz";
    else if (emoji === "🦋" || n.includes("butterfly")) file = "butterfly_flutter";
    else if (emoji === "🐞" || n.includes("ladybug")) file = "ladybug_chirp";
    else if (emoji === "🐘" || n.includes("elephant")) file = "trumpet";
    // 2. Vehicles & Space
    else if (["🚗","🏎️","🚕"].includes(emoji) || n.includes("car") || n.includes("taxi")) file = "car_honk";
    else if (emoji === "🚜" || n.includes("tractor")) file = "tractor_chug";
    else if (["🚒","🚓","🚑"].includes(emoji) || n.includes("siren") || n.includes("police") || n.includes("ambulance")) file = "siren";
    else if (emoji === "🚂" || n.includes("train")) file = "train_whistle";
    else if (["🚲","🛴"].includes(emoji) || n.includes("bicycle") || n.includes("scooter")) file = "bicycle_bell";
    else if (emoji === "🛹" || n.includes("skateboard")) file = "skateboard_roll";
    else if (emoji === "🚁" || n.includes("helicopter")) file = "helicopter_whir";
    else if (["🚀","✈️","✈"].includes(emoji) || n.includes("rocket") || n.includes("plane")) file = "rocket_swoosh";
    else if (["🛸","🪐"].includes(emoji) || n.includes("ufo") || n.includes("saturn")) file = "ufo_warble";
    else if (["⛵️","⛵","🚤"].includes(emoji) || n.includes("boat")) file = "boat_horn";
    // 3. Magic, Nature & Weather
    else if (emoji === "🔥" || n.includes("fire")) file = "fire_crackle";
    else if (["⚡️","⚡"].includes(emoji) || n.includes("lightning")) file = "thunder_zap";
    else if (["🌸","🌻","🍀","🍄","🌴","☀️","☀","🌙"].includes(emoji)) file = "wind_chime";
    else if (["🌟","✨","🪄","🌈","💎","👑"].includes(emoji)) file = "magic_twinkle";
    else if (emoji === "🎸" || n.includes("guitar")) file = "guitar_strum";
    // 4. Foods & Treats
    else if (["🍎","🍓","🍉","🥕","🍿","🍪","🍟"].includes(emoji)) file = "crunch";
    else if (emoji === "🎂" || n.includes("birthday")) file = "party_horn";
    // 5. Sports, Toys & Fun
    else if (["⚽️","⚽","🏀","⚾️","⚾","🎾"].includes(emoji)) file = "sports_bounce";
    else if (emoji === "🎈" || n.includes("balloon")) file = "balloon_pop";
    else if (emoji === "🎁" || n.includes("gift")) file = "party_horn";
    else if (["🧸","🎨"].includes(emoji) || n.includes("stuffed") || n.includes("palette")) file = "squeaky_toy";
    try {
      if (activeAudio) { activeAudio.pause(); activeAudio.currentTime = 0; }
      activeAudio = new Audio(`assets/audio/${file}.wav`);
      activeAudio.play().catch(() => {});
    } catch {}
  }

  function showView(viewId) {
    document.querySelectorAll(".app-view").forEach((v) => v.classList.remove("is-active"));
    $(viewId).classList.add("is-active");
    window.scrollTo(0, 0);
  }

  // MARK: - 1. CHILD HUB
  let selectedCategoryId = null;

  function renderThemeSwatches() {
    const grid = $("theme-swatch-grid");
    grid.innerHTML = "";
    THEMES.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-swatch" + (state.settings.theme === t.id ? " is-selected" : "");
      btn.style.background = t.hex;
      btn.title = t.title;
      btn.textContent = state.settings.theme === t.id ? "✓" : "";
      btn.onclick = () => {
        state.settings.theme = t.id;
        saveState();
        applyTheme();
        $("theme-popover").hidden = true;
      };
      grid.appendChild(btn);
    });
  }

  function renderHub() {
    const allWords = state.lists.flatMap((l) => l.words);
    const nonNumbers = allWords.filter((w) => !/^\d+$/.test(w.text));
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const wotd = nonNumbers.length ? nonNumbers[dayOfYear % nonNumbers.length] : { text: "koala", icon: "🐨" };

    // Word of the Day Card
    $("wotd-container").innerHTML = `
      <div class="glass-panel hero-banner-card" id="wotd-card" role="button" tabindex="0">
        <div class="wotd-icon-circle">${wotd.icon || "✨"}</div>
        <div class="hero-banner-copy">
          <div class="hero-kicker-row"><span class="kicker-yellow">✨ WORD OF THE DAY</span></div>
          <div class="hero-banner-title">${applyCase(wotd.text)}</div>
          <div class="hero-banner-sub">Tap to trace &amp; learn phonics ➔</div>
        </div>
        <button type="button" class="glass-circle-btn" id="wotd-speak" aria-label="Hear word">🔊</button>
      </div>`;
    $("wotd-card").onclick = (e) => { if (e.target.id !== "wotd-speak") openTracing(wotd); };
    $("wotd-speak").onclick = (e) => { e.stopPropagation(); speak(wotd.text); };

    if (!selectedCategoryId) {
      $("hub-home").hidden = false;
      $("hub-category-detail").hidden = true;
      const grid = $("categories-grid");
      grid.innerHTML = "";
      state.lists.forEach((list) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "glass-panel cat-tile";
        btn.innerHTML = `
          <div class="cat-tile-top">
            <div class="cat-icon-circle">${list.icon || "⭐"}</div>
            <span style="opacity:0.5;font-size:1.2rem;">›</span>
          </div>
          <div>
            <div class="cat-title">${list.title}</div>
            <div class="cat-count">${list.words.length} Words</div>
          </div>`;
        btn.onclick = () => { selectedCategoryId = list.id; renderHub(); };
        grid.appendChild(btn);
      });
    } else {
      const list = state.lists.find((l) => l.id === selectedCategoryId);
      if (!list) { selectedCategoryId = null; renderHub(); return; }
      $("hub-home").hidden = true;
      $("hub-category-detail").hidden = false;
      $("cat-detail-icon").textContent = list.icon || "⭐";
      $("cat-detail-title").textContent = list.title;
      const wGrid = $("words-grid");
      wGrid.innerHTML = "";
      list.words.forEach((w) => {
        const mastered = state.masteredWords.includes(w.text.toLowerCase());
        const card = document.createElement("div");
        card.className = "glass-panel word-card" + (mastered ? " is-mastered" : "");
        card.innerHTML = `
          <div class="word-card-top">
            <span>${mastered ? "⭐" : ""}</span>
            <button type="button" class="glass-circle-btn" style="width:32px;height:32px;font-size:0.85rem;" aria-label="Hear ${w.text}">🔊</button>
          </div>
          <div class="word-icon-circle">${w.icon || w.text[0].toUpperCase()}</div>
          <div class="word-card-text">${applyCase(w.text)}</div>`;
        card.querySelector("button").onclick = (e) => { e.stopPropagation(); speak(w.text); };
        card.onclick = () => openTracing(w);
        wGrid.appendChild(card);
      });
    }
  }

  $("instant-trace-form").onsubmit = (e) => {
    e.preventDefault();
    const raw = $("instant-word-input").value.trim().replace(/[^a-zA-Z0-9 ]/g, "");
    if (!raw) return;
    openTracing({ text: raw, icon: "✨" });
  };
  $("instant-speak-btn").onclick = () => {
    const raw = $("instant-word-input").value.trim();
    if (raw) speak(raw);
  };
  $("btn-case").onclick = () => {
    const order = ["asWritten", "allCaps", "allLowercase"];
    state.settings.letterCase = order[(order.indexOf(state.settings.letterCase) + 1) % 3];
    saveState(); applyTheme(); renderHub();
  };
  $("btn-theme").onclick = (e) => {
    e.stopPropagation();
    $("theme-popover").hidden = !$("theme-popover").hidden;
  };
  document.addEventListener("click", () => { $("theme-popover").hidden = true; });
  $("btn-back-themes").onclick = () => { selectedCategoryId = null; renderHub(); };
  $("btn-quick-new-list").onclick = () => promptCreateList();
  $("btn-cat-add-word").onclick = () => {
    const list = state.lists.find((l) => l.id === selectedCategoryId);
    if (list) openListDetail(list.id);
  };

  // MARK: - 2. TRACING ENGINE
  const tCanvas = $("tracing-canvas");
  const tCtx = tCanvas.getContext("2d");
  const fillCanvas = document.createElement("canvas");
  const fillCtx = fillCanvas.getContext("2d");
  const maskCanvas = document.createElement("canvas");
  const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });

  let activeWord = { text: "koala", icon: "🐨" };
  let tLayout = [], tBubbleW = 28, tMask = null, tFilled = null, tTotalPx = 0, tFilledPx = 0;
  let tDrawing = false, tLastPt = null, tCelebrated = false, tParticles = [], tAnimId = null;

  function openTracing(wordObj) {
    activeWord = wordObj;
    showView("view-tracing");
    renderBrushBar();
    setupTracingExtras();
    updateTraceVoiceBadge();
    requestAnimationFrame(() => {
      resizeTracingCanvas();
      if (state.settings.autoPlaySpeech) speak(activeWord.text);
      startTracingLoop();
    });
  }

  function setupTracingExtras() {
    const num = /^\d+$/.test(activeWord.text) ? parseInt(activeWord.text, 10) : 0;
    const countBar = $("trace-counting-bar");
    const mystCard = $("trace-mystery-card");
    if (num >= 1 && num <= 20) {
      countBar.hidden = false; mystCard.hidden = true;
      countBar.innerHTML = "";
      for (let i = 1; i <= num; i++) {
        const b = document.createElement("button");
        b.type = "button"; b.className = "count-apple-btn"; b.textContent = "🍎";
        b.onclick = () => { b.classList.toggle("is-counted"); b.textContent = b.classList.contains("is-counted") ? "⭐️" : "🍎"; };
        countBar.appendChild(b);
      }
    } else if (state.settings.mysteryMode && activeWord.icon) {
      countBar.hidden = true; mystCard.hidden = false;
      $("mystery-icon").textContent = activeWord.icon;
      $("mystery-fog").style.opacity = "1";
      $("mystery-text").textContent = "Trace to reveal the secret picture!";
    } else {
      countBar.hidden = true; mystCard.hidden = true;
    }
  }

  function renderBrushBar() {
    const bar = $("trace-brush-bar");
    bar.innerHTML = "";
    BRUSHES.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const active = state.settings.brushStyle === b.id;
      btn.className = "brush-chip" + (active ? " is-active" : "");
      btn.textContent = active ? `${b.icon} ${b.title}` : b.icon;
      btn.title = b.title;
      btn.onclick = () => { state.settings.brushStyle = b.id; saveState(); renderBrushBar(); };
      bar.appendChild(btn);
    });
  }

  function resizeTracingCanvas() {
    const rect = $("tracing-canvas-container").getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.floor(rect.width)), h = Math.max(240, Math.floor(rect.height));
    tCanvas.width = w * dpr; tCanvas.height = h * dpr;
    fillCanvas.width = w; fillCanvas.height = h;
    maskCanvas.width = Math.floor(w * 0.5); maskCanvas.height = Math.floor(h * 0.5);

    const text = applyCase(activeWord.text);
    const chars = [...text].filter((c) => c === " " || GLYPHS[c]);
    const nonSp = chars.filter((c) => c !== " ").length;
    const sp = chars.length - nonSp;
    const aspect = nonSp <= 5 ? 0.68 : nonSp <= 10 ? 0.58 : 0.48;
    const units = nonSp * aspect + sp * 0.44 * aspect;
    const lh = Math.min((h - 50) * 0.82, units > 0 ? (w - 48) / units : (h - 50) * 0.7);
    const cellW = lh * aspect, spW = cellW * 0.44;
    tBubbleW = Math.max(14, lh * 0.13);
    let curX = (w - (nonSp * cellW + sp * spW)) / 2;
    const curY = (h - lh) / 2;

    tLayout = [];
    for (const ch of chars) {
      if (ch === " ") { curX += spW; continue; }
      const strokes = (GLYPHS[ch] || []).map((pts) => pts.map((p) => ({ x: curX + p.x * cellW, y: curY + p.y * lh })));
      tLayout.push({ ch, strokes });
      curX += cellW;
    }

    maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    maskCtx.save(); maskCtx.scale(0.5, 0.5);
    maskCtx.lineCap = "round"; maskCtx.lineJoin = "round"; maskCtx.lineWidth = tBubbleW; maskCtx.strokeStyle = "#fff";
    tLayout.forEach((it) => it.strokes.forEach((s) => {
      if (!s.length) return;
      maskCtx.beginPath(); maskCtx.moveTo(s[0].x, s[0].y);
      for (let i = 1; i < s.length; i++) maskCtx.lineTo(s[i].x, s[i].y);
      maskCtx.stroke();
    }));
    maskCtx.restore();

    const data = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    const len = maskCanvas.width * maskCanvas.height;
    tMask = new Uint8Array(len); tFilled = new Uint8Array(len);
    tTotalPx = 0; tFilledPx = 0;
    for (let i = 0; i < len; i++) { if (data[i * 4 + 3] > 100) { tMask[i] = 1; tTotalPx++; } }

    fillCtx.clearRect(0, 0, w, h);
    tParticles = []; tCelebrated = false;
    $("speech-unlock-overlay").hidden = true;
    $("celebration-overlay").hidden = true;
    updateTraceCoverage();
  }

  function updateTraceCoverage() {
    const ratio = tTotalPx > 0 ? tFilledPx / tTotalPx : 0;
    const pct = Math.min(100, Math.round(ratio * 100));
    $("trace-pct").textContent = `${pct}%`;
    if (!$("trace-mystery-card").hidden) {
      $("mystery-fog").style.opacity = String(Math.max(0, 1 - ratio * 1.35));
      $("mystery-text").textContent = ratio >= 0.85 ? "You uncovered it!" : "Trace to reveal the secret picture!";
    }
    if (ratio >= 0.88 && !tCelebrated) {
      tCelebrated = true;
      $("trace-pct").textContent = "100%";
      recordPracticeSession(activeWord.text, 1.0, true);
      spawnTracingConfetti();
      speak(activeWord.text);
      if (state.settings.requireSpokenWord) {
        openTalkOverlay(false);
      } else {
        showCelebrationCard();
      }
    }
  }

  function showCelebrationCard() {
    $("speech-unlock-overlay").hidden = true;
    $("celeb-word").textContent = applyCase(activeWord.text);
    const shapeBtn = $("btn-open-shape-trace");
    if (activeWord.icon) {
      shapeBtn.hidden = false;
      const cap = activeWord.text.charAt(0).toUpperCase() + activeWord.text.slice(1);
      shapeBtn.textContent = `🖌️ Draw the ${cap} Shape! ${activeWord.icon}`;
    } else {
      shapeBtn.hidden = true;
    }
    $("celebration-overlay").hidden = false;
  }

  function recordPracticeSession(wordText, accuracy, completed) {
    const key = wordText.toLowerCase();
    if (completed && !state.masteredWords.includes(key)) state.masteredWords.push(key);
    state.sessions.unshift({ id: Date.now(), wordText, date: Date.now(), accuracy, completed });
    if (state.sessions.length > 50) state.sessions.length = 50;
    saveState();
  }

  function stampTrace(x, y) {
    if (!tMask) return 0;
    const mx = Math.round(x * 0.5), my = Math.round(y * 0.5);
    const r = Math.ceil(tBubbleW * 0.72 * 0.5), r2 = r * r;
    const mw = maskCanvas.width, mh = maskCanvas.height;
    let gained = 0;
    for (let dy = -r; dy <= r; dy++) {
      const yy = my + dy; if (yy < 0 || yy >= mh) continue;
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r2) continue;
        const xx = mx + dx; if (xx < 0 || xx >= mw) continue;
        const idx = yy * mw + xx;
        if (tMask[idx] && !tFilled[idx]) { tFilled[idx] = 1; tFilledPx++; gained++; }
      }
    }
    return gained;
  }

  function drawTraceSeg(a, b) {
    const brush = BRUSHES.find((x) => x.id === state.settings.brushStyle) || BRUSHES[1];
    const cols = brush.colors || [currentTheme().hex, "#ffffff"];
    fillCtx.save();
    fillCtx.lineCap = "round"; fillCtx.lineJoin = "round"; fillCtx.lineWidth = tBubbleW * 1.45;
    const grad = fillCtx.createLinearGradient(0, 0, fillCanvas.width, fillCanvas.height);
    cols.forEach((c, i) => grad.addColorStop(i / Math.max(cols.length - 1, 1), c));
    fillCtx.strokeStyle = grad;
    fillCtx.beginPath(); fillCtx.moveTo(a.x, a.y); fillCtx.lineTo(b.x, b.y); fillCtx.stroke();
    fillCtx.restore();

    const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 6));
    let gained = 0;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      gained += stampTrace(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
    }
    if (gained > 0) {
      for (let i = 0; i < 2; i++) {
        if (tParticles.length < 280) {
          tParticles.push({
            x: b.x, y: b.y, vx: (Math.random() - 0.5) * 80, vy: -15 - Math.random() * 55,
            life: 0, maxLife: 0.65, size: brush.stamp ? 18 : 5, hue: Math.random() * 360,
            confetti: false, stamp: brush.stamp
          });
        }
      }
      updateTraceCoverage();
    }
  }

  function spawnTracingConfetti() {
    const brush = BRUSHES.find((x) => x.id === state.settings.brushStyle) || BRUSHES[1];
    for (let i = 0; i < 110; i++) {
      const ang = Math.random() * Math.PI * 2, spd = 140 + Math.random() * 380;
      tParticles.push({
        x: fillCanvas.width / 2, y: fillCanvas.height * 0.45,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 180,
        life: 0, maxLife: 1.5 + Math.random() * 0.9, size: 9, hue: Math.random() * 360,
        rot: Math.random() * 6, spin: (Math.random() - 0.5) * 10, confetti: true, stamp: brush.stamp
      });
    }
  }

  const getTPos = (e) => { const r = tCanvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  tCanvas.addEventListener("pointerdown", (e) => {
    if (tCelebrated) return;
    tCanvas.setPointerCapture(e.pointerId); tDrawing = true;
    const p = getTPos(e); tLastPt = p; drawTraceSeg(p, { x: p.x + 0.2, y: p.y + 0.2 });
  });
  tCanvas.addEventListener("pointermove", (e) => {
    if (!tDrawing || tCelebrated) return;
    const p = getTPos(e); if (tLastPt) drawTraceSeg(tLastPt, p); tLastPt = p;
  });
  const stopTDraw = () => { tDrawing = false; tLastPt = null; };
  tCanvas.addEventListener("pointerup", stopTDraw);
  tCanvas.addEventListener("pointercancel", stopTDraw);

  function startTracingLoop() {
    if (tAnimId) cancelAnimationFrame(tAnimId);
    let prev = performance.now();
    const comp = document.createElement("canvas");
    const cctx = comp.getContext("2d");
    const frame = (now) => {
      if (!$("view-tracing").classList.contains("is-active")) { tAnimId = null; return; }
      const dt = Math.min((now - prev) / 1000, 0.05); prev = now;
      const dpr = tCanvas.width / Math.max(fillCanvas.width, 1);
      tCtx.save(); tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tCtx.clearRect(0, 0, fillCanvas.width, fillCanvas.height);

      const drawSkel = (ctx, col, w, dash = []) => {
        ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash);
        tLayout.forEach((it) => it.strokes.forEach((s) => {
          if (!s.length) return;
          ctx.beginPath(); ctx.moveTo(s[0].x, s[0].y);
          for (let i = 1; i < s.length; i++) ctx.lineTo(s[i].x, s[i].y);
          ctx.stroke();
        }));
        ctx.setLineDash([]);
      };

      drawSkel(tCtx, "#ffffff", tBubbleW);
      drawSkel(tCtx, "#efe8ff", Math.max(4, tBubbleW - 7));

      comp.width = fillCanvas.width; comp.height = fillCanvas.height;
      cctx.clearRect(0, 0, comp.width, comp.height);
      drawSkel(cctx, "#ffffff", tBubbleW);
      cctx.globalCompositeOperation = "source-in";
      cctx.drawImage(fillCanvas, 0, 0);
      cctx.globalCompositeOperation = "source-over";
      tCtx.drawImage(comp, 0, 0);

      drawSkel(tCtx, "rgba(0,0,0,0.38)", 2.8, [1, 10]);

      if (state.settings.showStartDots) {
        tLayout.forEach((it) => it.strokes.forEach((s, idx) => {
          if (!s.length) return;
          const p0 = s[0], r = idx === 0 ? 12 : 9;
          tCtx.beginPath(); tCtx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
          tCtx.fillStyle = currentTheme().hex; tCtx.fill();
          tCtx.lineWidth = 2; tCtx.strokeStyle = "#fff"; tCtx.stroke();
          tCtx.fillStyle = "#fff"; tCtx.font = `800 ${r}px "Plus Jakarta Sans", sans-serif`;
          tCtx.textAlign = "center"; tCtx.textBaseline = "middle";
          tCtx.fillText(String(idx + 1), p0.x, p0.y + 0.5);
        }));
      }

      tParticles = tParticles.filter((p) => {
        p.life += dt; if (p.life >= p.maxLife) return false;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.confetti) { p.vy += 700 * dt; p.vx *= 1 - 1.1 * dt; p.rot += p.spin * dt; }
        const a = Math.max(0, 1 - p.life / p.maxLife);
        tCtx.save(); tCtx.globalAlpha = a;
        if (p.stamp) {
          tCtx.font = `${p.size}px sans-serif`; tCtx.textAlign = "center"; tCtx.textBaseline = "middle";
          tCtx.fillText(p.stamp, p.x, p.y);
        } else if (p.confetti) {
          tCtx.translate(p.x, p.y); tCtx.rotate(p.rot || 0);
          tCtx.fillStyle = `hsl(${p.hue}, 82%, 62%)`;
          tCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
        } else {
          tCtx.beginPath(); tCtx.arc(p.x, p.y, p.size * (a + 0.3), 0, Math.PI * 2);
          tCtx.fillStyle = `hsl(${p.hue}, 85%, 78%)`; tCtx.fill();
        }
        tCtx.restore();
        return true;
      });
      tCtx.restore();
      tAnimId = requestAnimationFrame(frame);
    };
    tAnimId = requestAnimationFrame(frame);
  }

  $("btn-trace-back").onclick = () => { stopAnyRecording(); stopSpeechRecognition(); showView("view-hub"); renderHub(); };
  $("btn-trace-restart").onclick = () => { stopSpeechRecognition(); resizeTracingCanvas(); };
  $("btn-trace-speak").onclick = () => speak(activeWord.text);
  $("btn-celeb-again").onclick = () => resizeTracingCanvas();
  $("btn-celeb-done").onclick = () => { showView("view-hub"); renderHub(); };

  let activeSpeechRec = null;
  let speechStandaloneMode = false;

  function stopSpeechRecognition() {
    if (activeSpeechRec) {
      try { activeSpeechRec.stop(); } catch {}
      activeSpeechRec = null;
    }
    const mic = $("speech-mic-icon");
    if (mic) mic.classList.remove("is-listening");
  }

  function openTalkOverlay(standalone) {
    speechStandaloneMode = !!standalone;
    $("speech-target-word").textContent = applyCase(activeWord.text);
    $("speech-heard-text").textContent = "Tap Speak Now and say the word!";
    $("btn-speech-skip").textContent = standalone ? "Close" : "Skip";
    $("speech-unlock-overlay").hidden = false;
    startSpeechRecognition();
  }

  function startSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      $("speech-heard-text").textContent = "Speech recognition isn't supported in this browser — tap Skip or Hear!";
      return;
    }
    stopSpeechRecognition();
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    activeSpeechRec = rec;
    $("speech-mic-icon").classList.add("is-listening");
    $("speech-heard-text").textContent = "Listening... say the word!";
    rec.onresult = (ev) => {
      const spoken = Array.from(ev.results).map((r) => r[0].transcript).join(" ").toLowerCase();
      $("speech-heard-text").textContent = `Heard: "${spoken}"`;
      const target = activeWord.text.toLowerCase().trim();
      if (spoken.includes(target)) {
        stopSpeechRecognition();
        $("speech-heard-text").textContent = `Awesome! You said "${activeWord.text}"! 🎉`;
        setTimeout(() => {
          $("speech-unlock-overlay").hidden = true;
          if (!speechStandaloneMode) showCelebrationCard();
        }, 650);
      }
    };
    rec.onerror = (e) => {
      $("speech-mic-icon").classList.remove("is-listening");
      $("speech-heard-text").textContent = e.error === "not-allowed"
        ? "Microphone permission needed — allow mic or tap Skip."
        : "Tap Speak Now to try again, or Skip.";
    };
    rec.onend = () => {
      $("speech-mic-icon").classList.remove("is-listening");
      activeSpeechRec = null;
    };
    try { rec.start(); } catch {}
  }

  $("btn-trace-talk").onclick = () => {
    if (!activeWord) return;
    openTalkOverlay(true);
  };

  $("btn-trace-record").onclick = async () => {
    if (!activeWord) return;
    const btn = $("btn-trace-record");
    if (activeRecorder && activeRecorderTag === "trace-bar") {
      stopAnyRecording();
      btn.classList.remove("is-recording");
      btn.textContent = "⏺️";
      return;
    }
    const wordText = activeWord.text;
    const ok = await startVoiceRecording(
      "trace-bar",
      async (blob) => {
        btn.classList.remove("is-recording");
        btn.textContent = "⏺️";
        await saveVoiceBlob(wordText, blob);
        playRecordedVoice(wordText);
      },
      (msg) => alert(msg)
    );
    if (ok) {
      btn.classList.add("is-recording");
      btn.textContent = "⏹️";
    }
  };

  $("btn-speech-hear").onclick = () => { if (activeWord) speak(activeWord.text); };
  $("btn-speech-skip").onclick = () => {
    stopSpeechRecognition();
    $("speech-unlock-overlay").hidden = true;
    if (!speechStandaloneMode) showCelebrationCard();
  };
  $("btn-speech-listen").onclick = () => startSpeechRecognition();

  // MARK: - 3. SHAPE TRACING MODAL
  let shapeStrokes = [], shapeCur = null, shapeColor = 0, shapeWidth = 8;
  const sCanvas = $("shape-canvas"), sCtx = sCanvas.getContext("2d");

  function openShapeTracing() {
    $("modal-shape-tracing").hidden = false;
    const cap = activeWord.text.charAt(0).toUpperCase() + activeWord.text.slice(1);
    $("shape-sheet-title").textContent = `Trace the ${cap}!`;
    $("shape-guide-icon").textContent = activeWord.icon || "⭐";
    $("shape-awesome").hidden = true;
    shapeStrokes = []; shapeCur = null;
    const r = sCanvas.parentElement.getBoundingClientRect();
    sCanvas.width = Math.max(300, Math.floor(r.width)); sCanvas.height = Math.max(240, Math.floor(r.height));
    renderMarkerBar($("shape-marker-bar"), () => shapeWidth, (w) => { shapeWidth = w; }, () => shapeColor, (c) => { shapeColor = c; },
      () => { shapeStrokes.pop(); redrawShape(); }, () => { shapeStrokes = []; redrawShape(); });
    redrawShape();
  }
  function redrawShape() {
    sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
    const draw = (st) => {
      if (!st || !st.pts.length) return;
      sCtx.lineCap = "round"; sCtx.lineJoin = "round"; sCtx.lineWidth = st.w; sCtx.strokeStyle = SIX_COLORS[st.c];
      sCtx.beginPath(); sCtx.moveTo(st.pts[0].x, st.pts[0].y);
      for (let i = 1; i < st.pts.length; i++) sCtx.lineTo(st.pts[i].x, st.pts[i].y);
      sCtx.stroke();
    };
    shapeStrokes.forEach(draw); if (shapeCur) draw(shapeCur);
  }
  sCanvas.addEventListener("pointerdown", (e) => {
    sCanvas.setPointerCapture(e.pointerId);
    const r = sCanvas.getBoundingClientRect();
    shapeCur = { c: shapeColor, w: shapeWidth, pts: [{ x: e.clientX - r.left, y: e.clientY - r.top }] };
    redrawShape();
  });
  sCanvas.addEventListener("pointermove", (e) => {
    if (!shapeCur) return;
    const r = sCanvas.getBoundingClientRect();
    shapeCur.pts.push({ x: e.clientX - r.left, y: e.clientY - r.top }); redrawShape();
  });
  const endShape = () => { if (shapeCur) { shapeStrokes.push(shapeCur); shapeCur = null; redrawShape(); } };
  sCanvas.addEventListener("pointerup", endShape); sCanvas.addEventListener("pointercancel", endShape);
  $("btn-open-shape-trace").onclick = openShapeTracing;
  $("btn-shape-close").onclick = () => { $("modal-shape-tracing").hidden = true; };
  $("btn-shape-done").onclick = () => {
    $("shape-awesome").hidden = false;
    setTimeout(() => { $("modal-shape-tracing").hidden = true; }, 1100);
  };

  function renderMarkerBar(container, getW, setW, getC, setC, onUndo, onClear) {
    container.innerHTML = "";
    [[4, "Thin", 6], [8, "Med", 12], [16, "Thick", 18]].forEach(([w, lbl, dot]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "thickness-btn" + (getW() === w ? " is-active" : "");
      b.innerHTML = `<span class="thickness-dot" style="width:${dot}px;height:${dot}px"></span><span class="thickness-lbl">${lbl}</span>`;
      b.onclick = () => { setW(w); renderMarkerBar(container, getW, setW, getC, setC, onUndo, onClear); };
      container.appendChild(b);
    });
    SIX_COLORS.forEach((hex, idx) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "color-dot-btn" + (getC() === idx ? " is-active" : "");
      b.style.background = hex; b.textContent = getC() === idx ? "✓" : "";
      b.onclick = () => { setC(idx); renderMarkerBar(container, getW, setW, getC, setC, onUndo, onClear); };
      container.appendChild(b);
    });
    const u = document.createElement("button"); u.type = "button"; u.className = "glass-circle-btn"; u.textContent = "↩️"; u.onclick = onUndo;
    const c = document.createElement("button"); c.type = "button"; c.className = "glass-circle-btn"; c.textContent = "🗑️"; c.onclick = onClear;
    container.append(u, c);
  }

  // MARK: - 4. STICKER BOOK & SCRAPBOOK STUDIO
  let stColorMode = false, stCat = "all", stSelectedId = null, stColorIdx = 0, stWidth = 8, stCurDoodle = null;
  const dCanvas = $("doodle-canvas"), dCtx = dCanvas.getContext("2d");

  const activePage = () => {
    let p = state.scrapbook.find((x) => x.id === state.activePageId);
    if (!p) { p = state.scrapbook[0] || { id: "page-" + Date.now(), title: "Blank Canvas ✨", updatedAt: Date.now(), stickers: [], doodles: [] }; state.activePageId = p.id; }
    return p;
  };

  function showStickerToast(msg) {
    const el = $("sticker-toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 2000);
  }

  function openStickerBook() {
    showView("view-stickerbook");
    stSelectedId = null;
    requestAnimationFrame(() => {
      const r = $("sticker-canvas-wrap").getBoundingClientRect();
      dCanvas.width = Math.max(300, Math.floor(r.width)); dCanvas.height = Math.max(240, Math.floor(r.height));
      renderStickerBookUI();
    });
  }

  function renderStickerBookUI() {
    $("btn-mode-stickers").classList.toggle("is-active", !stColorMode);
    $("btn-mode-draw").classList.toggle("is-active", stColorMode);
    $("sticker-tray-panel").hidden = stColorMode;
    $("sticker-color-panel").hidden = !stColorMode;
    $("sticker-transform-bar").hidden = !stSelectedId || stColorMode;

    // Category Pills
    const pills = $("sticker-cat-pills"); pills.innerHTML = "";
    STICKER_CATS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "sticker-cat-pill" + (stCat === c.id ? " is-active" : "");
      b.textContent = `${c.emoji} ${c.title}`;
      b.onclick = () => { stCat = c.id; renderStickerBookUI(); };
      pills.appendChild(b);
    });

    // Sticker Tray Tiles (Tap to paste + Upward drag to place!)
    const row = $("sticker-tray-row"); row.innerHTML = "";
    const catObj = STICKER_CATS.find((c) => c.id === stCat) || STICKER_CATS[0];
    STICKER_CATALOG.slice(catObj.range[0], catObj.range[1]).forEach(([emoji, name]) => {
      const tile = document.createElement("div");
      tile.className = "sticker-tile"; tile.textContent = emoji; tile.title = name;
      tile.addEventListener("pointerdown", (e) => {
        const startX = e.clientX, startY = e.clientY;
        let draggingOut = false;
        const floater = $("floating-drag-sticker");
        const onMove = (ev) => {
          const dx = ev.clientX - startX, dy = ev.clientY - startY;
          if (!draggingOut && dy < -14 && Math.abs(dy) > Math.abs(dx) * 1.1) {
            draggingOut = true;
            playStickerSound(emoji, name);
            floater.textContent = emoji; floater.hidden = false;
          }
          if (draggingOut) {
            floater.style.left = `${ev.clientX}px`; floater.style.top = `${ev.clientY}px`;
          }
        };
        const onUp = (ev) => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          floater.hidden = true;
          const page = activePage();
          const maxZ = page.stickers.reduce((m, s) => Math.max(m, s.z || 0), 0);
          if (draggingOut) {
            const cr = $("sticker-canvas-wrap").getBoundingClientRect();
            const xr = Math.max(0.06, Math.min(0.94, (ev.clientX - cr.left) / cr.width));
            const yr = Math.max(0.06, Math.min(0.94, (ev.clientY - cr.top) / cr.height));
            page.stickers.push({ id: "st-" + Date.now() + Math.random(), emoji, name, xRatio: xr, yRatio: yr, scale: 1, rot: (Math.random() - 0.5) * 20, z: maxZ + 1 });
            page.updatedAt = Date.now(); saveState(); renderPlacedStickers();
          } else if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 10) {
            playStickerSound(emoji, name);
            page.stickers.push({ id: "st-" + Date.now() + Math.random(), emoji, name, xRatio: 0.25 + Math.random() * 0.5, yRatio: 0.25 + Math.random() * 0.5, scale: 1, rot: (Math.random() - 0.5) * 24, z: maxZ + 1 });
            page.updatedAt = Date.now(); saveState(); renderPlacedStickers();
          }
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
      row.appendChild(tile);
    });

    if (stColorMode) {
      renderMarkerBar($("sticker-color-panel"), () => stWidth, (w) => { stWidth = w; }, () => stColorIdx, (c) => { stColorIdx = c; },
        () => { const p = activePage(); if (p.doodles.length) { p.doodles.pop(); saveState(); redrawDoodles(); showStickerToast("Undone ↩️"); } },
        () => { const p = activePage(); p.doodles = []; saveState(); redrawDoodles(); showStickerToast("Doodles Cleared 🧹"); });
    }
    renderPlacedStickers();
    redrawDoodles();
  }

  function renderPlacedStickers() {
    const layer = $("placed-stickers-layer"); layer.innerHTML = "";
    const page = activePage();
    [...page.stickers].sort((a, b) => (a.z || 0) - (b.z || 0)).forEach((st) => {
      const el = document.createElement("div");
      el.className = "placed-sticker" + (st.id === stSelectedId ? " is-selected" : "");
      el.textContent = st.emoji;
      el.style.left = `${st.xRatio * 100}%`; el.style.top = `${st.yRatio * 100}%`;
      el.style.transform = `translate(-50%, -50%) scale(${st.scale || 1}) rotate(${st.rot || 0}deg)`;
      el.style.zIndex = String(Math.round(st.z || 1));
      if (!stColorMode) {
        el.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
          stSelectedId = st.id;
          $("sticker-transform-bar").hidden = false;
          const cr = $("sticker-canvas-wrap").getBoundingClientRect();
          const startX = e.clientX, startY = e.clientY, origX = st.xRatio, origY = st.yRatio;
          let moved = false;
          const onMove = (ev) => {
            if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 4) moved = true;
            if (moved) {
              st.xRatio = Math.max(0.04, Math.min(0.96, origX + (ev.clientX - startX) / cr.width));
              st.yRatio = Math.max(0.04, Math.min(0.96, origY + (ev.clientY - startY) / cr.height));
              el.style.left = `${st.xRatio * 100}%`; el.style.top = `${st.yRatio * 100}%`;
            }
          };
          const onUp = () => {
            window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp);
            if (!moved) playStickerSound(st.emoji, st.name);
            page.updatedAt = Date.now(); saveState(); renderPlacedStickers();
          };
          window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp);
        });
      }
      layer.appendChild(el);
    });
  }

  function redrawDoodles() {
    dCtx.clearRect(0, 0, dCanvas.width, dCanvas.height);
    const draw = (st) => {
      if (!st || !st.pts.length) return;
      dCtx.lineCap = "round"; dCtx.lineJoin = "round"; dCtx.lineWidth = st.w; dCtx.strokeStyle = SIX_COLORS[st.c];
      dCtx.beginPath(); dCtx.moveTo(st.pts[0].x * dCanvas.width, st.pts[0].y * dCanvas.height);
      for (let i = 1; i < st.pts.length; i++) dCtx.lineTo(st.pts[i].x * dCanvas.width, st.pts[i].y * dCanvas.height);
      dCtx.stroke();
    };
    activePage().doodles.forEach(draw); if (stCurDoodle) draw(stCurDoodle);
  }

  dCanvas.addEventListener("pointerdown", (e) => {
    if (!stColorMode) { stSelectedId = null; $("sticker-transform-bar").hidden = true; renderPlacedStickers(); return; }
    dCanvas.setPointerCapture(e.pointerId);
    const r = dCanvas.getBoundingClientRect();
    stCurDoodle = { c: stColorIdx, w: stWidth, pts: [{ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }] };
    redrawDoodles();
  });
  dCanvas.addEventListener("pointermove", (e) => {
    if (!stCurDoodle) return;
    const r = dCanvas.getBoundingClientRect();
    stCurDoodle.pts.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); redrawDoodles();
  });
  const endDoodle = () => {
    if (stCurDoodle) {
      if (stCurDoodle.pts.length > 1) { activePage().doodles.push(stCurDoodle); activePage().updatedAt = Date.now(); saveState(); }
      stCurDoodle = null; redrawDoodles();
    }
  };
  dCanvas.addEventListener("pointerup", endDoodle); dCanvas.addEventListener("pointercancel", endDoodle);

  document.querySelectorAll("[data-st-act]").forEach((btn) => {
    btn.onclick = () => {
      const page = activePage();
      const idx = page.stickers.findIndex((s) => s.id === stSelectedId);
      if (idx < 0) return;
      const st = page.stickers[idx];
      const act = btn.dataset.stAct;
      if (act === "rotL") st.rot = (st.rot || 0) - 15;
      else if (act === "rotR") st.rot = (st.rot || 0) + 15;
      else if (act === "bigger") st.scale = Math.min(3.5, (st.scale || 1) + 0.2);
      else if (act === "smaller") st.scale = Math.max(0.4, (st.scale || 1) - 0.2);
      else if (act === "layer") {
        const maxZ = Math.max(...page.stickers.map((x) => x.z || 0));
        const minZ = Math.min(...page.stickers.map((x) => x.z || 0));
        st.z = (st.z || 0) >= maxZ ? minZ - 1 : maxZ + 1;
      } else if (act === "delete") { page.stickers.splice(idx, 1); stSelectedId = null; }
      saveState(); renderStickerBookUI();
    };
  });

  $("btn-open-stickerbook").onclick = openStickerBook;
  $("btn-sticker-back").onclick = () => { showView("view-hub"); renderHub(); };
  $("btn-mode-stickers").onclick = () => { stColorMode = false; renderStickerBookUI(); };
  $("btn-mode-draw").onclick = () => { stColorMode = true; stSelectedId = null; renderStickerBookUI(); };
  $("btn-sticker-undo").onclick = () => {
    const p = activePage();
    if (p.doodles.length) { p.doodles.pop(); showStickerToast("Undone ↩️"); }
    else if (p.stickers.length) { p.stickers.pop(); showStickerToast("Sticker Undone ↩️"); }
    saveState(); renderStickerBookUI();
  };
  $("btn-sticker-clear").onclick = () => {
    const p = activePage(); p.stickers = []; p.doodles = []; stSelectedId = null;
    saveState(); renderStickerBookUI(); showStickerToast("Canvas Cleared 🧹");
  };

  // Scrapbook Modal
  function renderScrapbook() {
    const grid = $("scrapbook-grid"); grid.innerHTML = "";
    state.scrapbook.forEach((p) => {
      const isCur = p.id === state.activePageId;
      const card = document.createElement("div");
      card.className = "glass-panel scrapbook-card";
      const minis = p.stickers.map((s) => `<span class="mini-sticker" style="left:${s.xRatio * 100}%;top:${s.yRatio * 100}%;font-size:${Math.max(12, Math.min(30, 20 * (s.scale || 1)))}px;">${s.emoji}</span>`).join("");
      card.innerHTML = `
        <div class="mini-preview ${isCur ? "is-current" : ""}">
          ${minis || '<div style="display:grid;place-items:center;height:100%;opacity:0.5;font-size:0.85rem;">Empty Page</div>'}
          ${isCur ? '<span class="active-badge">Active</span>' : ""}
        </div>
        <div>
          <div style="font-weight:800;">${p.title}</div>
          <div style="font-size:0.76rem;opacity:0.7;">${p.stickers.length} stickers</div>
        </div>
        <div class="scrapbook-card-actions">
          <button type="button" data-act="open">${isCur ? "Editing" : "Open"}</button>
          <button type="button" data-act="rename">✏️</button>
          <button type="button" data-act="dup">📄</button>
          <button type="button" data-act="del">🗑️</button>
        </div>`;
      const openIt = () => { state.activePageId = p.id; saveState(); $("modal-scrapbook").hidden = true; renderStickerBookUI(); showStickerToast(`Opened "${p.title}" 🎨`); };
      card.querySelector(".mini-preview").onclick = openIt;
      card.querySelector('[data-act="open"]').onclick = openIt;
      card.querySelector('[data-act="rename"]').onclick = () => {
        const next = prompt("Rename scrapbook page:", p.title);
        if (next && next.trim()) { p.title = next.trim(); saveState(); renderScrapbook(); }
      };
      card.querySelector('[data-act="dup"]').onclick = () => {
        state.scrapbook.unshift({ ...structuredClone(p), id: "page-" + Date.now(), title: p.title + " Copy", updatedAt: Date.now() });
        saveState(); renderScrapbook();
      };
      card.querySelector('[data-act="del"]').onclick = () => {
        state.scrapbook = state.scrapbook.filter((x) => x.id !== p.id);
        if (!state.scrapbook.length) state.scrapbook.push({ id: "page-" + Date.now(), title: "Blank Canvas ✨", updatedAt: Date.now(), stickers: [], doodles: [] });
        state.activePageId = state.scrapbook[0].id;
        saveState(); renderScrapbook();
      };
      grid.appendChild(card);
    });
  }
  $("btn-open-scrapbook").onclick = () => { $("modal-scrapbook").hidden = false; renderScrapbook(); };
  $("btn-scrapbook-close").onclick = () => { $("modal-scrapbook").hidden = true; };
  $("btn-scrapbook-save").onclick = () => { saveState(); showStickerToast("Page Saved to Scrapbook! 📒✨"); renderScrapbook(); };
  $("btn-scrapbook-new").onclick = () => {
    const np = { id: "page-" + Date.now(), title: "Blank Canvas ✨", updatedAt: Date.now(), stickers: [], doodles: [] };
    state.scrapbook.unshift(np); state.activePageId = np.id; saveState();
    $("modal-scrapbook").hidden = true; renderStickerBookUI(); showStickerToast("New Blank Page ✨");
  };

  // MARK: - 5. PARENT GATE & DASHBOARD
  let gateAnswer = 0, gateInput = "", gateHoldTimer = null;
  function openParentGate() {
    showView("view-parent-gate");
    renderGateChallenge();
  }
  function triggerGateShake() {
    const box = $("gate-shake-box");
    box.classList.remove("is-shaking"); void box.offsetWidth; box.classList.add("is-shaking");
  }
  function renderGateChallenge() {
    const body = $("gate-challenge-body"); body.innerHTML = "";
    const style = state.settings.gateStyle;
    if (style === "arithmetic") {
      const a = 12 + Math.floor(Math.random() * 14), b = 3 + Math.floor(Math.random() * 7);
      gateAnswer = a - b; gateInput = "";
      body.innerHTML = `<div class="gate-prompt">${a} − ${b} = ?</div><div class="glass-panel gate-display" id="gate-math-disp">&nbsp;</div><div class="keypad-grid" id="gate-keypad"></div>`;
      const kp = $("gate-keypad");
      ["1","2","3","4","5","6","7","8","9","⌫","0","✓"].forEach((k) => {
        const btn = document.createElement("button"); btn.type = "button"; btn.className = "keypad-btn"; btn.textContent = k;
        btn.onclick = () => {
          if (k === "⌫") gateInput = gateInput.slice(0, -1);
          else if (k === "✓") { if (parseInt(gateInput, 10) === gateAnswer) openParentDashboard(); else { triggerGateShake(); renderGateChallenge(); } return; }
          else if (gateInput.length < 3) {
            gateInput += k;
            if (gateInput.length >= String(gateAnswer).length) {
              if (parseInt(gateInput, 10) === gateAnswer) { openParentDashboard(); return; }
              else { triggerGateShake(); renderGateChallenge(); return; }
            }
          }
          $("gate-math-disp").textContent = gateInput || "\u00A0";
        };
        kp.appendChild(btn);
      });
    } else if (style === "holdToUnlock") {
      body.innerHTML = `<div style="font-weight:700;">Press and hold the circle for 3 seconds</div><button type="button" class="hold-ring-btn" id="btn-hold-ring"><span>🔒</span><span id="hold-lbl">Hold</span></button>`;
      const btn = $("btn-hold-ring");
      const startHold = () => {
        let sec = 3; $("hold-lbl").textContent = "3s";
        gateHoldTimer = setInterval(() => {
          sec--;
          if (sec <= 0) { clearInterval(gateHoldTimer); openParentDashboard(); }
          else $("hold-lbl").textContent = `${sec}s`;
        }, 1000);
      };
      const stopHold = () => { clearInterval(gateHoldTimer); $("hold-lbl").textContent = "Hold"; };
      btn.addEventListener("pointerdown", startHold);
      btn.addEventListener("pointerup", stopHold); btn.addEventListener("pointerleave", stopHold);
    } else {
      gateInput = "";
      body.innerHTML = `<div style="font-size:1.25rem;font-weight:800;">Spell: GROWN</div><div class="passcode-slots" id="pc-slots"></div><div class="passcode-grid" id="pc-grid"></div>`;
      const drawSlots = () => {
        $("pc-slots").innerHTML = [0,1,2,3,4].map((i) => `<div class="glass-panel passcode-slot">${gateInput[i] || "&nbsp;"}</div>`).join("");
      };
      drawSlots();
      ["G","R","O","W","N","A","D","U","L","T"].forEach((ch) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "keypad-btn"; b.style.height = "48px"; b.textContent = ch;
        b.onclick = () => {
          gateInput += ch; drawSlots();
          if (gateInput.length === 5) {
            if (gateInput === "GROWN") openParentDashboard();
            else { triggerGateShake(); gateInput = ""; drawSlots(); }
          }
        };
        $("pc-grid").appendChild(b);
      });
    }
  }
  $("btn-parent-lock").onclick = openParentGate;
  $("btn-gate-cancel").onclick = () => { showView("view-hub"); renderHub(); };
  $("btn-gate-switch").onclick = () => {
    const order = ["arithmetic", "holdToUnlock", "wordPasscode"];
    state.settings.gateStyle = order[(order.indexOf(state.settings.gateStyle) + 1) % order.length];
    saveState(); renderGateChallenge();
  };

  function openParentDashboard() {
    showView("view-parent-dashboard");
    switchParentTab("words");
  }

  function switchParentTab(tab) {
    document.querySelectorAll(".parent-tab-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.parentTab === tab));
    $("parent-tab-words").hidden = tab !== "words";
    $("parent-tab-insights").hidden = tab !== "insights";
    $("parent-tab-settings").hidden = tab !== "settings";
    $("parent-tab-title").textContent = tab === "words" ? "Word Lists" : tab === "insights" ? "Progress" : "Settings";
    if (tab === "words") renderParentLists();
    if (tab === "insights") renderInsights();
    if (tab === "settings") renderSettings();
  }

  function promptCreateList() {
    const title = prompt("New Word List Title (e.g. Week 1 Words):");
    if (!title || !title.trim()) return;
    const icon = prompt("Optional emoji icon for this list:", "⭐") || "⭐";
    const nl = { id: "custom-" + Date.now(), title: title.trim(), tags: ["Custom"], icon: icon.trim() || "⭐", isPreloaded: false, words: [] };
    state.lists.unshift(nl); saveState(); renderHub(); renderParentLists();
    openListDetail(nl.id);
  }

  function renderParentLists() {
    const box = $("parent-lists-container"); box.innerHTML = "";
    state.lists.forEach((l) => {
      const row = document.createElement("div");
      row.className = "parent-card parent-list-row";
      row.innerHTML = `<div><div style="font-weight:800;">${l.icon || "⭐"} ${l.title}</div><div class="parent-row-meta">${l.words.length} words</div></div><span style="opacity:0.5;font-size:1.2rem;">›</span>`;
      row.onclick = () => openListDetail(l.id);
      box.appendChild(row);
    });
  }

  let editingListId = null;
  let pendingNewWordBlob = null;
  let pendingNewWordUrl = null;

  function resetNewWordRecorderUI() {
    if (pendingNewWordUrl) { URL.revokeObjectURL(pendingNewWordUrl); pendingNewWordUrl = null; }
    pendingNewWordBlob = null;
    $("btn-new-word-rec").classList.remove("is-recording");
    $("btn-new-word-rec").textContent = "🎙️ Record Parent Voice";
    $("btn-new-word-play").hidden = true;
    $("btn-new-word-clear").hidden = true;
    $("new-word-rec-status").textContent = "Optional custom voice";
  }

  $("btn-new-word-rec").onclick = async () => {
    const btn = $("btn-new-word-rec");
    if (activeRecorder && activeRecorderTag === "new-word") {
      stopAnyRecording();
      btn.classList.remove("is-recording");
      btn.textContent = "🎙️ Re-record";
      return;
    }
    const ok = await startVoiceRecording(
      "new-word",
      (blob) => {
        if (pendingNewWordUrl) URL.revokeObjectURL(pendingNewWordUrl);
        pendingNewWordBlob = blob;
        pendingNewWordUrl = URL.createObjectURL(blob);
        btn.classList.remove("is-recording");
        btn.textContent = "🎙️ Re-record";
        $("btn-new-word-play").hidden = false;
        $("btn-new-word-clear").hidden = false;
        $("new-word-rec-status").textContent = "Voice recorded ✓";
      },
      (msg) => { $("new-word-rec-status").textContent = msg; }
    );
    if (ok) {
      btn.classList.add("is-recording");
      btn.textContent = "⏹️ Stop";
      $("new-word-rec-status").textContent = "Recording...";
    }
  };
  $("btn-new-word-play").onclick = () => {
    if (!pendingNewWordUrl) return;
    new Audio(pendingNewWordUrl).play().catch(() => {});
  };
  $("btn-new-word-clear").onclick = resetNewWordRecorderUI;

  function openListDetail(listId) {
    editingListId = listId;
    const list = state.lists.find((l) => l.id === listId);
    if (!list) return;
    $("modal-list-detail").hidden = false;
    $("list-detail-title").textContent = list.title;
    $("list-detail-count").textContent = `${list.words.length} WORDS`;
    $("new-word-error").hidden = true;
    const box = $("list-detail-words"); box.innerHTML = "";
    list.words.forEach((w, idx) => {
      const hasV = hasRecordedVoice(w.text);
      const isRecThis = activeRecorder && activeRecorderTag === `row-${w.text}`;
      const row = document.createElement("div");
      row.className = "parent-card parent-list-row";
      row.innerHTML = `
        <div>
          <strong>${w.icon || "🔤"} ${w.text}</strong>
          ${hasV ? '<span class="voice-pill-tag">🎙️ Voice</span>' : ""}
        </div>
        <div class="word-row-actions">
          ${hasV ? '<button type="button" class="glass-pill-btn btn-xs" data-act="play" title="Play recorded voice">▶️</button>' : ""}
          <button type="button" class="glass-pill-btn btn-xs ${isRecThis ? "is-recording" : ""}" data-act="rec" title="Record parent voice">${isRecThis ? "⏹️" : "🎙️"}</button>
          ${hasV ? '<button type="button" class="glass-pill-btn btn-xs" data-act="clear-v" title="Remove recorded voice">✕</button>' : ""}
          <button type="button" class="glass-pill-btn btn-xs" data-act="del" title="Delete word">🗑️</button>
        </div>`;
      const playBtn = row.querySelector('[data-act="play"]');
      if (playBtn) playBtn.onclick = (e) => { e.stopPropagation(); playRecordedVoice(w.text); };
      const clearVBtn = row.querySelector('[data-act="clear-v"]');
      if (clearVBtn) clearVBtn.onclick = async (e) => {
        e.stopPropagation();
        await deleteVoiceBlob(w.text);
        openListDetail(listId);
      };
      row.querySelector('[data-act="rec"]').onclick = async (e) => {
        e.stopPropagation();
        const tag = `row-${w.text}`;
        if (activeRecorder && activeRecorderTag === tag) {
          stopAnyRecording();
          return;
        }
        const ok = await startVoiceRecording(
          tag,
          async (blob) => {
            await saveVoiceBlob(w.text, blob);
            openListDetail(listId);
          },
          (msg) => alert(msg)
        );
        if (ok) openListDetail(listId);
      };
      row.querySelector('[data-act="del"]').onclick = (e) => {
        e.stopPropagation();
        list.words.splice(idx, 1); saveState(); openListDetail(listId); renderHub();
      };
      box.appendChild(row);
    });
  }

  $("add-word-form").onsubmit = async (e) => {
    e.preventDefault();
    const list = state.lists.find((l) => l.id === editingListId);
    if (!list) return;
    const clean = $("new-word-input").value.trim().replace(/[^a-zA-Z0-9 ]/g, "");
    const icon = $("new-word-icon").value.trim() || "✨";
    if (!clean) { $("new-word-error").textContent = "Letters A–Z or digits 0–9 only."; $("new-word-error").hidden = false; return; }
    if (list.words.some((w) => w.text.toLowerCase() === clean.toLowerCase())) {
      $("new-word-error").textContent = "This word is already in the list."; $("new-word-error").hidden = false; return;
    }
    list.words.unshift({ text: clean, icon });
    if (pendingNewWordBlob) {
      await saveVoiceBlob(clean, pendingNewWordBlob);
      resetNewWordRecorderUI();
    }
    $("new-word-input").value = ""; $("new-word-icon").value = "";
    saveState(); openListDetail(editingListId); renderHub();
  };
  $("btn-list-detail-done").onclick = () => { stopAnyRecording(); resetNewWordRecorderUI(); $("modal-list-detail").hidden = true; renderParentLists(); renderHub(); };
  $("btn-delete-list").onclick = () => {
    state.lists = state.lists.filter((l) => l.id !== editingListId);
    if (selectedCategoryId === editingListId) selectedCategoryId = null;
    saveState(); $("modal-list-detail").hidden = true; renderParentLists(); renderHub();
  };

  function renderInsights() {
    const total = state.lists.reduce((s, l) => s + l.words.length, 0);
    $("stat-mastered").textContent = `${state.masteredWords.length}/${total}`;
    const avg = state.sessions.length ? Math.round((state.sessions.reduce((s, x) => s + x.accuracy, 0) / state.sessions.length) * 100) : 0;
    $("stat-accuracy").textContent = `${avg}%`;

    const c = $("insights-chart"), ctx = c.getContext("2d");
    c.width = c.parentElement.clientWidth - 32; c.height = 150;
    ctx.clearRect(0, 0, c.width, c.height);
    const recent = [...state.sessions].reverse().slice(-20);
    if (recent.length) {
      const slot = c.width / recent.length;
      const bw = Math.max(6, Math.min(24, slot * 0.65));
      recent.forEach((s, i) => {
        const h = Math.max(6, s.accuracy * (c.height - 16));
        ctx.fillStyle = s.completed ? "#34c759" : "#ff9500";
        ctx.fillRect(i * slot + (slot - bw) / 2, c.height - h, bw, h);
      });
    } else {
      ctx.fillStyle = "#9e9bb0"; ctx.font = "600 14px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("No practice sessions yet — trace a word to see progress!", c.width / 2, c.height / 2);
    }

    const hist = $("insights-history-list"); hist.innerHTML = "";
    state.sessions.slice(0, 20).forEach((s) => {
      const row = document.createElement("div"); row.className = "parent-card parent-list-row";
      row.innerHTML = `<div>${s.completed ? "✅" : "⭕"} <strong>${s.wordText}</strong></div><div style="text-align:right;"><div>${Math.round(s.accuracy * 100)}%</div><div class="parent-row-meta">${new Date(s.date).toLocaleDateString()}</div></div>`;
      hist.appendChild(row);
    });
  }

  function renderSettings() {
    const s = state.settings;
    $("parent-settings-form").innerHTML = `
      <div class="parent-section-title">TRACING &amp; BRUSHES</div>
      <div class="parent-card">
        <div class="setting-row"><div><strong>Trace-to-Reveal Mystery Mode</strong><div class="setting-sub">Foggy illustration clears as child traces.</div></div><input type="checkbox" id="set-mystery" ${s.mysteryMode ? "checked" : ""}></div>
        <div class="setting-row"><div><strong>Show numbered start dots</strong><div class="setting-sub">Shows numbered start dots on letter strokes.</div></div><input type="checkbox" id="set-dots" ${s.showStartDots ? "checked" : ""}></div>
        <div class="setting-row"><div><strong>Require child to say word to celebrate</strong><div class="setting-sub">Uses browser speech recognition after tracing.</div></div><input type="checkbox" id="set-spoken" ${s.requireSpokenWord ? "checked" : ""}></div>
        <div class="setting-row"><div><strong>Prefer recorded Parent Voice</strong><div class="setting-sub">Plays your custom recorded voice when available.</div></div><input type="checkbox" id="set-parentvoice" ${s.preferParentVoice !== false ? "checked" : ""}></div>
        <div class="setting-row"><div><strong>Auto-play word when tracing starts</strong></div><input type="checkbox" id="set-autoplay" ${s.autoPlaySpeech ? "checked" : ""}></div>
        <div class="setting-row"><div><strong>OpenDyslexic-style wide font</strong></div><input type="checkbox" id="set-dyslexia" ${s.useDyslexiaFont ? "checked" : ""}></div>
      </div>
      <div class="parent-section-title">ABOUT &amp; SUPPORT</div>
      <div class="parent-card">
        <div class="setting-row"><a href="support.html" style="font-weight:700;color:var(--accent);">Support &amp; FAQ ›</a></div>
        <div class="setting-row"><a href="privacy.html" style="font-weight:700;color:var(--accent);">Privacy Policy ›</a></div>
      </div>`;
    $("set-mystery").onchange = (e) => { s.mysteryMode = e.target.checked; saveState(); };
    $("set-dots").onchange = (e) => { s.showStartDots = e.target.checked; saveState(); };
    $("set-spoken").onchange = (e) => { s.requireSpokenWord = e.target.checked; saveState(); };
    $("set-parentvoice").onchange = (e) => { s.preferParentVoice = e.target.checked; saveState(); };
    $("set-autoplay").onchange = (e) => { s.autoPlaySpeech = e.target.checked; saveState(); };
    $("set-dyslexia").onchange = (e) => { s.useDyslexiaFont = e.target.checked; saveState(); applyTheme(); };
  }

  document.querySelectorAll(".parent-tab-btn").forEach((b) => { b.onclick = () => switchParentTab(b.dataset.parentTab); });
  $("btn-parent-done").onclick = () => { showView("view-hub"); renderHub(); };
  $("btn-parent-new-list").onclick = promptCreateList;

  window.addEventListener("resize", () => {
    if ($("view-tracing").classList.contains("is-active")) resizeTracingCanvas();
  });

  // Boot
  hydrateVoiceCache();
  applyTheme();
  renderHub();
})();
