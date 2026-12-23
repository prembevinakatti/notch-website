/**
 * NanoNotch Live Interactive OS Simulator (all 28 real tools + Settings).
 * Zero frameworks, zero emojis — crisp inline SVG icons and live state synced
 * with the persistent top notch bar (privacy dots, clock, RGB glow).
 */
(function () {
  const DATA = window.AURA_DATA;
  if (!DATA) return;

  // Crisp 16px inline SVG icons keyed to src/notch/tabs.ts IDs
  const ICONS = {
    overview: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    controls: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    pet: '<circle cx="8" cy="9" r="2"/><circle cx="16" cy="9" r="2"/><circle cx="5" cy="13" r="1.6"/><circle cx="19" cy="13" r="1.6"/><path d="M8 16a4 4 0 0 1 8 0c0 2-1.5 3-4 3s-4-1-4-3z"/>',
    water: '<path d="M12 3s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    notifications: '<path d="M6 17h12l-1.5-2V10a4.5 4.5 0 0 0-9 0v5L6 17z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    media: '<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/>',
    todos: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    notes: '<path d="M4 20h4l11-11-4-4L4 16v4zM13 7l4 4"/>',
    teleprompter: '<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    copilot: '<circle cx="12" cy="12" r="2.5"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 7.8a6 6 0 0 0 0 8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 4.9a10 10 0 0 0 0 14.2"/>',
    clipboard: '<rect x="6" y="4" width="12" height="17" rx="1"/><path d="M9 4V2h6v2M9 10h6M9 14h4"/>',
    shelf: '<path d="M3 14h5l2 3h4l2-3h5"/><path d="M5 4h14l2 10v6H3v-6L5 4z"/>',
    ask: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    convert: '<path d="M4 8h13m0 0-3-3m3 3-3 3M20 16H7m0 0 3-3m-3 3 3 3"/>',
    worldclock: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    countdown: '<path d="M6 3h12M6 21h12M8 3v4l4 5 4-5V3M8 21v-4l4-5 4 5v4"/>',
    translator: '<path d="M4 6h10M9 4v2M6 6c0 4 3 7 6 9M12 6c-.5 3-3 7-6 9M14 20l4-9 4 9M15.5 17h5"/>',
    colorpicker: '<path d="m14 4 6 6-2 2-6-6 2-2zM4 20l5-1 8-8-4-4-8 8-1 5z"/>',
    github: '<circle cx="12" cy="12" r="9"/><path d="M9 19v-3c-3 1-3-1.5-4-2M15 19v-3.5a3 3 0 0 0-.8-2.3"/>',
    trading: '<path d="m3 17 6-6 4 4 8-8M16 7h5v5"/>',
    usage: '<path d="M12 19a7 7 0 1 1 7-7M12 12l5-5"/>',
    weather: '<circle cx="9" cy="9" r="3"/><path d="M8 18h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 11.5"/>',
    network: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
    system: '<rect x="6" y="6" width="12" height="12"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    discord: '<rect x="3" y="6" width="18" height="12" rx="4"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>',
    vault: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 9v-2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  };

  function iconSvg(id, size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${ICONS[id] || ICONS.overview}</svg>`;
  }

  // Unified reactive state
  const state = {
    activeTab: "overview",
    bezel: "open",
    pinned: true,
    focusClicks: 0,
    focusTimer: null,
    // Control center
    wifi: true,
    bt: true,
    dark: true,
    dnd: false,
    volume: 74,
    bright: 82,
    mixer: { browser: 72, discord: 84, spotify: 54 },
    // Pet
    pet: { species: "cat", coat: "#e5192f", belly: "#f1ede4", eyes: "#07090f", accessory: "none", hearts: 16, tilt: 0 },
    // RGB
    rgb: { mode: "spider", place: "border", speed: 1, bright: 0.95, glow: 18, width: 2 },
    // Water & Timer
    waterMl: 1250,
    waterGoal: 2500,
    timerSec: 25 * 60,
    timerRun: false,
    // Todos & Notes
    todos: [
      { id: 1, text: "Test multi-monitor DPI scaling", done: true },
      { id: 2, text: "Record 60s demo reel", done: false },
      { id: 3, text: "Confirm Pro pricing", done: false },
    ],
    note: "Press Ctrl+Alt+Space anywhere to toggle NanoNotch.\nDrag any file straight onto the closed bar to stash it.",
    // Media
    playing: true,
    trackIdx: 0,
    lyricIdx: 0,
    tracks: [
      { title: "Web-Slinger", artist: "Night City Archive", lyrics: ["Red line cutting through the rain", "Top edge glowing in the frame", "Every window falls in place", "Zero drag and zero waste"] },
      { title: "Crimson Frequency", artist: "Synth Lab 04", lyrics: ["Signal rises off the roof", "Native speed is living proof", "Click once, watch the bezel bloom", "Quiet engine in the room"] },
    ],
    // Copilot
    copilotMode: "interview",
    copilotText: "",
    copilotStreaming: null,
    copilotCamHud: true,
    // Teleprompter
    prompterWpm: 110,
    prompterPlay: true,
    prompterMirror: false,
    prompterIdx: 0,
    // Clipboard & Shelf
    clipBlur: true,
    clips: [
      { tag: "KEY", val: "sk-proj-94a7...f21c", secret: true },
      { tag: "URL", val: "https://github.com/prembevinakatti/notch", secret: false },
      { tag: "IMG", val: "spidey-notch-hero.png · 840 KB", secret: false },
    ],
    shelf: ["NanoNotch-PressKit.zip"],
    // Ask AI
    askOut: "Pick a quick action or type a prompt below to preview streaming responses.",
    // Converter
    convIdx: 0,
    convs: [
      { from: "PNG", to: "WebP", info: "4.2 MB → 610 KB (85% smaller)" },
      { from: "WAV", to: "FLAC", info: "42 MB → 18 MB (lossless)" },
      { from: "MP4", to: "WebM", info: "88 MB → 29 MB (VP9)" },
      { from: "XLSX", to: "CSV", info: "3 sheets → UTF-8 export" },
    ],
    // Translator
    transIn: "Your screen's top edge, alive.",
    transLang: "DE",
    // Color/OCR
    pickedHex: "#E5192F",
    ocrBox: { x: 14, y: 18, w: 62, h: 52 },
    // System & Privacy Dots
    cpu: 22,
    ram: 41,
    gpu: 18,
    ping: 14,
    fps: 144,
    gaming: true,
    privacy: { mic: true, cam: false, rec: false },
    // Vault
    totpSec: 30,
    totpCodes: ["482 910", "731 054", "195 628", "804 372"],
    totpIdx: 0,
    vaultUnlocked: false,
    // Notifications
    notifs: [
      { title: "NanoNotch Build", body: "Windows NSIS bundle compiled cleanly.", time: "2m" },
      { title: "GitHub", body: "New star on prembevinakatti/notch.", time: "9m" },
      { title: "Focus Guard", body: "Time for a 2-minute stretch break.", time: "21m" },
    ],
  };

  // Expose privacy setter so Security section & persistent notch stay in sync
  window.auraToast = showToast;
  window.auraState = state;
  window.auraApplyRgb = applyRgb;
  window.auraSyncPrivacy = syncPrivacyLeds;
  window.auraRenderTab = renderTab;

  const notchEl = document.getElementById("live-notch");
  const bodyEl = document.getElementById("notch-body");
  const railEl = document.getElementById("notch-rail");
  const titleEl = document.getElementById("notch-tab-title");
  const sizeEl = document.getElementById("notch-tab-size");
  const fsBanner = document.getElementById("fullscreen-banner");

  if (!notchEl || !bodyEl || !railEl) return;

  function showToast(title, body) {
    const t = document.getElementById("sim-toast");
    const tt = document.getElementById("sim-toast-title");
    const tb = document.getElementById("sim-toast-body");
    if (!t || !tt || !tb) return;
    tt.textContent = title;
    tb.textContent = body;
    t.classList.add("is-show");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => t.classList.remove("is-show"), 3200);
  }

  function syncPrivacyLeds() {
    const pairs = [
      ["mic", "n-led-mic", "top-led-mic", "is-green"],
      ["cam", "n-led-cam", "top-led-cam", "is-green"],
      ["rec", "n-led-rec", "top-led-rec", "is-red"],
    ];
    pairs.forEach(([key, nId, tId, cls]) => {
      const on = state.privacy[key];
      const nEl = document.getElementById(nId);
      const tEl = document.getElementById(tId);
      if (nEl) nEl.className = "led-dot" + (on ? " " + cls : "");
      if (tEl) tEl.classList.toggle("is-on", on);
    });
  }

  function applyRgb() {
    notchEl.dataset.rgbMode = state.rgb.mode;
    notchEl.dataset.rgbPlace = state.rgb.place;
    notchEl.style.setProperty("--rgb-speed", String(state.rgb.speed));
    notchEl.style.setProperty("--rgb-bright", String(state.rgb.bright));
    notchEl.style.setProperty("--rgb-glow", `${state.rgb.glow}px`);
    notchEl.style.setProperty("--rgb-width", `${state.rgb.width}px`);
  }

  function setBezel(mode) {
    state.bezel = mode;
    notchEl.dataset.bezel = mode;
    fsBanner?.classList.toggle("is-on", mode === "fullscreen");
    document.querySelectorAll("[data-bezel]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.bezel === mode);
    });
    if (mode === "open") {
      const tab = DATA.tabs.find((t) => t.id === state.activeTab) || DATA.tabs[0];
      notchEl.style.width = `min(${tab.w}px, 100%)`;
      notchEl.style.height = `${tab.h}px`;
    }
  }

  function selectTab(id) {
    const tab = DATA.tabs.find((t) => t.id === id) || DATA.tabs[0];
    state.activeTab = tab.id;
    titleEl.textContent = tab.label;
    sizeEl.textContent = `${tab.w}×${tab.h}`;
    setBezel("open");

    notchEl.style.width = `min(${tab.w}px, 100%)`;
    notchEl.style.height = `${tab.h}px`;

    railEl.querySelectorAll(".rail-btn").forEach((b) => {
      const active = b.dataset.tab === tab.id;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
      if (active) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    });

    if (tab.id === "copilot") {
      startCopilotStream(state.copilotMode);
    } else if (state.copilotStreaming) {
      clearInterval(state.copilotStreaming);
      state.copilotStreaming = null;
    }

    renderTab();
  }

  // Pixel Pet inline SVG generator (reuses shared 12x12 classic + Marvel library)
  function petSvg() {
    const p = state.pet;
    const def = window.AURA_PETS.get(p.species);
    return window.AURA_PETS.renderSvg({
      species: p.species,
      style: p.style || "smooth",
      coat: p.coat,
      belly: p.belly || def.belly,
      eyes: p.eyes,
      accent: p.accent || def.accent,
      accessory: p.accessory,
      size: 96,
      tilt: p.tilt,
    });
  }

  function startCopilotStream(mode) {
    state.copilotMode = mode;
    if (state.copilotStreaming) clearInterval(state.copilotStreaming);
    const full = DATA.copilotSamples[mode].answer;
    let i = 0;
    state.copilotText = "";
    state.copilotStreaming = setInterval(() => {
      i += 3;
      if (i >= full.length) {
        state.copilotText = full;
        clearInterval(state.copilotStreaming);
        state.copilotStreaming = null;
      } else {
        state.copilotText = full.slice(0, i);
      }
      const pre = document.getElementById("copilot-stream-pre");
      if (pre) pre.textContent = state.copilotText;
    }, 20);
  }

  function formatMMSS(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  function renderTab() {
    const id = state.activeTab;
    let html = "";

    if (id === "overview") {
      html = `
        <div class="n-grid n-grid--3">
          <div class="n-card n-card--accent"><div class="n-card__k">Focus Timer</div><div class="n-card__v mono-num">${formatMMSS(state.timerSec)}</div><div class="n-card__s">${state.timerRun ? "Running" : "Ready"}</div></div>
          <div class="n-card n-card--blue"><div class="n-card__k">CPU / RAM</div><div class="n-card__v mono-num">${state.cpu}% / ${state.ram}%</div><div class="n-card__s">Ping ${state.ping}ms</div></div>
          <div class="n-card"><div class="n-card__k">Shelf</div><div class="n-card__v mono-num">${state.shelf.length}</div><div class="n-card__s">Files stashed</div></div>
        </div>
        <div class="n-row" style="margin-top:10px">
          <div class="n-row" style="gap:6px">
            <button type="button" class="n-btn ${state.wifi ? "is-on" : ""}" data-act="toggle-wifi">Wi-Fi</button>
            <button type="button" class="n-btn ${state.bt ? "is-on" : ""}" data-act="toggle-bt">Bluetooth</button>
            <button type="button" class="n-btn ${state.dnd ? "n-btn--blue is-on" : ""}" data-act="toggle-dnd">Focus DND</button>
          </div>
          <button type="button" class="n-btn is-on" data-act="goto" data-val="copilot">Open Live Copilot →</button>
        </div>
        <div class="n-card" style="margin-top:10px;display:flex;align-items:center;justify-content:space-between">
          <div><div class="n-card__k">Companion · ${window.AURA_PETS.get(state.pet.species).name}</div><div class="n-card__s">Cursor-tracking eyes active · ${state.shelf[0] || "Drop a file on the notch"}</div></div>
          <button type="button" class="n-btn" data-act="goto" data-val="pet">Customize Pet</button>
        </div>`;
    } else if (id === "controls") {
      html = `
        <div class="n-grid n-grid--4">
          <button type="button" class="n-btn ${state.wifi ? "is-on" : ""}" data-act="toggle-wifi">Wi-Fi<br>${state.wifi ? "ON" : "OFF"}</button>
          <button type="button" class="n-btn ${state.bt ? "is-on" : ""}" data-act="toggle-bt">BT<br>${state.bt ? "ON" : "OFF"}</button>
          <button type="button" class="n-btn ${state.dark ? "n-btn--blue is-on" : ""}" data-act="toggle-dark">Theme<br>${state.dark ? "OLED" : "LIGHT"}</button>
          <button type="button" class="n-btn ${state.dnd ? "is-on" : ""}" data-act="toggle-dnd">DND<br>${state.dnd ? "ON" : "OFF"}</button>
        </div>
        <div class="n-grid n-grid--2" style="margin-top:10px">
          <div class="n-card"><div class="n-card__k">Master Volume · ${state.volume}%</div><input class="n-range" type="range" min="0" max="100" value="${state.volume}" data-bind="volume"></div>
          <div class="n-card"><div class="n-card__k">Brightness · ${state.bright}%</div><input class="n-range" type="range" min="10" max="100" value="${state.bright}" data-bind="bright"></div>
        </div>
        <div class="n-card" style="margin-top:10px">
          <div class="n-card__k" style="margin-bottom:6px">Per-App Audio Mixer</div>
          ${["browser", "discord", "spotify"].map((app) => `<div class="n-row" style="margin-top:4px;font:600 10px var(--font-mono)"><span style="text-transform:uppercase;width:70px">${app}</span><input class="n-range" style="flex:1" type="range" min="0" max="100" value="${state.mixer[app]}" data-mixer="${app}"><span style="width:32px;text-align:right">${state.mixer[app]}%</span></div>`).join("")}
        </div>`;
    } else if (id === "pet") {
      html = `
        <div class="n-pet-grid">
          <button type="button" class="n-card n-card--accent" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:pointer" data-act="pet-boop">
            ${petSvg()}
            <span class="mono-num" style="font:700 11px var(--font-mono);color:var(--paper)">♥ ${state.pet.hearts} · Click to pet</span>
          </button>
          <div style="display:grid;gap:9px">
            <div class="n-row" style="justify-content:flex-start;gap:4px">${window.AURA_PETS.roster.map((c) => `<button type="button" class="n-btn ${state.pet.species === c.id ? "is-on" : ""}" style="font-size:9px;padding:5px 7px" data-act="pet-species" data-val="${c.id}">${c.label}</button>`).join("")}</div>
            <div class="n-card"><div class="n-card__k" style="margin-bottom:6px">Coat</div><div class="n-row" style="justify-content:flex-start">${DATA.coatSwatches.map((h) => `<button type="button" class="n-swatch ${state.pet.coat === h ? "is-on" : ""}" style="background:${h}" data-act="pet-coat" data-val="${h}" aria-label="Coat ${h}"></button>`).join("")}</div></div>
            <div class="n-card"><div class="n-card__k" style="margin-bottom:6px">Eyes</div><div class="n-row" style="justify-content:flex-start">${DATA.eyeSwatches.map((h) => `<button type="button" class="n-swatch ${state.pet.eyes === h ? "is-on" : ""}" style="background:${h}" data-act="pet-eye" data-val="${h}" aria-label="Eyes ${h}"></button>`).join("")}</div></div>
            <div class="n-row" style="justify-content:flex-start">${DATA.accessories.map((a) => `<button type="button" class="n-btn ${state.pet.accessory === a.id ? "n-btn--blue is-on" : ""}" data-act="pet-acc" data-val="${a.id}">${a.label}</button>`).join("")}</div>
          </div>
        </div>`;
    } else if (id === "copilot") {
      const sample = DATA.copilotSamples[state.copilotMode];
      html = `
        <div class="n-row" style="margin-bottom:8px">
          <div class="n-row" style="gap:5px">${["interview", "coding", "meeting", "custom"].map((m) => `<button type="button" class="n-btn ${state.copilotMode === m ? "is-on" : ""}" data-act="copilot-mode" data-val="${m}">${DATA.copilotSamples[m].label}</button>`).join("")}</div>
          <span style="font:700 9.5px var(--font-mono);color:#86efac">● 15s RAM RING · NO DISK</span>
        </div>
        <div class="n-card n-card--blue">
          <div class="n-row"><span class="n-card__k">${sample.meta}</span><span class="n-card__k">WDA_EXCLUDEFROMCAPTURE</span></div>
          <div style="margin-top:5px;font-size:11px;color:var(--muted)">Caption: “${sample.question}”</div>
          <pre class="n-pre" id="copilot-stream-pre">${state.copilotText || sample.answer}</pre>
        </div>
        <div class="n-row" style="margin-top:8px">
          <div class="n-row" style="gap:5px">
            <button type="button" class="n-btn" data-act="copilot-mode" data-val="interview">Ctrl+Alt+A Audio</button>
            <button type="button" class="n-btn" data-act="copilot-mode" data-val="coding">Ctrl+Alt+S OCR</button>
          </div>
          <span style="font:600 9px var(--font-mono);color:var(--muted)">Groq · OpenAI · Claude · OpenRouter · Ollama (Offline)</span>
        </div>
        <p style="margin:6px 0 0;font:500 9.5px var(--font-mono);color:rgba(241,237,228,0.45)">Use responsibly and follow your interviewer's / employer's rules.</p>`;
    } else if (id === "teleprompter") {
      const words = DATA.teleprompterScript.split(/\s+/);
      const rendered = words
        .map((w, idx) =>
          idx === state.prompterIdx
            ? `<span style="background:var(--red);color:var(--paper);padding:1px 4px">${w}</span>`
            : `<span style="opacity:${idx < state.prompterIdx ? 0.55 : 0.92}">${w}</span>`,
        )
        .join(" ");
      html = `
        <div class="n-row" style="margin-bottom:8px">
          <div class="n-row" style="gap:6px">
            <button type="button" class="n-btn is-on" data-act="prompter-toggle">${state.prompterPlay ? "PAUSE" : "PLAY"}</button>
            <button type="button" class="n-btn ${state.prompterMirror ? "n-btn--blue is-on" : ""}" data-act="prompter-mirror">MIRROR</button>
            <button type="button" class="n-btn" data-act="prompter-reset">RESET</button>
          </div>
          <span style="font:700 10px var(--font-mono);color:#86efac">DND ACTIVE · ${state.prompterWpm} WPM</span>
        </div>
        <div class="n-card" style="padding:16px;text-align:center;line-height:1.7;font-size:14px;transform:${state.prompterMirror ? "scaleX(-1)" : "none"}">${rendered}</div>
        <div class="n-row" style="margin-top:8px;font:600 10px var(--font-mono)"><span>15 WPM</span><input class="n-range" style="flex:1" type="range" min="15" max="220" step="5" value="${state.prompterWpm}" data-bind="prompterWpm"><span>220 WPM</span></div>`;
    } else if (id === "media") {
      const tr = state.tracks[state.trackIdx];
      html = `
        <div class="n-card n-card--accent" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div><div class="n-card__k">SMTC · NOW PLAYING</div><div class="n-card__v">${tr.title}</div><div class="n-card__s">${tr.artist}</div></div>
          <div class="n-eq ${state.playing ? "" : "is-paused"}"><i></i><i></i><i></i><i></i></div>
        </div>
        <div style="text-align:center;margin:12px 0;font:600 13px var(--font-body)">
          ${tr.lyrics.map((ln, idx) => `<div style="opacity:${idx === state.lyricIdx ? 1 : 0.28};color:${idx === state.lyricIdx ? "var(--red-bright)" : "inherit"}">${ln}</div>`).join("")}
        </div>
        <div class="n-row" style="justify-content:center;gap:10px">
          <button type="button" class="n-btn" data-act="media-prev">PREV</button>
          <button type="button" class="n-btn is-on" data-act="media-toggle">${state.playing ? "PAUSE" : "PLAY"}</button>
          <button type="button" class="n-btn" data-act="media-next">NEXT</button>
        </div>`;
    } else if (id === "shelf") {
      html = `
        <div class="n-row" style="margin-bottom:8px"><span class="n-card__k">DRAG-AND-DROP NOTCH SHELF (${state.shelf.length})</span><button type="button" class="n-btn" data-act="shelf-add">+ Add Sample</button></div>
        <div class="n-grid n-grid--2">${state.shelf.map((f, i) => `<div class="n-card n-row"><span>${f}</span><button type="button" class="n-btn" data-act="shelf-rm" data-val="${i}">×</button></div>`).join("") || `<div class="n-card">Drag a file onto the notch to stash it here.</div>`}</div>`;
    } else if (id === "clipboard") {
      html = `
        <div class="n-row" style="margin-bottom:8px"><span class="n-card__k">CLIPBOARD HISTORY</span><button type="button" class="n-btn ${state.clipBlur ? "is-on" : ""}" data-act="clip-blur">${state.clipBlur ? "Screen-Share Blur: ON" : "Blur: OFF"}</button></div>
        <div style="display:grid;gap:6px">${state.clips.map((c) => `<div class="n-card n-row"><span class="n-card__k">${c.tag}</span><span class="mono-num ${c.secret && state.clipBlur ? "n-blurred" : ""}" style="font-size:11px">${c.val}</span></div>`).join("")}</div>`;
    } else if (id === "convert") {
      const c = state.convs[state.convIdx];
      html = `
        <div class="n-row" style="margin-bottom:10px">${state.convs.map((x, idx) => `<button type="button" class="n-btn ${state.convIdx === idx ? "is-on" : ""}" data-act="conv-idx" data-val="${idx}">${x.from}→${x.to}</button>`).join("")}</div>
        <div class="n-card n-card--blue" style="text-align:center;padding:18px">
          <div style="font:400 34px/1 var(--font-display)">${c.from} <span style="color:var(--red-bright)">→</span> ${c.to}</div>
          <div class="n-card__s" style="margin-top:8px;color:#86efac">${c.info}</div>
        </div>
        <p style="margin:8px 0 0;font:500 10px var(--font-mono);color:var(--muted)">Runs locally for images, audio, video, docs, spreadsheets, units & currency.</p>`;
    } else if (id === "colorpicker") {
      html = `
        <div class="n-row" style="margin-bottom:8px"><span class="n-card__k">COLOR &amp; OFFLINE OCR</span><div class="n-row" style="gap:6px">${["#E5192F", "#1649C4", "#F1EDE4", "#22C55E"].map((hx) => `<button type="button" class="n-swatch ${state.pickedHex === hx ? "is-on" : ""}" style="background:${hx}" data-act="pick-hex" data-val="${hx}"></button>`).join("")}<span class="mono-num" style="font:700 11px var(--font-mono)">${state.pickedHex}</span></div></div>
        <div class="ocr-pad" id="ocr-pad">
          <div style="font:600 10px var(--font-mono);color:rgba(241,237,228,0.6)">Drag inside this frame to simulate offline screen-region OCR.</div>
          <div class="ocr-sel" style="left:${state.ocrBox.x}%;top:${state.ocrBox.y}%;width:${state.ocrBox.w}%;height:${state.ocrBox.h}%"></div>
        </div>`;
    } else if (id === "timer") {
      html = `
        <div class="n-card" style="text-align:center;padding:24px">
          <div class="n-card__k">POMODORO FOCUS</div>
          <div class="mono-num" style="font:400 54px/1.1 var(--font-display);margin:10px 0">${formatMMSS(state.timerSec)}</div>
          <div class="n-row" style="justify-content:center;gap:8px">
            <button type="button" class="n-btn is-on" data-act="timer-toggle">${state.timerRun ? "PAUSE" : "START"}</button>
            <button type="button" class="n-btn" data-act="timer-reset">RESET 25:00</button>
          </div>
        </div>`;
    } else if (id === "todos") {
      html = `
        <form class="n-row" id="todo-form" style="margin-bottom:8px;flex-wrap:nowrap">
          <input class="n-input" id="todo-input" placeholder="Add task..." />
          <button type="submit" class="n-btn is-on">ADD</button>
        </form>
        <div style="display:grid;gap:6px">${state.todos.map((t) => `<button type="button" class="n-card n-row" style="text-align:left;cursor:pointer;opacity:${t.done ? 0.5 : 1}" data-act="todo-toggle" data-val="${t.id}"><span style="text-decoration:${t.done ? "line-through" : "none"}">${t.text}</span><span class="n-card__k">${t.done ? "DONE" : "OPEN"}</span></button>`).join("")}</div>`;
    } else if (id === "notes") {
      html = `<textarea class="n-input" id="note-area" rows="7" style="resize:none">${state.note}</textarea>`;
    } else if (id === "water") {
      const pct = Math.min(100, Math.round((state.waterMl / state.waterGoal) * 100));
      html = `
        <div class="n-card n-card--blue" style="text-align:center;padding:18px">
          <div class="n-card__k">HYDRATION TRACKER</div>
          <div class="mono-num" style="font:400 38px/1.1 var(--font-display);margin:6px 0">${state.waterMl} / ${state.waterGoal} ml</div>
          <div style="height:8px;background:rgba(255,255,255,0.12);margin:10px 0"><div style="height:100%;width:${pct}%;background:var(--red)"></div></div>
          <button type="button" class="n-btn is-on" data-act="water-add">+ 250 ml</button>
        </div>`;
    } else if (id === "system") {
      html = `
        <div class="n-grid n-grid--4">
          <div class="n-card"><div class="n-card__k">CPU</div><div class="n-card__v mono-num">${state.cpu}%</div></div>
          <div class="n-card"><div class="n-card__k">RAM</div><div class="n-card__v mono-num">${state.ram}%</div></div>
          <div class="n-card n-card--blue"><div class="n-card__k">GPU</div><div class="n-card__v mono-num">${state.gpu}%</div></div>
          <div class="n-card n-card--accent"><div class="n-card__k">FPS</div><div class="n-card__v mono-num">${state.gaming ? state.fps : "OFF"}</div></div>
        </div>
        <div class="n-row" style="margin-top:10px">
          <div class="n-row" style="gap:6px">
            <span class="n-card__k">PRIVACY DOTS:</span>
            <button type="button" class="n-btn ${state.privacy.mic ? "n-btn--blue is-on" : ""}" data-act="priv" data-val="mic">Mic</button>
            <button type="button" class="n-btn ${state.privacy.cam ? "n-btn--blue is-on" : ""}" data-act="priv" data-val="cam">Cam</button>
            <button type="button" class="n-btn ${state.privacy.rec ? "is-on" : ""}" data-act="priv" data-val="rec">Rec</button>
          </div>
          <button type="button" class="n-btn ${state.gaming ? "is-on" : ""}" data-act="gaming-toggle">Gaming Mode</button>
        </div>`;
    } else if (id === "network") {
      html = `
        <div class="n-card n-card--blue" style="margin-bottom:8px"><div class="n-row"><span class="n-card__k">LIVE PING</span><strong class="mono-num">${state.ping} ms</strong></div></div>
        <div style="display:grid;gap:8px">${[
          ["chrome.exe", 78, "112 Mb/s"],
          ["discord.exe", 34, "18 Mb/s"],
          ["cargo.exe", 18, "9.4 Mb/s"],
        ].map(([name, w, sp]) => `<div class="n-card"><div class="n-row" style="font:600 10.5px var(--font-mono)"><span>${name}</span><span>${sp}</span></div><div style="height:6px;background:rgba(255,255,255,0.08);margin-top:6px"><div style="height:100%;width:${w}%;background:linear-gradient(90deg,var(--blue-bright),var(--red-bright))"></div></div></div>`).join("")}</div>`;
    } else if (id === "vault") {
      html = `
        <div class="n-grid n-grid--2">
          <div class="n-card n-card--accent"><div class="n-card__k">TOTP · 2FA (${state.totpSec}s)</div><div class="n-card__v mono-num" style="font-size:26px">${state.totpCodes[state.totpIdx]}</div><div class="n-card__s">AES-256-GCM · PRO</div></div>
          <div class="n-card" style="display:flex;flex-direction:column;justify-content:space-between">
            <div><div class="n-card__k">PIN + WINDOWS HELLO</div><div class="n-card__v">${state.vaultUnlocked ? "UNLOCKED" : "LOCKED"}</div></div>
            <button type="button" class="n-btn is-on" data-act="vault-toggle">${state.vaultUnlocked ? "LOCK VAULT" : "UNLOCK WITH HELLO"}</button>
          </div>
        </div>
        <p style="margin:10px 0 0;font:500 10px var(--font-mono);color:var(--muted)">API keys stay inside Windows Credential Manager — never exposed to the WebView.</p>`;
    } else if (id === "settings") {
      html = `
        <div class="n-card" style="margin-bottom:8px">
          <div class="n-card__k" style="margin-bottom:6px">NANONOTCH RGB EDGE LIGHTING (PRO)</div>
          <div class="n-row" style="justify-content:flex-start;gap:5px">${DATA.rgbModes.map((m) => `<button type="button" class="n-btn ${state.rgb.mode === m.id ? "is-on" : ""}" data-act="rgb-mode" data-val="${m.id}">${m.label}</button>`).join("")}</div>
          <div class="n-row" style="justify-content:flex-start;gap:5px;margin-top:8px">${["corners", "border", "bottom"].map((pl) => `<button type="button" class="n-btn ${state.rgb.place === pl ? "n-btn--blue is-on" : ""}" data-act="rgb-place" data-val="${pl}">${pl.toUpperCase()}</button>`).join("")}</div>
        </div>
        <div class="n-grid n-grid--2">
          <div class="n-card"><div class="n-card__k">Speed · ${state.rgb.speed}x</div><input class="n-range" type="range" min="0.4" max="2.6" step="0.1" value="${state.rgb.speed}" data-rgb="speed"></div>
          <div class="n-card"><div class="n-card__k">Glow · ${state.rgb.glow}px</div><input class="n-range" type="range" min="0" max="42" step="1" value="${state.rgb.glow}" data-rgb="glow"></div>
          <div class="n-card"><div class="n-card__k">Border · ${state.rgb.width}px</div><input class="n-range" type="range" min="1" max="5" step="0.5" value="${state.rgb.width}" data-rgb="width"></div>
          <div class="n-card"><div class="n-card__k">Language</div><div class="n-card__s">English / German · Auto Windows Theme</div></div>
        </div>`;
    } else if (id === "ask") {
      html = `
        <div class="n-row" style="margin-bottom:8px;justify-content:flex-start">
          ${["Summarize", "Rewrite", "Translate"].map((act) => `<button type="button" class="n-btn is-on" data-act="ask-quick" data-val="${act}">${act}</button>`).join("")}
        </div>
        <div class="n-pre" style="max-height:160px">${state.askOut}</div>
        <form class="n-row" id="ask-form" style="margin-top:8px;flex-wrap:nowrap">
          <input class="n-input" id="ask-input" placeholder="Ask anything..." />
          <button type="submit" class="n-btn n-btn--blue is-on">SEND</button>
        </form>`;
    } else if (id === "translator") {
      const out = state.transLang === "DE" ? "Der obere Rand deines Bildschirms, lebendig." : "Le bord supérieur de votre écran, vivant.";
      html = `
        <div class="n-row" style="margin-bottom:8px"><span class="n-card__k">QUICK TRANSLATOR</span><div class="n-row" style="gap:5px"><button type="button" class="n-btn ${state.transLang === "DE" ? "is-on" : ""}" data-act="trans-lang" data-val="DE">EN→DE</button><button type="button" class="n-btn ${state.transLang === "FR" ? "is-on" : ""}" data-act="trans-lang" data-val="FR">EN→FR</button></div></div>
        <div class="n-grid n-grid--2"><div class="n-card">${state.transIn}</div><div class="n-card n-card--blue">${out}</div></div>`;
    } else if (id === "github") {
      const cells = Array.from({ length: 28 }, (_, i) => ((i * 19 + 5) % 5)).map((lvl) => `<span style="aspect-ratio:1;background:${lvl ? `rgba(229,25,47,${0.2 + lvl * 0.2})` : "rgba(255,255,255,0.06)"}"></span>`).join("");
      html = `<div class="n-card"><div class="n-row"><span class="n-card__k">GITHUB STREAK</span><strong class="mono-num">14 DAYS</strong></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px">${cells}</div></div>`;
    } else if (id === "trading") {
      html = `<div class="n-card n-card--blue"><div class="n-card__k">TRADING 212</div><div class="n-card__v mono-num">+2.84% TODAY</div><div style="display:flex;align-items:flex-end;gap:6px;height:68px;margin-top:12px">${[30, 42, 38, 56, 61, 58, 76, 88].map((h) => `<span style="flex:1;height:${h}%;background:var(--red-bright)"></span>`).join("")}</div></div>`;
    } else if (id === "usage") {
      html = `<div class="n-grid n-grid--2">${[
        ["Claude", "184k tokens"],
        ["Codex", "92k tokens"],
        ["Gemini", "140k tokens"],
        ["Cursor", "210k tokens"],
      ].map(([k, v]) => `<div class="n-card"><div class="n-card__k">${k}</div><div class="n-card__v mono-num">${v}</div></div>`).join("")}</div>`;
    } else if (id === "discord") {
      html = `<div class="n-card n-card--blue"><div class="n-card__k">DISCORD VOICE HUD</div><div class="n-card__v">Design Review Room</div><div class="n-card__s" style="color:#86efac">3 connected · Speaking active</div></div>`;
    } else if (id === "notifications") {
      html = `<div style="display:grid;gap:6px">${state.notifs.map((n) => `<div class="n-card n-row"><div><strong style="font-size:12px">${n.title}</strong><div class="n-card__s">${n.body}</div></div><span class="n-card__k">${n.time}</span></div>`).join("")}</div>`;
    } else if (id === "calendar") {
      html = `<div class="n-card"><div class="n-card__k">DECEMBER SCHEDULE</div><div style="display:grid;gap:7px;margin-top:8px"><div class="n-row"><span>10:30 · Design Sync</span><span class="n-card__k">TODAY</span></div><div class="n-row"><span>14:00 · v1.0 QA Review</span><span class="n-card__k">TODAY</span></div><div class="n-row"><span>16:30 · Release Notes</span><span class="n-card__k">TOMORROW</span></div></div></div>`;
    } else if (id === "worldclock") {
      html = `<div class="n-grid n-grid--3">${[["LOCAL", "09:41"], ["LONDON", "04:11"], ["TOKYO", "13:11"]].map(([c, t]) => `<div class="n-card"><div class="n-card__k">${c}</div><div class="n-card__v mono-num">${t}</div></div>`).join("")}</div>`;
    } else if (id === "countdown") {
      html = `<div class="n-card n-card--accent" style="text-align:center;padding:24px"><div class="n-card__k">NEXT LAUNCH DROP</div><div class="mono-num" style="font:400 44px/1 var(--font-display);margin-top:8px">12D 04H 19M</div></div>`;
    } else if (id === "weather") {
      html = `<div class="n-card n-card--blue" style="display:flex;justify-content:space-between;align-items:center"><div><div class="n-card__k">CLEAR · BREEZE</div><div class="n-card__v" style="font-size:34px">19°C</div></div><div class="n-card__s">H 22° · L 14°<br>Humidity 48%</div></div>`;
    }

    bodyEl.innerHTML = html;
    attachTabEvents();
  }

  function attachTabEvents() {
    // Button actions
    bodyEl.querySelectorAll("[data-act]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = el.dataset.act;
        const val = el.dataset.val;
        if (act === "goto") return selectTab(val);
        if (act === "toggle-wifi") state.wifi = !state.wifi;
        else if (act === "toggle-bt") state.bt = !state.bt;
        else if (act === "toggle-dark") state.dark = !state.dark;
        else if (act === "toggle-dnd") state.dnd = !state.dnd;
        else if (act === "pet-boop") {
          state.pet.hearts += 1;
          state.pet.tilt = state.pet.tilt >= 0 ? -12 : 12;
          setTimeout(() => { state.pet.tilt = 0; if (state.activeTab === "pet") renderTab(); }, 260);
        } else if (act === "pet-species") {
          const def = window.AURA_PETS.get(val);
          state.pet.species = val;
          state.pet.coat = def.coat;
          state.pet.belly = def.belly;
          state.pet.eyes = def.eyes;
          state.pet.accent = def.accent;
        } else if (act === "pet-coat") state.pet.coat = val;
        else if (act === "pet-eye") state.pet.eyes = val;
        else if (act === "pet-acc") state.pet.accessory = val;
        else if (act === "copilot-mode") { startCopilotStream(val); }
        else if (act === "prompter-toggle") state.prompterPlay = !state.prompterPlay;
        else if (act === "prompter-mirror") state.prompterMirror = !state.prompterMirror;
        else if (act === "prompter-reset") state.prompterIdx = 0;
        else if (act === "media-toggle") state.playing = !state.playing;
        else if (act === "media-prev") { state.trackIdx = (state.trackIdx + state.tracks.length - 1) % state.tracks.length; state.lyricIdx = 0; }
        else if (act === "media-next") { state.trackIdx = (state.trackIdx + 1) % state.tracks.length; state.lyricIdx = 0; }
        else if (act === "shelf-add") { state.shelf.unshift(`clip-${state.shelf.length + 1}.zip`); showToast("Stashed on Shelf", state.shelf[0]); }
        else if (act === "shelf-rm") state.shelf.splice(Number(val), 1);
        else if (act === "clip-blur") state.clipBlur = !state.clipBlur;
        else if (act === "conv-idx") state.convIdx = Number(val);
        else if (act === "pick-hex") state.pickedHex = val;
        else if (act === "timer-toggle") state.timerRun = !state.timerRun;
        else if (act === "timer-reset") { state.timerRun = false; state.timerSec = 25 * 60; }
        else if (act === "todo-toggle") {
          const item = state.todos.find((x) => x.id === Number(val));
          if (item) item.done = !item.done;
        } else if (act === "water-add") state.waterMl = Math.min(state.waterGoal, state.waterMl + 250);
        else if (act === "priv") { state.privacy[val] = !state.privacy[val]; syncPrivacyLeds(); }
        else if (act === "gaming-toggle") state.gaming = !state.gaming;
        else if (act === "vault-toggle") state.vaultUnlocked = !state.vaultUnlocked;
        else if (act === "rgb-mode") { state.rgb.mode = val; applyRgb(); }
        else if (act === "rgb-place") { state.rgb.place = val; applyRgb(); }
        else if (act === "ask-quick") state.askOut = `[${val}] NanoNotch runs natively in Rust with 28 built-in tools, private RAM-only meeting audio, a 7-style dock, and an AES-GCM vault.`;
        else if (act === "trans-lang") state.transLang = val;
        renderTab();
      });
    });

    // Range bindings
    bodyEl.querySelectorAll("[data-bind]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.bind] = Number(inp.value);
        if (inp.dataset.bind === "volume" || inp.dataset.bind === "bright") {
          const lbl = inp.parentElement.querySelector(".n-card__k");
          if (lbl) lbl.textContent = `${inp.dataset.bind === "volume" ? "Master Volume" : "Brightness"} · ${inp.value}%`;
        }
      });
    });
    bodyEl.querySelectorAll("[data-mixer]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.mixer[inp.dataset.mixer] = Number(inp.value);
        const span = inp.parentElement.querySelector("span:last-child");
        if (span) span.textContent = `${inp.value}%`;
      });
    });
    bodyEl.querySelectorAll("[data-rgb]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.rgb[inp.dataset.rgb] = Number(inp.value);
        applyRgb();
        const lbl = inp.parentElement.querySelector(".n-card__k");
        if (lbl) lbl.textContent = `${inp.dataset.rgb.toUpperCase()} · ${inp.value}`;
      });
    });

    const noteArea = document.getElementById("note-area");
    if (noteArea) noteArea.addEventListener("input", () => { state.note = noteArea.value; });

    const todoForm = document.getElementById("todo-form");
    if (todoForm) {
      todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("todo-input");
        if (inp && inp.value.trim()) {
          state.todos.unshift({ id: Date.now(), text: inp.value.trim(), done: false });
          renderTab();
        }
      });
    }

    const askForm = document.getElementById("ask-form");
    if (askForm) {
      askForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("ask-input");
        if (inp && inp.value.trim()) {
          state.askOut = `Q: ${inp.value.trim()}\n\nStreaming reply via configured provider (Groq / OpenAI / Claude / OpenRouter / Ollama offline). API keys never leave Windows Credential Manager.`;
          renderTab();
        }
      });
    }

    // Interactive OCR bounding-box drag
    const ocrPad = document.getElementById("ocr-pad");
    if (ocrPad) {
      let dragging = false;
      let ox = 0;
      let oy = 0;
      ocrPad.addEventListener("pointerdown", (e) => {
        const r = ocrPad.getBoundingClientRect();
        ox = ((e.clientX - r.left) / r.width) * 100;
        oy = ((e.clientY - r.top) / r.height) * 100;
        dragging = true;
        ocrPad.setPointerCapture(e.pointerId);
      });
      ocrPad.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const r = ocrPad.getBoundingClientRect();
        const cx = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
        const cy = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
        state.ocrBox = {
          x: Math.min(ox, cx),
          y: Math.min(oy, cy),
          w: Math.max(6, Math.abs(cx - ox)),
          h: Math.max(6, Math.abs(cy - oy)),
        };
        const sel = ocrPad.querySelector(".ocr-sel");
        if (sel) {
          sel.style.left = `${state.ocrBox.x}%`;
          sel.style.top = `${state.ocrBox.y}%`;
          sel.style.width = `${state.ocrBox.w}%`;
          sel.style.height = `${state.ocrBox.h}%`;
        }
      });
      ocrPad.addEventListener("pointerup", () => {
        if (!dragging) return;
        dragging = false;
        showToast("Offline OCR Ready", "Region text lifted locally.");
      });
    }
  }

  // Build bottom 28-tab + Settings rail
  railEl.innerHTML = DATA.tabs
    .map(
      (t) =>
        `<button type="button" class="rail-btn ${t.id === state.activeTab ? "is-active" : ""}" data-tab="${t.id}" title="${t.label}" aria-label="${t.label}" role="tab" aria-selected="${t.id === state.activeTab}">${iconSvg(t.id, 15)}</button>`,
    )
    .join("");
  railEl.querySelectorAll(".rail-btn").forEach((b) => {
    b.addEventListener("click", () => selectTab(b.dataset.tab));
  });

  document.getElementById("rail-prev")?.addEventListener("click", () => railEl.scrollBy({ left: -220, behavior: "smooth" }));
  document.getElementById("rail-next")?.addEventListener("click", () => railEl.scrollBy({ left: 220, behavior: "smooth" }));
  document.getElementById("notch-close-btn")?.addEventListener("click", () => setBezel("closed"));
  document.getElementById("live-notch-idle")?.addEventListener("click", () => setBezel("open"));
  document.getElementById("btn-exit-fs")?.addEventListener("click", () => setBezel("open"));
  document.getElementById("notch-pin-btn")?.addEventListener("click", (e) => {
    state.pinned = !state.pinned;
    e.currentTarget.classList.toggle("is-on", state.pinned);
  });
  document.getElementById("btn-fire-notif")?.addEventListener("click", () => {
    showToast("Notification Center", "New message mirrored from Windows.");
  });

  // Focus Line 3x quick click unlock
  document.getElementById("focus-line-bar")?.addEventListener("click", () => {
    state.focusClicks += 1;
    clearTimeout(state.focusTimer);
    if (state.focusClicks >= 3) {
      state.focusClicks = 0;
      setBezel("open");
      showToast("Focus Line Unlocked", "Returned to full interactive bezel.");
    } else {
      const hint = document.getElementById("focus-hint");
      if (hint) hint.textContent = `CLICK ${3 - state.focusClicks} MORE TO UNLOCK`;
      state.focusTimer = setTimeout(() => {
        state.focusClicks = 0;
        if (hint) hint.textContent = "FOCUS LINE · CLICK 3× TO UNLOCK";
      }, 900);
    }
  });

  // External bezel & quick-jump controls
  document.querySelectorAll("[data-bezel]").forEach((btn) => {
    btn.addEventListener("click", () => setBezel(btn.dataset.bezel));
  });
  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectTab(btn.dataset.jumpTab);
      document.getElementById("notch-lab")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Drag-and-drop file onto Notch Shelf
  const dragChip = document.getElementById("drag-file-chip");
  if (dragChip) {
    dragChip.addEventListener("dragstart", (e) => {
      e.dataTransfer?.setData("text/plain", "release-notes.zip");
    });
    dragChip.addEventListener("click", () => {
      state.shelf.unshift(`drop-${state.shelf.length + 1}.zip`);
      selectTab("shelf");
      showToast("Stashed on Shelf", state.shelf[0]);
    });
  }
  notchEl.addEventListener("dragover", (e) => {
    e.preventDefault();
    notchEl.classList.add("is-drop-hover");
  });
  notchEl.addEventListener("dragleave", () => notchEl.classList.remove("is-drop-hover"));
  notchEl.addEventListener("drop", (e) => {
    e.preventDefault();
    notchEl.classList.remove("is-drop-hover");
    const name = e.dataTransfer?.getData("text/plain") || "release-notes.zip";
    state.shelf.unshift(name);
    selectTab("shelf");
    showToast("Dropped onto Shelf", `${name} ready for drag-out.`);
  });

  // Periodic live clock, telemetry, lyrics, timer, teleprompter, TOTP
  setInterval(() => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const sc = document.getElementById("site-clock");
    const ic = document.getElementById("idle-clock");
    if (sc) sc.textContent = hhmm;
    if (ic) ic.textContent = hhmm;

    if (state.timerRun && state.timerSec > 0) {
      state.timerSec -= 1;
      if (state.activeTab === "timer" || state.activeTab === "overview") renderTab();
    }

    state.totpSec -= 1;
    if (state.totpSec <= 0) {
      state.totpSec = 30;
      state.totpIdx = (state.totpIdx + 1) % state.totpCodes.length;
    }
    const bpCode = document.getElementById("bp-totp-code");
    const bpRing = document.getElementById("bp-totp-ring");
    if (bpCode) bpCode.textContent = state.totpCodes[state.totpIdx];
    if (bpRing) bpRing.setAttribute("stroke-dashoffset", String(126 * (1 - state.totpSec / 30)));
    if (state.activeTab === "vault") renderTab();
  }, 1000);

  setInterval(() => {
    state.cpu = 18 + Math.floor(Math.random() * 20);
    state.ram = 39 + Math.floor(Math.random() * 10);
    state.gpu = state.gaming ? 54 + Math.floor(Math.random() * 24) : 14 + Math.floor(Math.random() * 10);
    state.ping = 12 + Math.floor(Math.random() * 12);
    state.fps = 136 + Math.floor(Math.random() * 16);
    const fpsEl = document.getElementById("stage-fps");
    if (fpsEl) fpsEl.textContent = `${state.gaming ? state.fps + " FPS" : "DESKTOP"} · ${state.ping}MS`;
    if (state.playing) {
      state.lyricIdx = (state.lyricIdx + 1) % state.tracks[state.trackIdx].lyrics.length;
      if (state.activeTab === "media") renderTab();
    }
    if (state.activeTab === "system") renderTab();
  }, 2200);

  setInterval(() => {
    if (state.activeTab === "teleprompter" && state.prompterPlay) {
      const words = DATA.teleprompterScript.split(/\s+/);
      state.prompterIdx = (state.prompterIdx + 1) % words.length;
      renderTab();
    }
  }, 560);

  // Initial mount
  syncPrivacyLeds();
  applyRgb();
  selectTab("overview");
})();
