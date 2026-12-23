/**
 * NanoNotch — Single source of truth for copy, links, presets, and all 28 real notch tabs.
 * Edit text, URLs, and pricing here without touching layout or animation code.
 */
window.AURA_DATA = {
  site: {
    name: "NanoNotch",
    version: "1.0.0",
    tagline: "Your screen's top edge, alive.",
    platformNote: "Windows 10 / 11 only",
    shortcutHint: "Ctrl + Alt + Space",
    links: {
      download: "https://github.com/prembevinakatti/notch-website/releases/latest",
      github: "https://github.com/prembevinakatti/notch-website",
      docs: "https://prembevinakatti.github.io/notch-website",
      privacy: "https://github.com/prembevinakatti/notch-website#readme",
      contact: "https://github.com/prembevinakatti/notch-website/issues",
    },
  },

  // Exact registry from NanoNotch src/notch/tabs.ts (+ Settings)
  tabs: [
    { id: "overview", label: "Overview", w: 620, h: 350 },
    { id: "controls", label: "Control Center", w: 600, h: 356 },
    { id: "pet", label: "Pet", w: 640, h: 420 },
    { id: "water", label: "Water", w: 560, h: 300 },
    { id: "calendar", label: "Calendar", w: 590, h: 326 },
    { id: "notifications", label: "Alerts", w: 580, h: 316 },
    { id: "media", label: "Now Playing", w: 580, h: 276 },
    { id: "timer", label: "Focus Timer", w: 560, h: 280 },
    { id: "todos", label: "Tasks", w: 560, h: 320 },
    { id: "notes", label: "Notes", w: 560, h: 280 },
    { id: "teleprompter", label: "Teleprompter", w: 640, h: 368 },
    { id: "copilot", label: "Copilot", w: 676, h: 446 },
    { id: "clipboard", label: "Clipboard", w: 610, h: 286 },
    { id: "shelf", label: "Shelf", w: 590, h: 266 },
    { id: "ask", label: "Ask AI", w: 600, h: 380 },
    { id: "convert", label: "Converter", w: 600, h: 310 },
    { id: "worldclock", label: "World Clock", w: 600, h: 296 },
    { id: "countdown", label: "Countdown", w: 560, h: 280 },
    { id: "translator", label: "Translator", w: 610, h: 306 },
    { id: "colorpicker", label: "Color & OCR", w: 610, h: 336 },
    { id: "github", label: "GitHub", w: 610, h: 310 },
    { id: "trading", label: "Trading 212", w: 590, h: 296 },
    { id: "usage", label: "AI Usage", w: 600, h: 292 },
    { id: "weather", label: "Weather", w: 570, h: 264 },
    { id: "network", label: "Network", w: 610, h: 332 },
    { id: "system", label: "System", w: 610, h: 296 },
    { id: "discord", label: "Discord", w: 560, h: 256 },
    { id: "vault", label: "Vault", w: 600, h: 344 },
    { id: "settings", label: "Settings", w: 640, h: 392 },
  ],

  aliveStates: [
    {
      id: "closed",
      idx: "01",
      title: "Quiet when idle",
      caption:
        "Sits flush at top-center with an optional idle clock, pixel companion, or eyes that track your cursor across every monitor.",
      spec: "188 x 30 PX · ALWAYS ON TOP",
    },
    {
      id: "hover",
      idx: "02",
      title: "Morphs on hover or click",
      caption:
        "Spring-physics expansion tuned to Fast, Normal, or Patient hover delay. All 28 tools resize the bezel fluidly.",
      spec: "FAST 90MS · NORMAL 220MS · PATIENT 480MS",
    },
    {
      id: "drag",
      idx: "03",
      title: "Multi-monitor drag",
      caption:
        "Slide the notch horizontally along the top edge or bind it to any connected display with per-monitor DPI scaling.",
      spec: "PER-DPI · HORIZONTAL OFFSET",
    },
    {
      id: "focus",
      idx: "04",
      title: "Focus Line Mode",
      caption:
        "Collapses into a whisper-thin top edge strip that lets every mouse click pass straight through. Three quick clicks unlock it.",
      spec: "CLICK-THROUGH · 3X CLICK EXIT",
    },
    {
      id: "fullscreen",
      idx: "05",
      title: "Auto-hides in fullscreen",
      caption:
        "Detects fullscreen apps, presentations, films, and games automatically — unless you pin Gaming FPS telemetry on top.",
      spec: "400MS POLL · ZERO OBSTRUCTION",
    },
  ],

  copilotSamples: {
    interview: {
      label: "Interview",
      meta: "STAR FORMAT · ~340MS TTFT",
      question: "Tell me about a time you reduced latency in a production service.",
      answer:
        "Profiled our ingestion pipeline first, caught TLS handshake churn and lock contention, and cut p99 latency from 480 ms to 95 ms.\n- Replaced per-request HTTP clients with a pooled keep-alive client.\n- Moved audio resampling into a bounded 15s RAM ring buffer with zero disk I/O.\n- Benchmarked every change under synthetic load before shipping.",
    },
    coding: {
      label: "Coding",
      meta: "APPROACH + BIG-O + CODE",
      question: "Return two indices in an array that add up to target in linear time.",
      answer:
        "Approach: Single-pass hash map storing each seen value's index.\nTime O(n) · Space O(n).\n\nconst seen = new Map();\nfor (let i = 0; i < nums.length; i++) {\n  const need = target - nums[i];\n  if (seen.has(need)) return [seen.get(need), i];\n  seen.set(nums[i], i);\n}\n\nEdge cases: duplicates (check before insert), negatives, no valid pair.",
    },
    meeting: {
      label: "Meeting",
      meta: "RECOMMENDED REPLY + NEXT STEPS",
      question: "Can we lock the Windows dock update ahead of Friday's demo?",
      answer:
        "Yes — core dock rendering and live window previews are ready; scope Friday's build to the 7 presets and move custom CSS import to next sprint.\n- Action: Freeze dock layout flags Wednesday 5 PM.\n- Risk: Check multi-monitor DPI scaling on the demo laptop.\n- Reply: \"We're on track for Friday if we lock scope to the verified presets.\"",
    },
    custom: {
      label: "Custom",
      meta: "CUSTOM SYSTEM PROMPT",
      question: "Compare local Ollama vs cloud APIs for daily meeting notes.",
      answer:
        "Local Ollama keeps every token on your device with zero network dependency and zero per-token cost. Cloud providers like Groq, OpenAI, and Claude deliver lower latency on lighter laptops.\n- Choose Ollama + whisper.cpp for strict offline privacy.\n- Choose Groq / OpenAI / Anthropic for instant battery-friendly throughput.",
    },
  },

  copilotProviders: [
    { name: "Groq", badge: "Ultra-fast" },
    { name: "OpenAI", badge: "GPT + Whisper" },
    { name: "Anthropic Claude", badge: "Reasoning" },
    { name: "OpenRouter", badge: "Multi-model" },
    { name: "Ollama + whisper.cpp", badge: "100% Offline", offline: true },
  ],

  teleprompterScript:
    "Welcome to today's walkthrough. Instead of glancing at notes on a second display, NanoNotch holds your talking points directly beneath your webcam. Dial reading pace between 15 and 220 words per minute, mirror horizontally for beam-splitter glass, or enable Voice Sync so lines advance softly while you speak and pause when you stop. Reminders stay completely silenced while rolling.",

  petDefaults: {
    cat: { name: "Mochi", coat: "#e5192f", belly: "#f1ede4", eyes: "#07090f", accent: "#1649c4" },
    dog: { name: "Pochi", coat: "#d97706", belly: "#f6f0e4", eyes: "#111827", accent: "#e5192f" },
    fox: { name: "Kitsune", coat: "#dc2626", belly: "#f1ede4", eyes: "#1649c4", accent: "#facc15" },
  },

  coatSwatches: ["#e5192f", "#1649c4", "#f1ede4", "#111827", "#f59e0b", "#64748b"],
  eyeSwatches: ["#07090f", "#1649c4", "#e5192f", "#10b981", "#facc15", "#f1ede4"],
  accessories: [
    { id: "none", label: "None" },
    { id: "crown", label: "Crown" },
    { id: "headphones", label: "Phones" },
    { id: "shades", label: "Shades" },
    { id: "bow", label: "Bow" },
    { id: "halo", label: "Halo" },
    { id: "scarf", label: "Scarf" },
    { id: "hat", label: "Hat" },
  ],

  rgbModes: [
    { id: "spider", label: "Crimson/Blue" },
    { id: "rainbow", label: "Rainbow" },
    { id: "wave", label: "Wave" },
    { id: "pulse", label: "Pulse" },
    { id: "static", label: "Static" },
    { id: "music", label: "Music-Reactive" },
  ],

  dockStyles: [
    { id: "pill", label: "macOS Glass", tag: "Glass" },
    { id: "oled", label: "Notch OLED", tag: "OLED" },
    { id: "fullbar", label: "Full Bar", tag: "Edge" },
    { id: "shelf3d", label: "3D Glass Shelf", tag: "3D" },
    { id: "floating", label: "Floating Clean", tag: "Clean" },
    { id: "hyprland", label: "Arch Flat", tag: "Tiling" },
    { id: "cyber", label: "Cyber Glow", tag: "Neon" },
  ],

  switcherModes: [
    { id: "cascade", label: "Cascade" },
    { id: "flip3d", label: "Flip 3D" },
    { id: "cards", label: "Cards" },
    { id: "coverflow", label: "Coverflow" },
    { id: "spotlight", label: "Spotlight" },
    { id: "dock", label: "Dock" },
    { id: "expo", label: "Expo" },
    { id: "flipstack", label: "Flip Stack" },
    { id: "ring", label: "Ring" },
    { id: "arch", label: "Arch" },
  ],

  widgets: [
    { id: "clock", label: "Clock", value: "09:41", sub: "Wed · Local Time", x: 16, y: 16, w: 160, h: 96 },
    { id: "weather", label: "Weather", value: "19°C", sub: "Clear · Light wind", x: 192, y: 16, w: 172, h: 96 },
    { id: "system", label: "System", value: "22%", sub: "CPU · 41% RAM", x: 380, y: 16, w: 164, h: 96 },
    { id: "network", label: "Network", value: "184 Mb/s", sub: "↓ 184 · ↑ 42 Mb/s", x: 560, y: 16, w: 176, h: 96 },
    { id: "media", label: "Media", value: "Web-Slinger", sub: "Playing · 2:14 / 3:42", x: 16, y: 128, w: 204, h: 96 },
    { id: "notes", label: "Notes", value: "Demo Checklist", sub: "Verify multi-monitor DPI", x: 236, y: 128, w: 192, h: 96 },
    { id: "countdown", label: "Countdown", value: "12d 04h", sub: "v1.1 release drop", x: 444, y: 128, w: 168, h: 96 },
    { id: "pet", label: "Pet", value: "Mochi", sub: "Resting · Lively", x: 628, y: 128, w: 148, h: 96 },
  ],

  galleryCards: [
    {
      num: "01",
      tag: "CLIPBOARD + PRIVACY",
      title: "Screen-Share Auto-Blur",
      body: "Keeps text, links, files, and images searchable in memory — and automatically blurs sensitive entries during Presentation Mode or calls.",
      metric: "AUTO-MASK",
    },
    {
      num: "02",
      tag: "FILE & MEDIA ENGINE",
      title: "Native Format Converter",
      body: "Transcode PNG → WebP, WAV → FLAC, MP4 → WebM, XLSX → CSV, plus unit and currency math locally without uploading a single byte.",
      metric: "LOCAL IO",
    },
    {
      num: "03",
      tag: "VISION UTILITIES",
      title: "Color Picker & Offline OCR",
      body: "Sample exact pixels in HEX/RGB or drag a bounding rectangle across any window to lift editable text completely offline.",
      metric: "CTRL+ALT+S",
    },
    {
      num: "04",
      tag: "FOCUS & RHYTHM",
      title: "Pomodoro, Tasks & Reminders",
      body: "Sprint timers, quick checklists, scratchpad notes, water and break nudges, calendar peek, world clock, and instant translator.",
      metric: "25 / 05",
    },
    {
      num: "05",
      tag: "MEDIA HUD",
      title: "SMTC + Synced Live Lyrics",
      body: "Native Windows playback controls wired directly into the notch with scrolling synced lyrics and a responsive 4-band audio equalizer.",
      metric: "4-BAND EQ",
    },
    {
      num: "06",
      tag: "CONNECTED FEEDS",
      title: "GitHub, Trading, AI & Discord",
      body: "Commit streak heatmaps, Trading 212 portfolio glance, AI token tracker (Claude, Codex, Gemini, Cursor), and Discord voice call HUD.",
      metric: "4 FEEDS",
    },
  ],

  featureIndex: [
    {
      cat: "01 / Dynamic Notch & Visuals",
      tier: "MIXED",
      items: [
        { name: "Hover/Click Morph (Fast · Normal · Patient)", tier: "FREE" },
        { name: "Horizontal Drag & Multi-Monitor DPI", tier: "FREE" },
        { name: "Focus Line Mode (3× click exit)", tier: "FREE" },
        { name: "Fullscreen Auto-Hide + Dark/Light/Auto Theme", tier: "FREE" },
        { name: "English + German UI Localization", tier: "FREE" },
        { name: "Cat / Dog / Fox Pets & Cursor-Tracking Eyes", tier: "FREE" },
        { name: "Extra Pet Species & Built-in Pixel Editor", tier: "PRO" },
        { name: "NanoNotch RGB Edge Lighting (5 Modes + Audio)", tier: "PRO" },
      ],
    },
    {
      cat: "02 / AI, Meetings & Camera",
      tier: "FREE",
      items: [
        { name: "Live Meeting & Interview Copilot (WASAPI)", tier: "FREE" },
        { name: "15 s RAM-Only Ring Buffer + Sub-Second Auto-VAD", tier: "FREE" },
        { name: "Groq, OpenAI, Claude, OpenRouter, Ollama Offline", tier: "FREE" },
        { name: "Ctrl+Alt+A Audio & Ctrl+Alt+S Screen OCR", tier: "FREE" },
        { name: "Under-Camera HUD (up to 624×440 px) + DND", tier: "FREE" },
        { name: "WDA_EXCLUDEFROMCAPTURE Window Flag", tier: "FREE" },
        { name: "Teleprompter (15–220 WPM, Voice Sync, Mirror)", tier: "FREE" },
        { name: "Ask AI Drawer (Summarize / Rewrite / Translate)", tier: "FREE" },
      ],
    },
    {
      cat: "03 / Dock, Switcher & Widgets",
      tier: "MIXED",
      items: [
        { name: "Floating Dock (Bottom / Left / Right)", tier: "FREE" },
        { name: "UWP/AppX Icons, Previews, Dots & Badges", tier: "FREE" },
        { name: "Alt+Tab / Alt+Q Switcher (All 10 Animations)", tier: "FREE" },
        { name: "8 Built-in Snap-Grid Desktop Widgets", tier: "FREE" },
        { name: "7 Dock Styles, Unlimited Apps & Taskbar Hide", tier: "PRO" },
        { name: "Custom KPI / Web / HTML Widgets", tier: "PRO" },
      ],
    },
    {
      cat: "04 / Productivity, Files & Media",
      tier: "FREE",
      items: [
        { name: "Drag-and-Drop Notch Shelf", tier: "FREE" },
        { name: "Clipboard History + Screen-Share Blur", tier: "FREE" },
        { name: "Native Converter (Img/Audio/Vid/Doc/Sheet)", tier: "FREE" },
        { name: "Unit & Currency Converters", tier: "FREE" },
        { name: "Color Picker + Offline Region OCR", tier: "FREE" },
        { name: "Focus Timer, Tasks, Notes, Calendar, Translator", tier: "FREE" },
        { name: "Now Playing HUD + Synced Lyrics + 4-Band EQ", tier: "FREE" },
        { name: "Water & Break Reminders + World Clock", tier: "FREE" },
      ],
    },
    {
      cat: "05 / System, Network & Security",
      tier: "MIXED",
      items: [
        { name: "Control Center & Per-App Audio Mixer", tier: "FREE" },
        { name: "Live CPU/RAM/GPU/Ping & Gaming Mode FPS", tier: "FREE" },
        { name: "Per-Process Network Bandwidth Monitor", tier: "FREE" },
        { name: "Windows Notification Center Feed", tier: "FREE" },
        { name: "GitHub, Trading 212, AI Token & Discord HUD", tier: "FREE" },
        { name: "Privacy Dots (Green Mic/Cam · Red Recording)", tier: "FREE" },
        { name: "Encrypted AES-GCM Password & 2FA Vault + QR", tier: "PRO" },
        { name: "PIN + Windows Hello Biometric Unlock", tier: "PRO" },
      ],
    },
  ],

  pricing: {
    free: {
      issue: "ISSUE #01",
      name: "FREE",
      price: "$0",
      period: "forever · MIT-friendly personal use",
      summary:
        "The full native Dynamic Notch, private AI Copilot, Teleprompter, Alt+Tab switcher, Shelf, Converter, and System Telemetry.",
      cta: "DOWNLOAD FREE",
      bullets: [
        "Dynamic Notch + Focus Line + Fullscreen Auto-Hide",
        "Cat, Dog & Fox companions + cursor-tracking eyes",
        "Live Copilot & Teleprompter (BYOK or offline Ollama)",
        "Alt+Tab / Alt+Q Switcher (all 10 animations)",
        "Floating Dock (up to 5 pinned apps)",
        "Clipboard, Shelf, Converter, Color/OCR & Lyrics",
        "Control Center, Mixer, Telemetry & Privacy Dots",
      ],
    },
    pro: {
      issue: "ISSUE #02",
      name: "PRO",
      price: "$TODO",
      period: "one-time · confirm price before launch",
      summary:
        "Unlocks deep visual customization, RGB Edge Lighting, all 7 dock styles, custom HTML widgets, and the encrypted Vault.",
      cta: "GET NANONOTCH PRO",
      bullets: [
        "Everything inside Free",
        "NanoNotch RGB Lighting (5 modes + music-reactive)",
        "Extra Pet Species & built-in Pixel Editor",
        "Unlimited Dock Apps, 7 Styles & Taskbar Auto-Hide",
        "Custom KPI / Web / HTML Desktop Widgets",
        "Encrypted AES-256-GCM Password & 2FA Vault",
        "Windows Hello biometric unlock + QR scanner",
      ],
    },
  },
};
