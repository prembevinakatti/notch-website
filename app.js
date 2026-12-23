/**
 * NanoNotch — Minimal Obsidian Interactions & Smooth GSAP ScrollTrigger Choreography.
 * Calm, refined pacing inspired by native desktop utilities (zero loud poster gimmicks).
 */
(function () {
  const DATA = window.AURA_DATA;
  const PETS = window.AURA_PETS;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

  // Hydrate external links from single source of truth
  document.querySelectorAll("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    if (DATA?.site?.links?.[key]) a.href = DATA.site.links[key];
  });

  // Subtle hero notch eye tracking
  const eyeL = document.getElementById("nav-eye-l");
  const eyeR = document.getElementById("nav-eye-r");
  if (finePointer && !reduced) {
    window.addEventListener(
      "pointermove",
      (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        if (eyeL) eyeL.style.transform = `translate(${nx * 1.4}px, ${ny * 1.1}px)`;
        if (eyeR) eyeR.style.transform = `translate(${nx * 1.4}px, ${ny * 1.1}px)`;
      },
      { passive: true },
    );
  }

  /* ----------------------------------------------------------------------
     03 / COMPANIONS (Classic Pets + Marvel 12x12 Pixel Presets)
     ---------------------------------------------------------------------- */
  const arena = {
    species: "spiderman",
    style: "smooth",
    coat: PETS?.get("spiderman").coat || "#e30022",
    belly: PETS?.get("spiderman").belly || "#114c92",
    eyes: PETS?.get("spiderman").eyes || "#f8fafc",
    accent: PETS?.get("spiderman").accent || "#090d16",
    accessory: "none",
    hearts: 16,
    tilt: 0,
    gx: 0,
    gy: 0,
    blink: false,
  };

  function renderArena() {
    if (!PETS) return;
    const def = PETS.get(arena.species);
    const sp = document.getElementById("pet-stage-sprite");
    const mini = document.getElementById("pet-mini-preview");
    const name = document.getElementById("pet-stage-name");
    const note = document.getElementById("pet-stage-note");
    const hearts = document.getElementById("pet-stage-hearts");
    if (sp) sp.innerHTML = PETS.renderSvg({ ...arena, size: 196 });
    if (mini) mini.innerHTML = PETS.renderSvg({ ...arena, size: 22, tilt: 0 });
    if (name) name.textContent = def.label;
    if (note) note.textContent = def.note;
    if (hearts) hearts.textContent = `♥ ${arena.hearts}`;

    document.querySelectorAll(".roster-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.hero === arena.species));
    document.querySelectorAll("#arena-style-seg button").forEach((b) => b.classList.toggle("is-active", b.dataset.style === arena.style));
    document.querySelectorAll("#arena-coat-swatches button").forEach((b) => b.classList.toggle("is-on", b.dataset.hex === arena.coat));
    document.querySelectorAll("#arena-eye-swatches button").forEach((b) => b.classList.toggle("is-on", b.dataset.hex === arena.eyes));
    document.querySelectorAll("#arena-accessories button").forEach((b) => b.classList.toggle("is-active", b.dataset.acc === arena.accessory));

    if (window.auraState) {
      Object.assign(window.auraState.pet, {
        species: arena.species,
        style: arena.style,
        coat: arena.coat,
        belly: arena.belly,
        eyes: arena.eyes,
        accent: arena.accent,
        accessory: arena.accessory,
      });
      if (window.auraState.activeTab === "pet" && window.auraRenderTab) window.auraRenderTab();
    }
  }

  function renderRosterButtons() {
    if (!PETS || !marvelEl || !classicEl) return;
    const btn = (c) => `<button type="button" class="roster-btn ${c.id === arena.species ? "is-active" : ""}" data-hero="${c.id}">${PETS.renderSvg({ species: c.id, style: arena.style, size: 42 })}<span>${c.label}</span></button>`;
    marvelEl.innerHTML = PETS.roster.filter((c) => c.group === "marvel").map(btn).join("");
    classicEl.innerHTML = PETS.roster.filter((c) => c.group === "classic").map(btn).join("");
    document.querySelectorAll(".roster-btn").forEach((b) => b.addEventListener("click", () => pickHero(b.dataset.hero)));
  }

  function pickHero(id) {
    const def = PETS.get(id);
    Object.assign(arena, { species: id, coat: def.coat, belly: def.belly, eyes: def.eyes, accent: def.accent, tilt: 8 });
    renderArena();
    setTimeout(() => { arena.tilt = 0; renderArena(); }, 220);
  }

  const marvelEl = document.getElementById("marvel-roster");
  const classicEl = document.getElementById("classic-roster");
  if (PETS && marvelEl && classicEl) {
    renderRosterButtons();
    document.querySelectorAll("#arena-style-seg button").forEach((b) =>
      b.addEventListener("click", () => {
        arena.style = b.dataset.style === "pixel" ? "pixel" : "smooth";
        renderRosterButtons();
        renderArena();
      }),
    );

    const cSw = document.getElementById("arena-coat-swatches");
    const eSw = document.getElementById("arena-eye-swatches");
    const aRow = document.getElementById("arena-accessories");
    if (cSw) cSw.innerHTML = DATA.coatSwatches.map((h) => `<button type="button" class="arena-swatch" data-hex="${h}" style="background:${h}" aria-label="Color ${h}"></button>`).join("");
    if (eSw) eSw.innerHTML = DATA.eyeSwatches.map((h) => `<button type="button" class="arena-swatch" data-hex="${h}" style="background:${h}" aria-label="Eye color ${h}"></button>`).join("");
    if (aRow) aRow.innerHTML = DATA.accessories.map((a) => `<button type="button" class="chip" data-acc="${a.id}">${a.label}</button>`).join("");

    cSw?.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { arena.coat = b.dataset.hex; renderArena(); }));
    eSw?.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { arena.eyes = b.dataset.hex; renderArena(); }));
    aRow?.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { arena.accessory = b.dataset.acc; renderArena(); }));

    const petStage = document.getElementById("pet-stage");
    const burst = document.getElementById("pet-burst-layer");
    if (petStage) {
      petStage.addEventListener("pointermove", (e) => {
        if (reduced) return;
        const r = petStage.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        arena.gx = Math.max(-0.5, Math.min(0.5, nx * 0.45));
        arena.gy = Math.max(-0.35, Math.min(0.35, ny * 0.35));
        arena.tilt = Math.max(-6, Math.min(6, nx * 5));
        renderArena();
      });
      petStage.addEventListener("pointerleave", () => { arena.gx = 0; arena.gy = 0; arena.tilt = 0; renderArena(); });
      petStage.addEventListener("click", (e) => {
        arena.hearts += 1;
        arena.tilt = arena.tilt >= 0 ? -10 : 10;
        renderArena();
        setTimeout(() => { arena.tilt = 0; renderArena(); }, 240);
        if (burst && !reduced && window.gsap) {
          const r = petStage.getBoundingClientRect();
          const h = document.createElement("span");
          h.className = "pet-heart-pop";
          h.textContent = "♥";
          h.style.left = `${e.clientX - r.left}px`;
          h.style.top = `${e.clientY - r.top}px`;
          burst.appendChild(h);
          gsap.to(h, { y: -56, opacity: 0, scale: 1.35, duration: 0.75, ease: "power2.out", onComplete: () => h.remove() });
        }
      });
    }
    if (!reduced) {
      setInterval(() => {
        arena.blink = true; renderArena();
        setTimeout(() => { arena.blink = false; renderArena(); }, 130);
      }, 3900);
    }
    renderArena();
  }

  /* ----------------------------------------------------------------------
     04 / MORPH LIST
     ---------------------------------------------------------------------- */
  const morphList = document.getElementById("morph-list");
  const morphScreen = document.getElementById("morph-screen");
  const morphSpec = document.getElementById("morph-spec");
  const morphBar = document.getElementById("morph-progress-bar");
  const morphLabel = document.getElementById("morph-notch-label");

  function setMorphState(idx) {
    const st = DATA.aliveStates[idx] || DATA.aliveStates[0];
    morphScreen?.setAttribute("data-state", st.id);
    if (morphSpec) morphSpec.textContent = st.spec;
    if (morphLabel) morphLabel.textContent = st.id === "hover" ? "Overview · 28 tools" : "NanoNotch";
    if (morphBar) morphBar.style.width = `${((idx + 1) / DATA.aliveStates.length) * 100}%`;
    morphList?.querySelectorAll(".morph-item").forEach((b, i) => b.classList.toggle("is-active", i === idx));
  }
  if (morphList) {
    morphList.innerHTML = DATA.aliveStates
      .map((s, i) => `<button type="button" class="morph-item ${i === 0 ? "is-active" : ""}" data-morph-idx="${i}"><div class="morph-item__top"><span class="morph-item__idx">${s.idx}</span><span>${s.title}</span></div><p>${s.caption}</p></button>`)
      .join("");
    morphList.querySelectorAll(".morph-item").forEach((btn) => btn.addEventListener("click", () => setMorphState(Number(btn.dataset.morphIdx))));
  }

  /* ----------------------------------------------------------------------
     05 / RGB STUDIO
     ---------------------------------------------------------------------- */
  const rgbNotch = document.getElementById("rgb-notch");
  const rgbModeRow = document.getElementById("rgb-mode-row");
  const rgbPlaceRow = document.getElementById("rgb-place-row");
  const rgbLabel = document.getElementById("rgb-mode-label");
  const rgbEqBars = [...document.querySelectorAll("#rgb-eq i")];
  const rgbState = { mode: "spider", place: "bottom", speed: 1, glow: 20, width: 2, bright: 0.92 };

  function syncRgbStudio() {
    if (!rgbNotch) return;
    rgbNotch.dataset.rgbMode = rgbState.mode;
    rgbNotch.dataset.rgbPlace = rgbState.place;
    rgbNotch.style.setProperty("--rgb-s-speed", String(rgbState.speed));
    rgbNotch.style.setProperty("--rgb-s-glow", `${rgbState.glow}px`);
    rgbNotch.style.setProperty("--rgb-s-width", `${rgbState.width}px`);
    rgbNotch.style.opacity = String(rgbState.bright);
    const modeObj = DATA.rgbModes.find((m) => m.id === rgbState.mode);
    if (rgbLabel) rgbLabel.textContent = `${modeObj?.label || rgbState.mode} · ${rgbState.place[0].toUpperCase()}${rgbState.place.slice(1)}`;
    rgbModeRow?.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b.dataset.rm === rgbState.mode));
    rgbPlaceRow?.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b.dataset.rp === rgbState.place));
    if (window.auraState && window.auraApplyRgb) {
      Object.assign(window.auraState.rgb, rgbState);
      window.auraApplyRgb();
    }
  }
  if (rgbModeRow && rgbPlaceRow) {
    rgbModeRow.innerHTML = DATA.rgbModes.map((m) => `<button type="button" class="chip" data-rm="${m.id}">${m.label}</button>`).join("");
    rgbPlaceRow.innerHTML = ["corners", "border", "bottom"].map((p) => `<button type="button" class="chip" data-rp="${p}">${p[0].toUpperCase()}${p.slice(1)}</button>`).join("");
    rgbModeRow.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { rgbState.mode = b.dataset.rm; syncRgbStudio(); }));
    rgbPlaceRow.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { rgbState.place = b.dataset.rp; syncRgbStudio(); }));
    [["speed", "rgb-s-speed", "rgb-val-speed", "×"], ["glow", "rgb-s-glow", "rgb-val-glow", "px"], ["width", "rgb-s-width", "rgb-val-width", "px"], ["bright", "rgb-s-bright", "rgb-val-bright", "%"]].forEach(([k, id, lbl, unit]) => {
      document.getElementById(id)?.addEventListener("input", (e) => {
        rgbState[k] = Number(e.target.value);
        const lEl = document.getElementById(lbl);
        if (lEl) lEl.textContent = k === "bright" ? `${Math.round(rgbState[k] * 100)}%` : `${rgbState[k]}${unit}`;
        syncRgbStudio();
      });
    });
    syncRgbStudio();
    if (!reduced) {
      const t0 = performance.now();
      const beatLoop = (now) => {
        const s = ((now - t0) / 1000) * Math.max(0.5, rgbState.speed);
        rgbEqBars.forEach((bar, i) => {
          const amp = rgbState.mode === "music" ? 1 : 0.38;
          bar.style.height = `${Math.round(18 + Math.pow(Math.max(0, Math.sin(s * 4.2 - i * 0.48)), 2) * 82 * amp)}%`;
        });
        requestAnimationFrame(beatLoop);
      };
      requestAnimationFrame(beatLoop);
    }
  }

  /* ----------------------------------------------------------------------
     06 / COPILOT & TELEPROMPTER
     ---------------------------------------------------------------------- */
  const copWave = document.getElementById("cop-wave");
  if (copWave) {
    copWave.innerHTML = Array.from({ length: 20 }, () => `<i style="height:28%"></i>`).join("");
    const bars = [...copWave.querySelectorAll("i")];
    const ramArc = document.getElementById("ram-ring-arc");
    if (!reduced) {
      const t0 = performance.now();
      const anim = (now) => {
        const s = (now - t0) / 1000;
        bars.forEach((b, i) => { b.style.height = `${Math.round(16 + Math.abs(Math.sin(s * 3.8 + i * 0.55) * Math.cos(s * 1.9 - i * 0.3)) * 84)}%`; });
        if (ramArc) ramArc.setAttribute("transform", `rotate(${(s * 24) % 360} 80 80)`);
        requestAnimationFrame(anim);
      };
      requestAnimationFrame(anim);
    }
  }

  const copModeRow = document.getElementById("cop-mode-row");
  const copMeta = document.getElementById("cop-hud-meta");
  const copQ = document.getElementById("cop-hud-question");
  const copPre = document.getElementById("cop-hud-text");
  let copTimer = null;

  function playCopilotMode(mode) {
    const sample = DATA.copilotSamples[mode] || DATA.copilotSamples.interview;
    if (copMeta) copMeta.textContent = sample.meta;
    if (copQ) copQ.textContent = `“${sample.question}”`;
    copModeRow?.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b.dataset.cm === mode));
    clearInterval(copTimer);
    if (!copPre) return;
    if (reduced) { copPre.textContent = sample.answer; return; }
    let i = 0;
    copPre.textContent = "";
    copTimer = setInterval(() => {
      i += 3;
      if (i >= sample.answer.length) { copPre.textContent = sample.answer; clearInterval(copTimer); }
      else copPre.textContent = sample.answer.slice(0, i);
    }, 18);
  }
  if (copModeRow) {
    copModeRow.innerHTML = ["interview", "coding", "meeting", "custom"].map((m) => `<button type="button" class="seg__btn" data-cm="${m}">${DATA.copilotSamples[m].label}</button>`).join("");
    copModeRow.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => playCopilotMode(b.dataset.cm)));
    playCopilotMode("interview");
  }
  document.getElementById("kc-audio")?.addEventListener("click", () => playCopilotMode("interview"));
  document.getElementById("kc-ocr")?.addEventListener("click", () => playCopilotMode("coding"));

  const provStrip = document.getElementById("provider-strip");
  if (provStrip) {
    provStrip.innerHTML = DATA.copilotProviders.map((p) => `<div class="prov-card ${p.offline ? "is-offline" : ""}"><strong>${p.name}</strong><span>${p.badge}</span></div>`).join("");
  }

  // Teleprompter
  const prText = document.getElementById("pr-text");
  const prWords = DATA.teleprompterScript.split(/\s+/);
  let prIdx = 0, prPlay = true, prWpm = 115, prMirror = false, prTid = null;
  function renderPrompter() {
    if (!prText) return;
    prText.classList.toggle("is-mirror", prMirror);
    prText.innerHTML = prWords.map((w, i) => `<span class="${i === prIdx ? "is-cur" : i < prIdx ? "is-past" : ""}">${w}</span>`).join(" ");
  }
  function restartPrompter() {
    clearInterval(prTid);
    if (!prPlay || reduced) return;
    prTid = setInterval(() => { prIdx = (prIdx + 1) % prWords.length; renderPrompter(); }, Math.max(200, Math.round(60000 / Math.max(15, prWpm))));
  }
  if (prText) {
    renderPrompter(); restartPrompter();
    document.getElementById("pr-toggle")?.addEventListener("click", (e) => { prPlay = !prPlay; e.currentTarget.textContent = prPlay ? "Pause" : "Play"; e.currentTarget.classList.toggle("is-active", prPlay); restartPrompter(); });
    document.getElementById("pr-mirror")?.addEventListener("click", (e) => { prMirror = !prMirror; e.currentTarget.classList.toggle("is-active", prMirror); renderPrompter(); });
    document.getElementById("pr-reset")?.addEventListener("click", () => { prIdx = 0; renderPrompter(); });
    document.getElementById("pr-wpm")?.addEventListener("input", (e) => {
      prWpm = Number(e.target.value);
      const l = document.getElementById("pr-wpm-label");
      if (l) l.textContent = `${prWpm} WPM`;
      restartPrompter();
    });
  }

  /* ----------------------------------------------------------------------
     07 / MAC DOCK (7 STYLES) & 10-MODE SWITCHER
     ---------------------------------------------------------------------- */
  const DOCK_APPS = [
    { name: "Files", color: "#d97706", run: true, badge: 0, svg: '<path d="M3 6h6l2 2h10v11H3V6z"/>' },
    { name: "Browser", color: "#2563eb", run: true, badge: 2, svg: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18"/>' },
    { name: "Code", color: "#3b82f6", run: true, badge: 0, svg: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>' },
    { name: "Terminal", color: "#27272a", run: false, badge: 0, svg: '<path d="m5 8 4 4-4 4M12 16h7"/>' },
    { name: "Media", color: "#e11d2e", run: true, badge: 1, svg: '<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/>' },
    { name: "Trash", color: "#3f3f46", run: false, badge: 0, svg: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>' },
  ];
  const dockStyleRow = document.getElementById("dock-style-row");
  const dockBar = document.getElementById("dock-bar");
  const dockPreview = document.getElementById("dock-preview-pop");
  const dockPreviewTitle = document.getElementById("dock-preview-title");
  if (dockStyleRow && dockBar) {
    dockStyleRow.innerHTML = DATA.dockStyles.map((st, i) => `<button type="button" class="chip ${i === 0 ? "is-active" : ""}" data-dock-style="${st.id}">${st.label}</button>`).join("");
    dockStyleRow.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      dockBar.dataset.style = b.dataset.dockStyle;
      dockStyleRow.querySelectorAll("button").forEach((x) => x.classList.toggle("is-active", x === b));
    }));
    dockBar.innerHTML =
      DOCK_APPS.map((a) => `<button type="button" class="dock-item" data-app="${a.name}" aria-label="${a.name}"><span class="dock-item__icon" style="background:${a.color}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" aria-hidden="true">${a.svg}</svg>${a.badge ? `<span class="dock-badge">${a.badge}</span>` : ""}</span><span class="dock-dot ${a.run ? "is-on" : ""}"></span></button>`).join("") +
      `<div class="dock-clock mono-num"><span>09:41</span><small>22% CPU</small></div>`;
    const items = [...dockBar.querySelectorAll(".dock-item")];
    dockBar.addEventListener("pointermove", (e) => {
      if (reduced) return;
      items.forEach((item) => {
        const r = item.getBoundingClientRect();
        const wave = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / 140);
        item.style.transform = `translateY(${-wave * 9}px) scale(${(1 + wave * wave * 0.44).toFixed(3)})`;
      });
    });
    dockBar.addEventListener("pointerleave", () => { items.forEach((i) => (i.style.transform = "")); dockPreview?.classList.remove("is-show"); });
    items.forEach((item) => item.addEventListener("pointerenter", () => {
      if (dockPreviewTitle) dockPreviewTitle.textContent = item.dataset.app;
      dockPreview?.classList.add("is-show");
    }));
  }

  const SW_WINDOWS = [
    { title: "VS Code — notch.rs", sub: "src-tauri/src/notch.rs" },
    { title: "Browser — Design", sub: "localhost:8080" },
    { title: "Terminal — cargo build", sub: "PowerShell · Ready" },
    { title: "Now Playing", sub: "Midnight City" },
    { title: "Release Notes", sub: "v1.0.0" },
  ];
  let swMode = "coverflow", swActive = 2;
  const swModeRow = document.getElementById("switcher-mode-row");
  const swDeck = document.getElementById("switcher-deck");
  const swCaption = document.getElementById("switcher-caption");

  function swTransform(mode, offset) {
    const abs = Math.abs(offset), sign = offset < 0 ? -1 : 1;
    switch (mode) {
      case "cascade": return `translate3d(${offset * 40}px, ${offset * 14}px, ${-abs * 75}px) scale(${1 - abs * 0.08})`;
      case "flip3d": return `translate3d(${offset * 68}px, ${abs * 6}px, ${-abs * 110}px) rotateY(${-offset * 22}deg)`;
      case "cards": return `translate3d(${offset * 102}px, ${abs * 16}px, ${-abs * 45}px) rotateZ(${offset * 6}deg)`;
      case "coverflow": return `translate3d(${offset * 112}px, 0, ${-abs * 135}px) rotateY(${offset === 0 ? 0 : -sign * 46}deg) scale(${offset === 0 ? 1.06 : 0.84})`;
      case "spotlight": return `translate3d(${offset * 124}px, ${offset === 0 ? -8 : 14}px, ${offset === 0 ? 40 : -165}px) scale(${offset === 0 ? 1.1 : 0.72})`;
      case "dock": return `translate3d(${offset * 112}px, ${offset === 0 ? -16 : 24}px, ${-abs * 40}px) scale(${offset === 0 ? 1.02 : 0.78})`;
      case "expo": { const i = offset + 2; return `translate3d(${((i % 3) - 1) * 160}px, ${(Math.floor(i / 3) - 0.4) * 94}px, 0) scale(${offset === 0 ? 0.62 : 0.55})`; }
      case "flipstack": return `translate3d(0, ${offset * -24}px, ${-abs * 85}px) rotateX(${offset * 12}deg) scale(${1 - abs * 0.06})`;
      case "ring": { const a = offset * 0.68; return `translate3d(${Math.sin(a) * 185}px, ${abs * 8}px, ${(Math.cos(a) - 1) * 170}px) rotateY(${-a * 36}deg) scale(${offset === 0 ? 1.02 : 0.8})`; }
      case "arch": return `translate3d(${offset * 102}px, ${abs * abs * 14 - 10}px, ${-abs * 80}px) rotateZ(${offset * 8}deg) scale(${1 - abs * 0.08})`;
      default: return "none";
    }
  }
  function renderSwitcher() {
    if (!swDeck) return;
    swDeck.querySelectorAll(".sw-card").forEach((card, idx) => {
      let off = idx - swActive;
      if (off > 2) off -= SW_WINDOWS.length;
      if (off < -2) off += SW_WINDOWS.length;
      card.style.transform = swTransform(swMode, off);
      card.style.zIndex = String(10 - Math.abs(off));
      card.style.opacity = String(Math.max(0.24, 1 - Math.abs(off) * 0.24));
      card.classList.toggle("is-active", off === 0);
    });
    const m = DATA.switcherModes.find((x) => x.id === swMode);
    if (swCaption) swCaption.textContent = `${m?.label || swMode} · Window ${swActive + 1} of ${SW_WINDOWS.length}`;
    swModeRow?.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b.dataset.sw === swMode));
  }
  if (swModeRow && swDeck) {
    swModeRow.innerHTML = DATA.switcherModes.map((m) => `<button type="button" class="chip" data-sw="${m.id}">${m.label}</button>`).join("");
    swModeRow.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { swMode = b.dataset.sw; renderSwitcher(); }));
    swDeck.innerHTML = SW_WINDOWS.map((w, idx) => `<button type="button" class="sw-card" data-idx="${idx}"><div class="sw-card__top">${w.title}</div><div class="sw-card__lines"><i></i><i></i><i></i></div><div class="sw-card__sub">${w.sub}</div></button>`).join("");
    swDeck.querySelectorAll(".sw-card").forEach((c) => c.addEventListener("click", () => { swActive = Number(c.dataset.idx); renderSwitcher(); }));
    document.getElementById("sw-prev")?.addEventListener("click", () => { swActive = (swActive + SW_WINDOWS.length - 1) % SW_WINDOWS.length; renderSwitcher(); });
    document.getElementById("sw-next")?.addEventListener("click", () => { swActive = (swActive + 1) % SW_WINDOWS.length; renderSwitcher(); });
    renderSwitcher();
  }

  /* ----------------------------------------------------------------------
     08 / WIDGETS, BENTO, SYSTEM, PRICING & INDEX
     ---------------------------------------------------------------------- */
  const wgBoard = document.getElementById("widget-board");
  let wgSnap = true, wgLock = false, wgPos = {};
  function resetWidgets() {
    wgPos = Object.fromEntries(DATA.widgets.map((w) => [w.id, { x: w.x, y: w.y }]));
    if (!wgBoard) return;
    wgBoard.innerHTML = DATA.widgets.map((w) => `<div class="wg-tile ${wgLock ? "is-locked" : ""}" data-wg="${w.id}" style="width:${w.w}px;height:${w.h}px;transform:translate3d(${w.x}px,${w.y}px,0)"><span>${w.label}</span><strong class="mono-num">${w.value}</strong><small>${w.sub}</small></div>`).join("");
    wgBoard.querySelectorAll(".wg-tile").forEach((tile) => {
      let dragging = false, ox = 0, oy = 0;
      const id = tile.dataset.wg;
      tile.addEventListener("pointerdown", (e) => {
        if (wgLock || window.innerWidth <= 640) return;
        const br = wgBoard.getBoundingClientRect();
        dragging = true; ox = e.clientX - br.left - wgPos[id].x; oy = e.clientY - br.top - wgPos[id].y;
        tile.setPointerCapture(e.pointerId);
      });
      tile.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const br = wgBoard.getBoundingClientRect();
        let nx = e.clientX - br.left - ox, ny = e.clientY - br.top - oy;
        if (wgSnap) { nx = Math.round(nx / 16) * 16; ny = Math.round(ny / 16) * 16; }
        nx = Math.max(8, Math.min(br.width - tile.offsetWidth - 8, nx));
        ny = Math.max(8, Math.min(br.height - tile.offsetHeight - 8, ny));
        wgPos[id] = { x: nx, y: ny };
        tile.style.transform = `translate3d(${nx}px,${ny}px,0)`;
      });
      tile.addEventListener("pointerup", () => (dragging = false));
    });
  }
  if (wgBoard) {
    resetWidgets();
    document.getElementById("wg-snap")?.addEventListener("click", (e) => { wgSnap = !wgSnap; e.currentTarget.classList.toggle("is-active", wgSnap); });
    document.getElementById("wg-lock")?.addEventListener("click", (e) => { wgLock = !wgLock; e.currentTarget.classList.toggle("is-active", wgLock); e.currentTarget.textContent = wgLock ? "Locked" : "Unlocked"; wgBoard.querySelectorAll(".wg-tile").forEach((t) => t.classList.toggle("is-locked", wgLock)); });
    document.getElementById("wg-reset")?.addEventListener("click", resetWidgets);
  }

  const galleryTrack = document.getElementById("gallery-track");
  if (galleryTrack) {
    galleryTrack.innerHTML = DATA.galleryCards.map((c) => `<article class="bento-card"><span>${c.metric}</span><h3>${c.title}</h3><p>${c.body}</p></article>`).join("");
  }

  let sysGaming = true;
  document.getElementById("sys-gaming-btn")?.addEventListener("click", (e) => {
    sysGaming = !sysGaming;
    e.currentTarget.classList.toggle("is-active", sysGaming);
    e.currentTarget.textContent = sysGaming ? "Gaming 144 FPS" : "Gaming Off";
  });
  document.getElementById("sys-notif-btn")?.addEventListener("click", () => window.auraToast?.("NanoNotch", "Notification mirrored cleanly."));
  document.querySelectorAll("[data-sys-priv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.sysPriv;
      if (window.auraState) {
        window.auraState.privacy[k] = !window.auraState.privacy[k];
        btn.classList.toggle("is-active", window.auraState.privacy[k]);
        window.auraSyncPrivacy?.();
      }
    });
  });
  document.querySelectorAll("[data-sys-mix]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const l = document.getElementById(`mx-v-${inp.dataset.sysMix}`);
      if (l) l.textContent = `${inp.value}%`;
    });
  });
  if (!reduced) {
    setInterval(() => {
      const c = document.getElementById("sys-cpu"), r = document.getElementById("sys-ram"), g = document.getElementById("sys-gpu"), p = document.getElementById("sys-ping");
      if (c) c.textContent = `${18 + Math.floor(Math.random() * 18)}%`;
      if (r) r.textContent = `${39 + Math.floor(Math.random() * 10)}%`;
      if (g) g.textContent = `${sysGaming ? 52 + Math.floor(Math.random() * 24) : 14 + Math.floor(Math.random() * 10)}%`;
      if (p) p.textContent = `${12 + Math.floor(Math.random() * 14)} ms`;
    }, 2400);
  }

  const featureIndex = document.getElementById("feature-index");
  if (featureIndex) {
    featureIndex.innerHTML = DATA.featureIndex.map((g) => `<article class="idx-card"><div class="idx-head"><h3>${g.cat.replace(/^\d+\s\/\s/, "")}</h3><span class="t-badge">${g.tier}</span></div><ul class="idx-list">${g.items.map((it) => `<li><span>${it.name}</span><span class="t-badge ${it.tier === "PRO" ? "t-badge--pro" : ""}">${it.tier}</span></li>`).join("")}</ul></article>`).join("");
  }
  const pricingGrid = document.getElementById("pricing-grid");
  if (pricingGrid) {
    pricingGrid.innerHTML = [DATA.pricing.free, DATA.pricing.pro].map((tier, idx) => {
      const isPro = idx === 1;
      return `<article class="price-card ${isPro ? "price-card--pro" : ""}"><div><span class="price-name">${tier.name}</span><div class="price-amount"><strong>${tier.price}</strong><span>${tier.period}</span></div><p>${tier.summary}</p><ul>${tier.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></div><a class="btn ${isPro ? "btn--primary" : "btn--ghost"}" href="${DATA.site.links.download}" target="_blank" rel="noreferrer">${isPro ? "Get NanoNotch Pro" : "Download Free"}</a></article>`;
    }).join("");
  }

  let helloUnlocked = false;
  document.getElementById("bp-hello-btn")?.addEventListener("click", () => {
    helloUnlocked = !helloUnlocked;
    const st = document.getElementById("bp-hello-state");
    if (st) st.textContent = helloUnlocked ? "Unlocked" : "Locked";
    window.auraToast?.("Windows Hello", helloUnlocked ? "Verified." : "Locked again.");
  });

  /* ----------------------------------------------------------------------
     CALM, FLUID GSAP + SCROLLTRIGGER + LENIS CHOREOGRAPHY
     ---------------------------------------------------------------------- */
  const railFill = document.getElementById("scroll-rail-fill");
  function updateRail() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (railFill) railFill.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
  }
  window.addEventListener("scroll", updateRail, { passive: true });
  updateRail();

  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on("scroll", () => { ScrollTrigger.update(); updateRail(); });
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Gentle staggered hero entrance
    gsap.from(".hero-in", { y: 20, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" });

    // Subtle Apple-style scroll lift on the hero desktop frame
    gsap.fromTo(
      "#hero-frame",
      { scale: 0.94, y: 18 },
      { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: "#hero-frame", start: "top 95%", end: "center 48%", scrub: 0.6 } },
    );

    // Calm fade-rise reveals on each section block
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.78,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
      });
    });

    // Dead-center Vault dial rotation on scroll
    gsap.to("#vault-ring-outer", { rotation: 180, svgOrigin: "90 90", ease: "none", scrollTrigger: { trigger: "#security", start: "top bottom", end: "bottom top", scrub: 0.6 } });
    gsap.to("#vault-ring-inner", { rotation: -220, svgOrigin: "90 90", ease: "none", scrollTrigger: { trigger: "#security", start: "top bottom", end: "bottom top", scrub: 0.6 } });

    // Desktop-only pinned smooth Morph scrub
    ScrollTrigger.matchMedia({
      "(min-width: 981px)": function () {
        const morphEl = document.getElementById("morph-stage");
        if (morphEl) {
          ScrollTrigger.create({
            trigger: morphEl,
            start: "top 16%",
            end: "+=1400",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => {
              const idx = Math.min(DATA.aliveStates.length - 1, Math.floor(self.progress * DATA.aliveStates.length));
              setMorphState(idx);
            },
          });
        }
      },
    });
  }
})();
