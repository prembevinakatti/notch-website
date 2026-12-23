/**
 * NanoNotch Companion Sprite Library — Smooth 64x64 Vector + Crisp 16x16 Pixel Art.
 * Mirrors src/features/pet/PetSprite.tsx & src/features/pet/presets.ts (Classic Pets + 7 Marvel Tribute Characters).
 * Zero emoji, zero external assets, pure dynamic SVG with customizable coat/suit, belly/armor, eye, and accent colors.
 */
(function () {
  let uidCounter = 0;

  const ROSTER = [
    // Classic NanoNotch pets
    { id: "cat", name: "Mochi", group: "classic", label: "Cat", coat: "#ff9f43", belly: "#fff0d6", eyes: "#1c1c21", accent: "#ff6b81", tag: "CLASSIC · FREE", note: "Blinks, tilts head, and tracks your cursor." },
    { id: "dog", name: "Pochi", group: "classic", label: "Dog", coat: "#f6b93b", belly: "#fff4e0", eyes: "#1c1c21", accent: "#ff6b6b", tag: "CLASSIC · FREE", note: "Floppy ears and loyal idle clock stance." },
    { id: "fox", name: "Kitsune", group: "classic", label: "Fox", coat: "#ff793f", belly: "#f8fafc", eyes: "#1c1c21", accent: "#ff9ff3", tag: "CLASSIC · FREE", note: "Sharp pointed ears with bright curiosity." },

    // Original hero-inspired tribute presets (Smooth 64x64 vector + crisp 16x16 pixel art)
    { id: "spiderman", name: "Webby", group: "marvel", label: "Web Hero", coat: "#e30022", belly: "#114c92", eyes: "#f8fafc", accent: "#090d16", tag: "HERO · WEB", note: "Curved radial webbing, bold white lenses & chest crest." },
    { id: "ironman", name: "Alloy", group: "marvel", label: "Alloy", coat: "#c81e1e", belly: "#fbca03", eyes: "#67c7eb", accent: "#7f1d1d", tag: "HERO · ARMOR", note: "Crimson-gold faceplate, cyan slits, repulsors & glowing core." },
    { id: "cap", name: "Shield", group: "marvel", label: "Shield", coat: "#244ba8", belly: "#f8fafc", eyes: "#0f172a", accent: "#e6342c", tag: "HERO · SHIELD", note: "Winged 'A' cowl, leather harness & concentric star shield." },
    { id: "thor", name: "Thunder", group: "marvel", label: "Thunder", coat: "#334155", belly: "#cbd5e1", eyes: "#38bdf8", accent: "#dc2626", tag: "HERO · STORM", note: "Winged Norse helm, blonde locks, crimson cape & warhammer." },
    { id: "hulk", name: "Brute", group: "marvel", label: "Brute", coat: "#3a9d23", belly: "#236915", eyes: "#f8fafc", accent: "#6d28d9", tag: "HERO · GAMMA", note: "Colossal shoulders, jagged hair, toothy grin & torn shorts." },
    { id: "panther", name: "Solar", group: "marvel", label: "Gold Claw", coat: "#d4af37", belly: "#8a5a10", eyes: "#fffdf0", accent: "#fef08a", tag: "HERO · GOLD", note: "Imperial gold armor, fang collar & razor-sharp lenses." },
    { id: "doom", name: "Monarch", group: "marvel", label: "Iron Mask", coat: "#0b7a43", belly: "#b8c4d0", eyes: "#4ade80", accent: "#d99f26", tag: "ROYAL · MAGIC", note: "Emerald hood, riveted steel mask, mouth grille & gold clasps." },
  ];

  // 16×16 canonical frame-0 matrices mirrored verbatim from src/features/pet/presets.ts
  const PIXELS_16 = {
    cat: [
      "..11........11..",
      "..121......121..",
      "..121111111121..",
      "..111111111111..",
      ".11111111111111.",
      ".11331111113311.",
      ".14111144111141.",
      "..111222222111..",
      "...1122222211.1.",
      "...112222221111.",
      "..111222222111..",
      "..11112222111...",
      "..11111111111...",
      "...111111111....",
      "...22......22...",
      "................",
    ],
    dog: [
      "..111......111..",
      ".11111111111111.",
      ".11111111111111.",
      ".11111111111111.",
      ".51133111133115.",
      ".51111222211115.",
      "..111225522111..",
      "...1122222211...",
      "...1114444111...",
      "..11122222211.1.",
      "..1112222221111.",
      "..11122222211...",
      "...1111111111...",
      "...111....111...",
      "...22......22...",
      "................",
    ],
    fox: [
      ".55..........55.",
      ".511........115.",
      ".1211......1121.",
      ".11111111111111.",
      ".11111111111111.",
      ".11331111113311.",
      ".22111155111122.",
      "..222222222222..",
      "...1122222211.1.",
      "..1112222221112.",
      "..1112222221122.",
      "..111122221111..",
      "...1111111111...",
      "...55......55...",
      "...55......55...",
      "................",
    ],
    spiderman: [
      ".....111111.....",
      "...1114114111...",
      "..141114411141..",
      "..144441144441..",
      ".11433344333411.",
      ".11143311334111.",
      "..141441144141..",
      "...1111441111...",
      "..222111111222..",
      ".11221411412211.",
      ".11221144112211.",
      ".11.22411422.11.",
      "....22111122....",
      "....222..222....",
      "....111..111....",
      "...1111..1111...",
    ],
    ironman: [
      ".....111111.....",
      "....11111111....",
      "..112221122211..",
      "..122222222221..",
      "..123332233321..",
      "..122222222221..",
      "..142255552241..",
      "...1122222211...",
      "..11111bb11111..",
      ".11411b77b11411.",
      ".221111bb111122.",
      ".11.22222222.11.",
      "....11411411....",
      "....222..222....",
      "....111..111....",
      "...1111..1111...",
    ],
    cap: [
      ".....111111.....",
      "...1111221111...",
      "..211121121112..",
      "..211122221112..",
      "..116336633611..",
      "...1666666661...",
      "....66655666....",
      "...1111221111...",
      "..1111222211444.",
      ".11.111221142224",
      ".44.142424142124",
      ".44.aaaaaaa42224",
      "....111..111444.",
      "....111..111....",
      "....444..444....",
      "...4444..4444...",
    ],
    thor: [
      "7....222222....7",
      "77..22222222..77",
      ".77222222222277.",
      "..886336633688..",
      "..886666666688..",
      "..888665566888..",
      "..44112222114222",
      ".44.122112214222",
      ".44.11111111.4a.",
      ".44.12211221.4a.",
      ".44.11188111.4..",
      ".44.111..111.4..",
      ".4..111..111.4..",
      "....555..555....",
      "...5555..5555...",
      "................",
    ],
    hulk: [
      "...9999999999...",
      "..999999999999..",
      "..999119911999..",
      "..119991199911..",
      "..113311113311..",
      "..111122221111..",
      "..111777777111..",
      ".11121111112111.",
      "1111211121112111",
      "1111122222211111",
      "111.21122112.111",
      "11..44444444..11",
      "....44444444....",
      "....44.44.44....",
      "...1111..1111...",
      "...2222..2222...",
    ],
    panther: [
      "..11........11..",
      "..121......121..",
      "..111144441111..",
      "..125551155521..",
      "..153331133351..",
      "..141115511141..",
      "...1122442211...",
      "..154545545451..",
      ".11111444411111.",
      ".12112111121121.",
      ".11.11222211.11.",
      "....11411411....",
      "....111..111....",
      "....222..222....",
      "...1111..1111...",
      "...4..4..4..4...",
    ],
    doom: [
      ".....111111.....",
      "...1111111111...",
      "..119999999911..",
      "..192222222291..",
      "..192339933291..",
      "..192222222291..",
      "..195252525291..",
      "..111922229111..",
      ".11144244244111.",
      ".12111111111121.",
      ".12.21111112.21.",
      ".1..11444411..1.",
      ".1..211..112..1.",
      ".1..222..222..1.",
      "...2222..2222...",
      "...5555..5555...",
    ],
  };

  function starPoints(cx, cy, outerR, innerR) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (-90 + i * 36) * (Math.PI / 180);
      pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
    }
    return pts.join(" ");
  }

  function renderSmoothBody(species, p, sec, eye, acc, blink, gx, gy, uid) {
    const ox = Math.max(-1.6, Math.min(1.6, gx * 3));
    const oy = Math.max(-1.1, Math.min(1.1, gy * 3));

    const roundEyes = (y, dx) =>
      blink
        ? `<g stroke="${eye}" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M ${16 - dx - 1.8} ${y} Q ${16 - dx} ${y + 1} ${16 - dx + 1.8} ${y}"/><path d="M ${16 + dx - 1.8} ${y} Q ${16 + dx} ${y + 1} ${16 + dx + 1.8} ${y}"/></g>`
        : `<g transform="translate(${(ox * 0.4).toFixed(2)},${(oy * 0.4).toFixed(2)})"><ellipse cx="${16 - dx}" cy="${y}" rx="2.05" ry="2.35" fill="${eye}"/><ellipse cx="${16 + dx}" cy="${y}" rx="2.05" ry="2.35" fill="${eye}"/><circle cx="${16 - dx - 0.65}" cy="${y - 0.8}" r="0.72" fill="#fff" opacity="0.92"/><circle cx="${16 + dx - 0.65}" cy="${y - 0.8}" r="0.72" fill="#fff" opacity="0.92"/></g>`;

    if (species === "spiderman") {
      return `
        <defs>
          <radialGradient id="${uid}-h" cx="38%" cy="28%" r="72%"><stop offset="0%" stop-color="#fff" stop-opacity="0.28"/><stop offset="52%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#05070d" stop-opacity="0.42"/></radialGradient>
          <linearGradient id="${uid}-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0.18"/><stop offset="100%" stop-color="#000" stop-opacity="0.34"/></linearGradient>
          <linearGradient id="${uid}-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${eye}"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient>
        </defs>
        <path d="M 18 37 C 13 38.5 11.5 43.5 11.5 49.5 C 11.5 52 14.5 53 16.5 51 L 19 42 Z" fill="${p}" stroke="${acc}" stroke-width="0.9"/>
        <path d="M 46 37 C 51 38.5 52.5 43.5 52.5 49.5 C 52.5 52 49.5 53 47.5 51 L 45 42 Z" fill="${p}" stroke="${acc}" stroke-width="0.9"/>
        <path d="M 16.5 38.2 C 14.2 39.2 13.4 41.5 13.6 43.6 L 17.5 43 Z" fill="${sec}"/>
        <path d="M 47.5 38.2 C 49.8 39.2 50.6 41.5 50.4 43.6 L 46.5 43 Z" fill="${sec}"/>
        <rect x="19" y="48" width="10.5" height="11" rx="4" fill="${sec}" stroke="${acc}" stroke-width="0.9"/>
        <rect x="34.5" y="48" width="10.5" height="11" rx="4" fill="${sec}" stroke="${acc}" stroke-width="0.9"/>
        <path d="M 18.6 54.5 H 29.8 V 59.5 C 29.8 62 27.6 62.6 24.2 62.6 C 20.5 62.6 17.4 62 17.4 59.8 C 17.4 57.5 18.2 55.8 18.6 54.5 Z" fill="${p}" stroke="${acc}" stroke-width="0.9"/>
        <path d="M 45.4 54.5 H 34.2 V 59.5 C 34.2 62 36.4 62.6 39.8 62.6 C 43.5 62.6 46.6 62 46.6 59.8 C 46.6 57.5 45.8 55.8 45.4 54.5 Z" fill="${p}" stroke="${acc}" stroke-width="0.9"/>
        <path d="M 18.2 57.4 H 29.4 M 34.6 57.4 H 45.8" stroke="${acc}" stroke-width="0.55" opacity="0.6"/>
        <path d="M 17 36.5 Q 32 34 47 36.5 L 45.5 52 Q 32 55.5 18.5 52 Z" fill="${sec}" stroke="${acc}" stroke-width="1"/>
        <path d="M 19.2 36.1 Q 32 34.7 44.8 36.1 L 41.2 48.2 L 44.8 51.2 Q 32 54.5 19.2 51.2 L 22.8 48.2 Z" fill="${p}"/>
        <path d="M 17 36.5 Q 32 34 47 36.5 L 45.5 52 Q 32 55.5 18.5 52 Z" fill="url(#${uid}-s)"/>
        <path d="M 24 39.2 H 40 M 23.5 44.2 H 40.5 M 32 35.8 V 53" stroke="${acc}" stroke-width="0.55" opacity="0.5"/>
        <g fill="${acc}" stroke="${acc}" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="32" cy="41.6" rx="1.45" ry="1.2"/>
          <ellipse cx="32" cy="44.2" rx="1.7" ry="2.15"/>
          <path d="M 30.8 41.2 L 28.4 39.6 L 26.8 38.2 M 33.2 41.2 L 35.6 39.6 L 37.2 38.2 M 30.5 42.3 L 27.6 41.8 L 26 40.8 M 33.5 42.3 L 36.4 41.8 L 38 40.8 M 30.5 43.5 L 27.8 44.4 L 26.8 46.2 M 33.5 43.5 L 36.2 44.4 L 37.2 46.2 M 30.9 45 L 28.8 46.6 L 28.2 48.2 M 33.1 45 L 35.2 46.6 L 35.8 48.2" fill="none"/>
        </g>
        <path d="M 32 3.2 C 44.5 3.2 51.8 11.4 51.8 21.8 C 51.8 31.4 43 38.6 32 38.6 C 21 38.6 12.2 31.4 12.2 21.8 C 12.2 11.4 19.5 3.2 32 3.2 Z" fill="${p}" stroke="${acc}" stroke-width="1.2"/>
        <g fill="none" stroke="${acc}" stroke-width="0.72" opacity="0.76" stroke-linecap="round">
          <path d="M 32 3.4 V 38.2 M 32 23.5 C 29 14 25.4 7.5 22.8 5.2 M 32 23.5 C 35 14 38.6 7.5 41.2 5.2 M 32 23.5 C 24 18 17.5 13 14.5 11.5 M 32 23.5 C 40 18 46.5 13 49.5 11.5 M 12.6 22.8 H 51.4 M 32 23.5 C 25 27.5 18 30.8 15 31.8 M 32 23.5 C 39 27.5 46 30.8 49 31.8 M 32 23.5 C 28.5 30 25 35.5 23.2 37.2 M 32 23.5 C 35.5 30 39 35.5 40.8 37.2"/>
          <path d="M 19 8.2 Q 25.5 11 32 9.4 Q 38.5 11 45 8.2 M 14.2 15.8 Q 23.5 18.2 32 16.4 Q 40.5 18.2 49.8 15.8 M 14.6 29.5 Q 23.5 26.8 32 28.5 Q 40.5 26.8 49.4 29.5 M 19.6 34.8 Q 25.8 32.5 32 33.8 Q 38.2 32.5 44.4 34.8"/>
        </g>
        <path d="M 32 3.2 C 44.5 3.2 51.8 11.4 51.8 21.8 C 51.8 31.4 43 38.6 32 38.6 C 21 38.6 12.2 31.4 12.2 21.8 C 12.2 11.4 19.5 3.2 32 3.2 Z" fill="url(#${uid}-h)"/>
        <ellipse cx="25" cy="10.5" rx="6.5" ry="2.8" fill="#fff" opacity="0.18" transform="rotate(-18 25 10.5)"/>
        ${
          blink
            ? `<g fill="none" stroke="${acc}" stroke-width="2.8" stroke-linecap="round"><path d="M 16.2 19.6 Q 22.8 23.4 29 22.8"/><path d="M 47.8 19.6 Q 41.2 23.4 35 22.8"/><path d="M 16.8 20.1 Q 22.8 22.9 28.4 22.4" stroke="${eye}" stroke-width="1.15"/><path d="M 47.2 20.1 Q 41.2 22.9 35.6 22.4" stroke="${eye}" stroke-width="1.15"/></g>`
            : `<g transform="translate(${(ox * 0.45).toFixed(2)},${(oy * 0.45).toFixed(2)})"><path d="M 15.8 14.8 C 21.8 16 26.8 19.6 29.6 24.4 C 24.6 27.6 18.8 26.6 16.2 22.8 C 14.8 20.4 14.8 17.5 15.8 14.8 Z" fill="url(#${uid}-l)" stroke="${acc}" stroke-width="2.35" stroke-linejoin="round"/><path d="M 48.2 14.8 C 42.2 16 37.2 19.6 34.4 24.4 C 39.4 27.6 45.2 26.6 47.8 22.8 C 49.2 20.4 49.2 17.5 48.2 14.8 Z" fill="url(#${uid}-l)" stroke="${acc}" stroke-width="2.35" stroke-linejoin="round"/><path d="M 18 17.8 Q 21.8 18.8 24.4 21.2 M 46 17.8 Q 42.2 18.8 39.6 21.2" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="0.9"/></g>`
        }`;
    }

    if (species === "ironman") {
      return `
        <defs>
          <linearGradient id="${uid}-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0.24"/><stop offset="50%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.45"/></linearGradient>
          <linearGradient id="${uid}-g" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#fff7cc" stop-opacity="0.48"/><stop offset="45%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#78350f" stop-opacity="0.42"/></linearGradient>
          <radialGradient id="${uid}-r" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff"/><stop offset="45%" stop-color="${eye}" stop-opacity="0.95"/><stop offset="100%" stop-color="${eye}" stop-opacity="0"/></radialGradient>
        </defs>
        <rect x="10.5" y="37" width="7.2" height="15.2" rx="3.6" fill="${p}" stroke="#1f0a0a" stroke-width="0.9"/>
        <rect x="46.3" y="37" width="7.2" height="15.2" rx="3.6" fill="${p}" stroke="#1f0a0a" stroke-width="0.9"/>
        <rect x="11.1" y="41.6" width="6" height="4.4" rx="1.6" fill="${sec}"/>
        <rect x="46.9" y="41.6" width="6" height="4.4" rx="1.6" fill="${sec}"/>
        <circle cx="14.1" cy="50.6" r="2.6" fill="url(#${uid}-r)"/>
        <circle cx="49.9" cy="50.6" r="2.6" fill="url(#${uid}-r)"/>
        <circle cx="14.1" cy="50.6" r="1.15" fill="#fff"/>
        <circle cx="49.9" cy="50.6" r="1.15" fill="#fff"/>
        <rect x="19" y="48" width="10.2" height="11" rx="3.4" fill="${sec}" stroke="#1f0a0a" stroke-width="0.9"/>
        <rect x="34.8" y="48" width="10.2" height="11" rx="3.4" fill="${sec}" stroke="#1f0a0a" stroke-width="0.9"/>
        <path d="M 18.2 53.5 H 29.8 V 60 C 29.8 61.6 28 62.2 24 62.2 C 20 62.2 17.6 61.6 17.6 60 Z" fill="${p}" stroke="#1f0a0a" stroke-width="0.9"/>
        <path d="M 45.8 53.5 H 34.2 V 60 C 34.2 61.6 36 62.2 40 62.2 C 44 62.2 46.4 61.6 46.4 60 Z" fill="${p}" stroke="#1f0a0a" stroke-width="0.9"/>
        <rect x="19.4" y="55.5" width="9.2" height="1.4" rx="0.7" fill="${sec}" opacity="0.8"/>
        <rect x="35.4" y="55.5" width="9.2" height="1.4" rx="0.7" fill="${sec}" opacity="0.8"/>
        <path d="M 15.5 36.2 Q 32 32.8 48.5 36.2 L 45.8 52 Q 32 54.8 18.2 52 Z" fill="${p}" stroke="#1f0a0a" stroke-width="1"/>
        <path d="M 20.5 36.4 L 24 41.2 H 40 L 43.5 36.4" fill="none" stroke="${sec}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 22.8 47.4 H 41.2 L 39.8 51.4 H 24.2 Z" fill="${sec}" stroke="#1f0a0a" stroke-width="0.7"/>
        <path d="M 26 49.4 H 38" stroke="${p}" stroke-width="0.9" stroke-linecap="round"/>
        <path d="M 11.8 38.6 Q 15.2 33.8 22.2 35.8 L 21 41.2 L 12 41.2 Z" fill="${p}" stroke="#1f0a0a" stroke-width="0.9"/>
        <path d="M 52.2 38.6 Q 48.8 33.8 41.8 35.8 L 43 41.2 L 52 41.2 Z" fill="${p}" stroke="#1f0a0a" stroke-width="0.9"/>
        <path d="M 15.5 36.2 Q 32 32.8 48.5 36.2 L 45.8 52 Q 32 54.8 18.2 52 Z" fill="url(#${uid}-a)"/>
        <circle cx="32" cy="43.2" r="6.8" fill="url(#${uid}-r)" opacity="0.82"/>
        <circle cx="32" cy="43.2" r="4.2" fill="#0f172a" stroke="${sec}" stroke-width="1"/>
        <circle cx="32" cy="43.2" r="3.1" fill="${eye}"/>
        <circle cx="32" cy="43.2" r="1.8" fill="#fff"/>
        <rect x="12.9" y="19.2" width="2.8" height="9.2" rx="1.3" fill="${sec}" stroke="#1f0a0a" stroke-width="0.8"/>
        <rect x="48.3" y="19.2" width="2.8" height="9.2" rx="1.3" fill="${sec}" stroke="#1f0a0a" stroke-width="0.8"/>
        <path d="M 32 3.2 C 43.2 3.2 49.6 10.2 50 20.8 C 50.4 31.2 42.6 38.2 32 38.6 C 21.4 38.2 13.6 31.2 14 20.8 C 14.4 10.2 20.8 3.2 32 3.2 Z" fill="${p}" stroke="#1f0a0a" stroke-width="1.15"/>
        <path d="M 32 3.2 C 43.2 3.2 49.6 10.2 50 20.8 C 50.4 31.2 42.6 38.2 32 38.6 C 21.4 38.2 13.6 31.2 14 20.8 C 14.4 10.2 20.8 3.2 32 3.2 Z" fill="url(#${uid}-a)"/>
        <path d="M 21.8 10.2 H 27.6 L 29.5 14.6 H 34.5 L 36.4 10.2 H 42.2 L 46 21.6 L 43.8 31.8 L 38.2 36.6 H 25.8 L 20.2 31.8 L 18 21.6 Z" fill="${sec}" stroke="#1f0a0a" stroke-width="1" stroke-linejoin="round"/>
        <path d="M 21.8 10.2 H 27.6 L 29.5 14.6 H 34.5 L 36.4 10.2 H 42.2 L 46 21.6 L 43.8 31.8 L 38.2 36.6 H 25.8 L 20.2 31.8 L 18 21.6 Z" fill="url(#${uid}-g)"/>
        <path d="M 19.6 25.2 L 24.4 27.6 L 26.8 33.4 M 44.4 25.2 L 39.6 27.6 L 37.2 33.4" fill="none" stroke="#92400e" stroke-width="0.9" opacity="0.72"/>
        <path d="M 26 31.4 H 38" stroke="#1f0a0a" stroke-width="1.75" stroke-linecap="round"/>
        <path d="M 27.5 34 H 36.5" stroke="#92400e" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/>
        <ellipse cx="25.5" cy="8.6" rx="6" ry="2.2" fill="#fff" opacity="0.22" transform="rotate(-18 25.5 8.6)"/>
        ${
          blink
            ? `<path d="M 20.6 21.8 H 28.6 M 35.4 21.8 H 43.4" stroke="${eye}" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>`
            : `<g transform="translate(${(ox * 0.35).toFixed(2)},${(oy * 0.35).toFixed(2)})"><polygon points="19.8,19.8 29,21.3 28.4,23.5 20.4,22.8" fill="${eye}" stroke="#0f172a" stroke-width="0.85" stroke-linejoin="round"/><polygon points="44.2,19.8 35,21.3 35.6,23.5 43.6,22.8" fill="${eye}" stroke="#0f172a" stroke-width="0.85" stroke-linejoin="round"/><polygon points="21,20.7 27.6,21.7 27.4,22.6 21.2,22.1" fill="#fff" opacity="0.85"/><polygon points="43,20.7 36.4,21.7 36.6,22.6 42.8,22.1" fill="#fff" opacity="0.85"/></g>`
        }`;
    }

    if (species === "cap") {
      return `
        <defs>
          <linearGradient id="${uid}-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0.22"/><stop offset="100%" stop-color="#000" stop-opacity="0.34"/></linearGradient>
          <linearGradient id="${uid}-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0.36"/><stop offset="48%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.28"/></linearGradient>
        </defs>
        <rect x="11.5" y="37.5" width="7" height="14.5" rx="3.4" fill="${p}" stroke="#0c1530" stroke-width="0.9"/>
        <rect x="11.3" y="46.5" width="7.4" height="6" rx="2.5" fill="${acc}" stroke="#0c1530" stroke-width="0.9"/>
        <rect x="19" y="49.5" width="10.2" height="9.5" rx="3.5" fill="${p}" stroke="#0c1530" stroke-width="0.9"/>
        <rect x="34.8" y="49.5" width="10.2" height="9.5" rx="3.5" fill="${p}" stroke="#0c1530" stroke-width="0.9"/>
        <path d="M 17.8 54.4 H 29.8 V 60 C 29.8 61.8 27.6 62.4 24 62.4 C 20 62.4 17.4 61.8 17.4 60 Z" fill="${acc}" stroke="#0c1530" stroke-width="0.9"/>
        <path d="M 46.2 54.4 H 34.2 V 60 C 34.2 61.8 36.4 62.4 40 62.4 C 44 62.4 46.6 61.8 46.6 60 Z" fill="${acc}" stroke="#0c1530" stroke-width="0.9"/>
        <rect x="17.6" y="53.8" width="12.4" height="2" rx="1" fill="${acc}"/>
        <rect x="34" y="53.8" width="12.4" height="2" rx="1" fill="${acc}"/>
        <path d="M 16.5 36.5 Q 32 33.8 47.5 36.5 L 45.4 52.5 Q 32 54.5 18.6 52.5 Z" fill="${p}" stroke="#0c1530" stroke-width="1"/>
        <rect x="21" y="45.2" width="22" height="4.4" rx="0.8" fill="${sec}"/>
        <rect x="21" y="45.2" width="4.2" height="4.4" fill="${acc}"/><rect x="29.9" y="45.2" width="4.2" height="4.4" fill="${acc}"/><rect x="38.8" y="45.2" width="4.2" height="4.4" fill="${acc}"/>
        <path d="M 21.5 36.5 L 22.8 49.6 M 42.5 36.5 L 41.2 49.6" stroke="#78350f" stroke-width="1.5" opacity="0.9"/>
        <rect x="18" y="49.2" width="28" height="3" rx="1.1" fill="#78350f" stroke="#451a03" stroke-width="0.7"/>
        <rect x="29.4" y="48.9" width="5.2" height="3.5" rx="0.8" fill="#cbd5e1" stroke="#334155" stroke-width="0.6"/>
        <polygon points="${starPoints(32, 41, 4.4, 1.85)}" fill="${sec}" stroke="#0c1530" stroke-width="0.5"/>
        <path d="M 16.5 36.5 Q 32 33.8 47.5 36.5 L 45.4 52.5 Q 32 54.5 18.6 52.5 Z" fill="url(#${uid}-h)"/>
        <path d="M 14.5 16.5 L 6.4 10.6 L 8.2 15.8 L 10 19 L 13.8 20 Z" fill="${sec}" stroke="#0c1530" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M 49.5 16.5 L 57.6 10.6 L 55.8 15.8 L 54 19 L 50.2 20 Z" fill="${sec}" stroke="#0c1530" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M 32 3.5 C 43 3.5 50 10.6 50 21.2 C 50 31.6 42.5 38.2 32 38.2 C 21.5 38.2 14 31.6 14 21.2 C 14 10.6 21 3.5 32 3.5 Z" fill="${p}" stroke="#0c1530" stroke-width="1.15"/>
        <path d="M 17.5 23.8 H 46.5 C 46 31.5 40.2 37.8 32 37.8 C 23.8 37.8 18 31.5 17.5 23.8 Z" fill="#f3c6a5"/>
        <path d="M 27.6 32.1 Q 32 33.4 36.4 31.9" fill="none" stroke="#9a6448" stroke-width="1.25" stroke-linecap="round"/>
        <path d="M 17.5 23.8 Q 32 25.5 46.5 23.8" fill="none" stroke="#0c1530" stroke-width="1"/>
        <path d="M 32 7 L 36.6 16.6 H 34.1 L 33.2 14.3 H 30.8 L 29.9 16.6 H 27.4 Z M 31.3 12.6 H 32.7 L 32 10.6 Z" fill="${sec}" fill-rule="evenodd" stroke="#0c1530" stroke-width="0.6" stroke-linejoin="round"/>
        ${
          blink
            ? `<path d="M 21.2 21.2 H 26.8 M 37.2 21.2 H 42.8" stroke="#0c1530" stroke-width="1.8" stroke-linecap="round"/>`
            : `<g><path d="M 20 19.6 Q 23.8 18.8 27.6 20.1 V 23.2 H 20.4 Z" fill="#f3c6a5"/><path d="M 44 19.6 Q 40.2 18.8 36.4 20.1 V 23.2 H 43.6 Z" fill="#f3c6a5"/><g transform="translate(${(ox * 0.35).toFixed(2)},${(oy * 0.28).toFixed(2)})"><ellipse cx="24.2" cy="21.4" rx="1.9" ry="1.85" fill="${eye}"/><ellipse cx="39.8" cy="21.4" rx="1.9" ry="1.85" fill="${eye}"/><circle cx="23.6" cy="20.7" r="0.68" fill="#fff"/><circle cx="39.2" cy="20.7" r="0.68" fill="#fff"/></g><path d="M 20.4 19.4 L 27.5 20.5 M 43.6 19.4 L 36.5 20.5" stroke="#0c1530" stroke-width="1.2" stroke-linecap="round"/></g>`
        }
        <g><circle cx="50.2" cy="45.2" r="11.8" fill="${acc}" stroke="#0c1530" stroke-width="1.15"/><circle cx="50.2" cy="45.2" r="9.1" fill="${sec}"/><circle cx="50.2" cy="45.2" r="6.6" fill="${acc}"/><circle cx="50.2" cy="45.2" r="4.2" fill="${p}"/><polygon points="${starPoints(50.2, 45.2, 3.85, 1.6)}" fill="${sec}"/><circle cx="50.2" cy="45.2" r="11.8" fill="url(#${uid}-s)"/></g>`;
    }

    if (species === "thor") {
      return `
        <defs>
          <linearGradient id="${uid}-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff4d5a" stop-opacity="0.28"/><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#450a0a" stop-opacity="0.52"/></linearGradient>
          <linearGradient id="${uid}-s" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0.55"/><stop offset="52%" stop-color="#64748b" stop-opacity="0.1"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0.4"/></linearGradient>
        </defs>
        <path d="M 16 35.5 H 48 L 52.5 60.5 Q 32 64.5 11.5 60.5 Z" fill="${acc}" stroke="#450a0a" stroke-width="1" stroke-linejoin="round"/>
        <path d="M 16 35.5 H 48 L 52.5 60.5 Q 32 64.5 11.5 60.5 Z" fill="url(#${uid}-c)"/>
        <rect x="20.2" y="49.5" width="9.6" height="10" rx="3" fill="${p}" stroke="#0f172a" stroke-width="0.9"/>
        <rect x="34.2" y="49.5" width="9.6" height="10" rx="3" fill="${p}" stroke="#0f172a" stroke-width="0.9"/>
        <path d="M 19 54.8 H 30.2 V 60.2 C 30.2 61.8 28 62.4 24.4 62.4 C 20.6 62.4 18.2 61.8 18.2 60 Z" fill="#1e293b" stroke="#0f172a" stroke-width="0.9"/>
        <path d="M 45 54.8 H 33.8 V 60.2 C 33.8 61.8 36 62.4 39.6 62.4 C 43.4 62.4 45.8 61.8 45.8 60 Z" fill="#1e293b" stroke="#0f172a" stroke-width="0.9"/>
        <path d="M 18 36 Q 32 33.5 46 36 L 44.2 52.5 Q 32 54.5 19.8 52.5 Z" fill="${p}" stroke="#0f172a" stroke-width="1"/>
        <rect x="12.8" y="37.5" width="6.8" height="13.5" rx="3.2" fill="${sec}" stroke="#0f172a" stroke-width="0.85"/>
        <circle cx="24.5" cy="40.5" r="3.3" fill="${sec}" stroke="#0f172a" stroke-width="0.8"/><circle cx="39.5" cy="40.5" r="3.3" fill="${sec}" stroke="#0f172a" stroke-width="0.8"/>
        <circle cx="26.2" cy="47.4" r="2.7" fill="${sec}" stroke="#0f172a" stroke-width="0.8"/><circle cx="37.8" cy="47.4" r="2.7" fill="${sec}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="19.4" y="49.6" width="25.2" height="2.8" rx="1" fill="#78350f"/>
        <rect x="29" y="49" width="6" height="3.8" rx="1" fill="#facc15" stroke="#78350f" stroke-width="0.6"/>
        <path d="M 13.5 15 C 9.6 24 9.4 33 13 38.2 L 19 36.2 V 16 Z" fill="#eab308" stroke="#713f12" stroke-width="0.85"/>
        <path d="M 50.5 15 C 54.4 24 54.6 33 51 38.2 L 45 36.2 V 16 Z" fill="#eab308" stroke="#713f12" stroke-width="0.85"/>
        <rect x="16.5" y="14" width="31" height="23.2" rx="12.5" fill="#f3c6a5" stroke="#78350f" stroke-width="0.8"/>
        <path d="M 27.6 32.1 Q 32 33.3 36.4 32" fill="none" stroke="#9a6448" stroke-width="1.25" stroke-linecap="round"/>
        <path d="M 20.5 31.8 Q 32 38.6 43.5 31.8" fill="none" stroke="#ca8a04" stroke-width="1.6" stroke-linecap="round" opacity="0.42"/>
        <path d="M 20.6 21 L 27.4 22.1 M 43.4 21 L 36.6 22.1" stroke="#a16207" stroke-width="1.35" stroke-linecap="round"/>
        ${
          blink
            ? `<path d="M 21.4 24.4 H 27.2 M 36.8 24.4 H 42.6" stroke="${eye}" stroke-width="1.9" stroke-linecap="round"/>`
            : `<g transform="translate(${(ox * 0.35).toFixed(2)},${(oy * 0.28).toFixed(2)})"><ellipse cx="24.3" cy="24.4" rx="2.4" ry="2.2" fill="${eye}" stroke="#0f172a" stroke-width="0.6"/><ellipse cx="39.7" cy="24.4" rx="2.4" ry="2.2" fill="${eye}" stroke="#0f172a" stroke-width="0.6"/><circle cx="23.8" cy="23.8" r="0.85" fill="#fff"/><circle cx="39.2" cy="23.8" r="0.85" fill="#fff"/></g>`
        }
        <path d="M 15 18.8 C 14.8 8 22.4 2.8 32 2.8 C 41.6 2.8 49.2 8 49 18.8 Z" fill="${sec}" stroke="#1e293b" stroke-width="1.1"/>
        <path d="M 15 18.8 C 14.8 8 22.4 2.8 32 2.8 C 41.6 2.8 49.2 8 49 18.8 Z" fill="url(#${uid}-s)"/>
        <path d="M 14.6 17.6 H 49.4" stroke="#f8fafc" stroke-width="2.1" stroke-linecap="round"/>
        <rect x="30.4" y="17.2" width="3.2" height="5.2" rx="1.2" fill="${sec}" stroke="#334155" stroke-width="0.6"/>
        <path d="M 15.8 16.8 C 7.6 14 2.6 7.8 4 0.8 C 9.4 4.8 13 9.2 16.2 12.2 Z" fill="#f8fafc" stroke="#334155" stroke-width="0.95" stroke-linejoin="round"/>
        <path d="M 48.2 16.8 C 56.4 14 61.4 7.8 60 0.8 C 54.6 4.8 51 9.2 47.8 12.2 Z" fill="#f8fafc" stroke="#334155" stroke-width="0.95" stroke-linejoin="round"/>
        <path d="M 6.8 6.4 L 14 12.6 M 5.8 10 L 13.8 14.8 M 57.2 6.4 L 50 12.6 M 58.2 10 L 50.2 14.8" stroke="#94a3b8" stroke-width="0.85"/>
        <path d="M 44 38.2 C 48.2 38.4 51.4 40.8 53.2 44.8 L 49 47.6 L 44.2 43.2 Z" fill="${sec}" stroke="#0f172a" stroke-width="0.9" stroke-linejoin="round"/>
        <g transform="translate(47.2, 27.5)">
          <rect x="5.4" y="9.6" width="3.2" height="15" rx="1.4" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
          <rect x="0.4" y="1" width="13.2" height="9.6" rx="2" fill="${sec}" stroke="#1e293b" stroke-width="1.05"/>
          <rect x="0.4" y="1" width="13.2" height="9.6" rx="2" fill="url(#${uid}-s)"/>
          <rect x="2" y="2.6" width="10" height="6.4" rx="0.9" fill="none" stroke="#475569" stroke-width="0.65" opacity="0.75"/>
          <rect x="3.8" y="15.2" width="6.4" height="4.4" rx="2" fill="#f3c6a5" stroke="#78350f" stroke-width="0.75"/>
        </g>`;
    }

    if (species === "hulk") {
      return `
        <defs>
          <linearGradient id="${uid}-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bef264" stop-opacity="0.28"/><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#052e16" stop-opacity="0.38"/></linearGradient>
          <linearGradient id="${uid}-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a78bfa" stop-opacity="0.25"/><stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.45"/></linearGradient>
        </defs>
        <path d="M 14 34 C 7 34.5 4.2 40 4.2 47 C 4.2 52 8.4 55.2 13.8 54.4 C 15.8 54 17 50.8 17 45 Z" fill="${p}" stroke="#14532d" stroke-width="1.15"/>
        <path d="M 50 34 C 57 34.5 59.8 40 59.8 47 C 59.8 52 55.6 55.2 50.2 54.4 C 48.2 54 47 50.8 47 45 Z" fill="${p}" stroke="#14532d" stroke-width="1.15"/>
        <path d="M 6.5 47.6 H 13.8 M 50.2 47.6 H 57.5" stroke="${sec}" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>
        <path d="M 8 50.5 V 53.5 M 10.6 50.5 V 53.8 M 13 50.5 V 53.2 M 51 50.5 V 53.2 M 53.4 50.5 V 53.8 M 56 50.5 V 53.5" stroke="#14532d" stroke-width="0.8" stroke-linecap="round" opacity="0.65"/>
        <path d="M 11.5 34.5 Q 32 28.5 52.5 34.5 L 49.4 50.5 H 14.6 Z" fill="${p}" stroke="#14532d" stroke-width="1.15"/>
        <path d="M 11.5 34.5 Q 32 28.5 52.5 34.5 L 49.4 50.5 H 14.6 Z" fill="url(#${uid}-s)"/>
        <path d="M 18 39.8 Q 25 43.2 31.8 40.2 Q 39 43.2 46 39.8" fill="none" stroke="${sec}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 32 36 V 47.5 M 25.5 44 H 38.5 M 26.5 47 H 37.5" stroke="${sec}" stroke-width="1" stroke-linecap="round" opacity="0.8"/>
        <path d="M 14.6 46.8 H 49.4 V 55.4 L 46.2 53.5 L 43 56.2 L 38.8 54 L 35 55.8 L 32 52.6 L 29 55.8 L 25.2 54 L 21 56.2 L 17.8 53.5 L 14.6 55.4 Z" fill="${acc}" stroke="#2e1065" stroke-width="1.05" stroke-linejoin="round"/>
        <path d="M 14.6 46.8 H 49.4 V 55.4 L 46.2 53.5 L 43 56.2 L 38.8 54 L 35 55.8 L 32 52.6 L 29 55.8 L 25.2 54 L 21 56.2 L 17.8 53.5 L 14.6 55.4 Z" fill="url(#${uid}-p)"/>
        <path d="M 17 55.2 H 29 V 60.5 C 29 62.2 26.8 62.6 22.8 62.6 C 18.6 62.6 15.8 62 15.8 60 Z" fill="${p}" stroke="#14532d" stroke-width="1.05"/>
        <path d="M 47 55.2 H 35 V 60.5 C 35 62.2 37.2 62.6 41.2 62.6 C 45.4 62.6 48.2 62 48.2 60 Z" fill="${p}" stroke="#14532d" stroke-width="1.05"/>
        <path d="M 14 14.5 C 14 7.5 21.6 5 32 5 C 42.4 5 50 7.5 50 14.5 V 28.5 C 50 35 42.4 37.4 32 37.4 C 21.6 37.4 14 35 14 28.5 Z" fill="${p}" stroke="#14532d" stroke-width="1.15"/>
        <path d="M 14 14.5 C 14 7.5 21.6 5 32 5 C 42.4 5 50 7.5 50 14.5 V 28.5 C 50 35 42.4 37.4 32 37.4 C 21.6 37.4 14 35 14 28.5 Z" fill="url(#${uid}-s)"/>
        <path d="M 12.6 19.5 C 12 8.2 19.2 3.2 32 3.2 C 44.8 3.2 52 8.2 51.4 19.5 L 48.2 14.5 L 45.2 17.8 L 41 12.8 L 36.6 16.5 L 32 12 L 27.6 16.5 L 22.8 12.8 L 18.8 17.8 L 15.8 14.5 Z" fill="#0f172a" stroke="#020617" stroke-width="0.9" stroke-linejoin="round"/>
        ${
          blink
            ? `<path d="M 19.5 22.8 L 28.2 24.4 M 44.5 22.8 L 35.8 24.4" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>`
            : `<g transform="translate(${(ox * 0.3).toFixed(2)},${(oy * 0.25).toFixed(2)})"><ellipse cx="23.8" cy="22.8" rx="3.3" ry="2.4" fill="${eye}" stroke="#0f172a" stroke-width="0.9"/><ellipse cx="40.2" cy="22.8" rx="3.3" ry="2.4" fill="${eye}" stroke="#0f172a" stroke-width="0.9"/><circle cx="24.4" cy="22.9" r="1.2" fill="#0f172a"/><circle cx="39.6" cy="22.9" r="1.2" fill="#0f172a"/></g>`
        }
        <path d="M 17.8 18.8 L 29.2 21.8 M 46.2 18.8 L 34.8 21.8" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="21.5" y="28" width="21" height="5.2" rx="2.2" fill="#f8fafc" stroke="#14532d" stroke-width="1.05"/>
        <path d="M 21.5 30.6 H 42.5 M 26.8 28 V 33.2 M 32 28 V 33.2 M 37.2 28 V 33.2" stroke="#94a3b8" stroke-width="0.7"/>`;
    }

    if (species === "panther") {
      const fangs = [
        [19.8, 37.5, -24], [23, 39.2, -16], [26.1, 40.3, -9], [29.1, 41, -4], [32, 41.2, 0],
        [34.9, 41, 4], [37.9, 40.3, 9], [41, 39.2, 16], [44.2, 37.5, 24],
      ].map(([x, y, rot]) => `<polygon points="-1.3,-1.8 1.3,-1.8 0,3.2" fill="${acc}" stroke="#451a03" stroke-width="0.55" transform="translate(${x},${y}) rotate(${rot})"/>`).join("");
      return `
        <defs>
          <linearGradient id="${uid}-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef9c3" stop-opacity="0.48"/><stop offset="48%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#422006" stop-opacity="0.46"/></linearGradient>
        </defs>
        <path d="M 14.5 16.5 L 18 0.8 L 26.8 11.4 Z" fill="${p}" stroke="#422006" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M 49.5 16.5 L 46 0.8 L 37.2 11.4 Z" fill="${p}" stroke="#422006" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M 16.8 13.8 L 19.2 4.6 L 24 10.6 Z M 47.2 13.8 L 44.8 4.6 L 40 10.6 Z" fill="${sec}"/>
        <path d="M 16.5 36.8 C 12.2 38 11 43.2 11.5 49.5 C 12 52 15.5 52.8 17.5 50.6 L 19.5 41 Z" fill="${p}" stroke="#422006" stroke-width="1"/>
        <path d="M 47.5 36.8 C 51.8 38 53 43.2 52.5 49.5 C 52 52 48.5 52.8 46.5 50.6 L 44.5 41 Z" fill="${p}" stroke="#422006" stroke-width="1"/>
        <path d="M 12.4 51.2 L 11.6 54.4 M 14.2 51.8 L 13.8 54.8 M 51.6 51.2 L 52.4 54.4 M 49.8 51.8 L 50.2 54.8" stroke="${acc}" stroke-width="1.1" stroke-linecap="round"/>
        <rect x="19.4" y="49" width="10.2" height="10.5" rx="3.8" fill="${p}" stroke="#422006" stroke-width="1"/>
        <rect x="34.4" y="49" width="10.2" height="10.5" rx="3.8" fill="${p}" stroke="#422006" stroke-width="1"/>
        <path d="M 18.6 55.2 H 29.8 V 60 C 29.8 61.8 27.6 62.4 24 62.4 C 20 62.4 17.6 61.8 17.6 60 Z" fill="${sec}" stroke="#422006" stroke-width="0.9"/>
        <path d="M 45.4 55.2 H 34.2 V 60 C 34.2 61.8 36.4 62.4 40 62.4 C 44 62.4 46.4 61.8 46.4 60 Z" fill="${sec}" stroke="#422006" stroke-width="0.9"/>
        <path d="M 16.5 36.2 Q 32 33.4 47.5 36.2 L 45.4 52.4 Q 32 54.8 18.6 52.4 Z" fill="${p}" stroke="#422006" stroke-width="1.1"/>
        <path d="M 16.5 36.2 Q 32 33.4 47.5 36.2 L 45.4 52.4 Q 32 54.8 18.6 52.4 Z" fill="url(#${uid}-g)"/>
        <path d="M 22 43.2 L 28.5 46.4 H 35.5 L 42 43.2 M 23.2 47.8 L 28.8 50 H 35.2 L 40.8 47.8" fill="none" stroke="${sec}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 17.6 36.2 Q 32 43.4 46.4 36.2" fill="none" stroke="#1c1204" stroke-width="3.8" stroke-linecap="round"/>
        ${fangs}
        <path d="M 32 4.8 C 43.6 4.8 50.6 11.8 50.2 21.6 C 49.8 29.8 42 38.6 32 38.8 C 22 38.6 14.2 29.8 13.8 21.6 C 13.4 11.8 20.4 4.8 32 4.8 Z" fill="${p}" stroke="#422006" stroke-width="1.2"/>
        <path d="M 32 4.8 C 43.6 4.8 50.6 11.8 50.2 21.6 C 49.8 29.8 42 38.6 32 38.8 C 22 38.6 14.2 29.8 13.8 21.6 C 13.4 11.8 20.4 4.8 32 4.8 Z" fill="url(#${uid}-g)"/>
        <path d="M 22 12 L 32 16.5 L 42 12 M 26.5 8.8 L 32 12.2 L 37.5 8.8" fill="none" stroke="${sec}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 26.8 L 22.8 28.2 L 26.5 32.8 M 47.8 26.8 L 41.2 28.2 L 37.5 32.8" fill="none" stroke="${sec}" stroke-width="1.3" stroke-linecap="round"/>
        <polygon points="32,27.8 34.4,29.6 32,31.2 29.6,29.6" fill="#291a04" opacity="0.85"/>
        <ellipse cx="25.2" cy="10.2" rx="5.8" ry="2.2" fill="#fff" opacity="0.32" transform="rotate(-18 25.2 10.2)"/>
        ${
          blink
            ? `<path d="M 18.2 22.2 H 28 M 36 22.2 H 45.8" stroke="${eye}" stroke-width="2.1" stroke-linecap="round"/>`
            : `<g transform="translate(${(ox * 0.4).toFixed(2)},${(oy * 0.3).toFixed(2)})"><path d="M 17.4 18.2 Q 24 19.6 29.2 23.4 Q 23.4 25.6 18.2 22.6 Z" fill="${eye}" stroke="#1c1917" stroke-width="1.35" stroke-linejoin="round"/><path d="M 46.6 18.2 Q 40 19.6 34.8 23.4 Q 40.6 25.6 45.8 22.6 Z" fill="${eye}" stroke="#1c1917" stroke-width="1.35" stroke-linejoin="round"/></g>`
        }`;
    }

    if (species === "doom") {
      const rivets = [
        [22.4, 15.6], [27.2, 14.2], [36.8, 14.2], [41.6, 15.6],
        [20.8, 25.4], [43.2, 25.4], [23.8, 31.8], [40.2, 31.8],
      ].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.95" fill="#334155" stroke="#f8fafc" stroke-width="0.35" opacity="0.9"/>`).join("");
      return `
        <defs>
          <linearGradient id="${uid}-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399" stop-opacity="0.22"/><stop offset="52%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#02140b" stop-opacity="0.62"/></linearGradient>
          <linearGradient id="${uid}-s" x1="0" y1="0" x2="0.85" y2="1"><stop offset="0%" stop-color="#f8fafc" stop-opacity="0.58"/><stop offset="50%" stop-color="#94a3b8" stop-opacity="0.12"/><stop offset="100%" stop-color="#1e293b" stop-opacity="0.48"/></linearGradient>
          <radialGradient id="${uid}-m" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#dcfce7"/><stop offset="45%" stop-color="${eye}" stop-opacity="0.88"/><stop offset="100%" stop-color="${eye}" stop-opacity="0"/></radialGradient>
        </defs>
        <path d="M 13.5 34 H 50.5 L 56.5 60.8 Q 32 65.4 7.5 60.8 Z" fill="${p}" stroke="#042214" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M 13.5 34 H 50.5 L 56.5 60.8 Q 32 65.4 7.5 60.8 Z" fill="url(#${uid}-c)"/>
        <path d="M 16.5 36.5 L 12 60 M 47.5 36.5 L 52 60" stroke="#021a0e" stroke-width="1.15" opacity="0.45"/>
        <rect x="18.4" y="36.2" width="27.2" height="20.4" rx="5" fill="${sec}" stroke="#0f172a" stroke-width="1"/>
        <rect x="18.4" y="36.2" width="27.2" height="20.4" rx="5" fill="url(#${uid}-s)"/>
        <rect x="19.4" y="55" width="10.2" height="7.2" rx="3" fill="${sec}" stroke="#0f172a" stroke-width="0.95"/>
        <rect x="34.4" y="55" width="10.2" height="7.2" rx="3" fill="${sec}" stroke="#0f172a" stroke-width="0.95"/>
        <path d="M 19.4 58.6 H 29.6 M 34.4 58.6 H 44.6" stroke="#334155" stroke-width="1.1"/>
        <path d="M 22.8 36.2 H 41.2 L 42.4 56.5 Q 32 58.5 21.6 56.5 Z" fill="${p}" stroke="#042214" stroke-width="1"/>
        <path d="M 22.8 36.2 H 41.2 L 42.4 56.5 Q 32 58.5 21.6 56.5 Z" fill="url(#${uid}-c)"/>
        <rect x="21.2" y="48" width="21.6" height="3.2" rx="0.9" fill="#3f2706" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="28.2" y="47.2" width="7.6" height="4.8" rx="1" fill="${acc}" stroke="#451a03" stroke-width="0.75"/>
        <rect x="30.1" y="48.6" width="3.8" height="2" rx="0.4" fill="#3f2706"/>
        <path d="M 11.4 38.4 Q 15 33.4 22.2 35.8 L 20.6 42.2 L 11.4 42 Z" fill="${sec}" stroke="#0f172a" stroke-width="1"/>
        <path d="M 52.6 38.4 Q 49 33.4 41.8 35.8 L 43.4 42.2 L 52.6 42 Z" fill="${sec}" stroke="#0f172a" stroke-width="1"/>
        <rect x="9.8" y="42" width="7.2" height="12.4" rx="3.2" fill="${sec}" stroke="#0f172a" stroke-width="0.95"/>
        <rect x="47" y="42" width="7.2" height="12.4" rx="3.2" fill="${sec}" stroke="#0f172a" stroke-width="0.95"/>
        <path d="M 10.2 49.4 H 16.8 M 47.2 49.4 H 53.8" stroke="#475569" stroke-width="0.85"/>
        <path d="M 21.8 38.8 Q 32 42.4 42.2 38.8" fill="none" stroke="${acc}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3.2 1.4"/>
        <circle cx="21.4" cy="38.8" r="4.2" fill="${acc}" stroke="#451a03" stroke-width="0.95"/><circle cx="21.4" cy="38.8" r="2.1" fill="none" stroke="#fef08a" stroke-width="0.8" opacity="0.85"/>
        <circle cx="42.6" cy="38.8" r="4.2" fill="${acc}" stroke="#451a03" stroke-width="0.95"/><circle cx="42.6" cy="38.8" r="2.1" fill="none" stroke="#fef08a" stroke-width="0.8" opacity="0.85"/>
        <path d="M 10.6 35.4 C 9.2 13.8 18.8 2 32 1.8 C 45.2 2 54.8 13.8 53.4 35.4 Q 32 39.8 10.6 35.4 Z" fill="${p}" stroke="#042214" stroke-width="1.2"/>
        <path d="M 10.6 35.4 C 9.2 13.8 18.8 2 32 1.8 C 45.2 2 54.8 13.8 53.4 35.4 Q 32 39.8 10.6 35.4 Z" fill="url(#${uid}-c)"/>
        <path d="M 16.4 33.4 C 15.6 15.8 21.8 8.2 32 8.2 C 42.2 8.2 48.4 15.8 47.6 33.4 Q 32 36.6 16.4 33.4 Z" fill="#060c08"/>
        <path d="M 20.6 14.2 Q 32 11.4 43.4 14.2 L 45 25.4 L 41.2 33.6 Q 32 36 22.8 33.6 L 19 25.4 Z" fill="${sec}" stroke="#0f172a" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M 20.6 14.2 Q 32 11.4 43.4 14.2 L 45 25.4 L 41.2 33.6 Q 32 36 22.8 33.6 L 19 25.4 Z" fill="url(#${uid}-s)"/>
        <path d="M 20.2 19.2 L 32 21.4 L 43.8 19.2" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
        ${rivets}
        <rect x="24.4" y="26.6" width="15.2" height="5.2" rx="1.6" fill="#1e293b" stroke="#0f172a" stroke-width="0.8"/>
        <path d="M 27 26.8 V 31.6 M 29.5 26.8 V 31.6 M 32 26.8 V 31.6 M 34.5 26.8 V 31.6 M 37 26.8 V 31.6" stroke="${sec}" stroke-width="1.05"/>
        ${
          blink
            ? `<path d="M 22.6 22.2 H 29.2 M 34.8 22.2 H 41.4" stroke="${eye}" stroke-width="1.8" stroke-linecap="round"/>`
            : `<g><path d="M 21.8 19.8 L 30.2 21.6 L 28.8 24.4 L 22.2 23.2 Z" fill="#09110c"/><path d="M 42.2 19.8 L 33.8 21.6 L 35.2 24.4 L 41.8 23.2 Z" fill="#09110c"/><circle cx="26" cy="22.2" r="3.6" fill="url(#${uid}-m)" opacity="0.78"/><circle cx="38" cy="22.2" r="3.6" fill="url(#${uid}-m)" opacity="0.78"/><g transform="translate(${(ox * 0.3).toFixed(2)},${(oy * 0.25).toFixed(2)})"><path d="M 23.4 21.2 L 28.8 22.2 L 27.8 23.5 L 23.6 22.8 Z" fill="${eye}"/><path d="M 40.6 21.2 L 35.2 22.2 L 36.2 23.5 L 40.4 22.8 Z" fill="${eye}"/></g></g>`
        }
        <ellipse cx="23.2" cy="7.2" rx="6.2" ry="2.2" fill="#fff" opacity="0.14" transform="rotate(-18 23.2 7.2)"/>`;
    }

    // Classic cute animal pets scaled 2× from 32×37 vector space
    if (species === "dog") {
      return `<g transform="scale(2)"><path d="M 23 23 Q 28 20 26 26" fill="none" stroke="${p}" stroke-width="3.2" stroke-linecap="round"/><rect x="8" y="17.5" width="16" height="11.5" rx="6" fill="${p}"/><ellipse cx="16" cy="23.5" rx="5.2" ry="4.6" fill="${sec}"/><ellipse cx="11.2" cy="29.2" rx="2.7" ry="1.9" fill="${sec}"/><ellipse cx="20.8" cy="29.2" rx="2.7" ry="1.9" fill="${sec}"/><ellipse cx="6.2" cy="12" rx="3" ry="5.8" fill="${p}" transform="rotate(-14 6.2 12)"/><ellipse cx="25.8" cy="12" rx="3" ry="5.8" fill="${p}" transform="rotate(14 25.8 12)"/><rect x="6.8" y="3" width="18.4" height="16" rx="8.5" fill="${p}"/><ellipse cx="16" cy="14.8" rx="4.8" ry="3.2" fill="${sec}"/><ellipse cx="16" cy="13.5" rx="1.9" ry="1.2" fill="#1f2937"/><ellipse cx="16" cy="16.1" rx="1.2" ry="1.5" fill="${acc}"/>${roundEyes(10.6, 4.2)}</g>`;
    }
    if (species === "fox") {
      return `<g transform="scale(2)"><path d="M 22 24 Q 30 20 26 15" fill="none" stroke="${p}" stroke-width="4.4" stroke-linecap="round"/><circle cx="26.5" cy="15.2" r="2.2" fill="${sec}"/><path d="M 6.5 9 L 8.5 0.5 L 13 6.5 Z M 25.5 9 L 23.5 0.5 L 19 6.5 Z" fill="${p}"/><path d="M 8 7.5 L 9 2.5 L 11.8 6.4 Z M 24 7.5 L 23 2.5 L 20.2 6.4 Z" fill="${sec}"/><rect x="8.2" y="17.5" width="15.6" height="11.5" rx="5.8" fill="${p}"/><ellipse cx="16" cy="23.6" rx="5" ry="4.6" fill="${sec}"/><ellipse cx="11.2" cy="29.2" rx="2.5" ry="1.9" fill="#1f2937"/><ellipse cx="20.8" cy="29.2" rx="2.5" ry="1.9" fill="#1f2937"/><rect x="6.4" y="3.8" width="19.2" height="15.2" rx="8" fill="${p}"/><path d="M 6.6 12.2 Q 16 10.5 25.4 12.2 Q 23.2 19 16 19 Q 8.8 19 6.6 12.2 Z" fill="${sec}"/><ellipse cx="16" cy="14.1" rx="1.6" ry="1.1" fill="#1f2937"/>${roundEyes(10.6, 4.3)}</g>`;
    }
    return `<g transform="scale(2)"><path d="M 23 24 Q 29 20 26 15" fill="none" stroke="${p}" stroke-width="3.2" stroke-linecap="round"/><path d="M 6.8 9 L 8.2 1.2 L 13 6.2 Z M 25.2 9 L 23.8 1.2 L 19 6.2 Z" fill="${p}"/><path d="M 8.2 7.8 L 9 3.2 L 11.8 6.4 Z M 23.8 7.8 L 23 3.2 L 20.2 6.4 Z" fill="${sec}"/><rect x="8" y="17.6" width="16" height="11.4" rx="6" fill="${p}"/><ellipse cx="16" cy="23.6" rx="5.2" ry="4.6" fill="${sec}"/><ellipse cx="11.2" cy="29.2" rx="2.5" ry="1.8" fill="${sec}"/><ellipse cx="20.8" cy="29.2" rx="2.5" ry="1.8" fill="${sec}"/><rect x="6.4" y="3.4" width="19.2" height="15.6" rx="8.4" fill="${p}"/><circle cx="10" cy="14.8" r="1.8" fill="${acc}" opacity="0.4"/><circle cx="22" cy="14.8" r="1.8" fill="${acc}" opacity="0.4"/><ellipse cx="16" cy="14.2" rx="1.4" ry="1" fill="${acc}"/><path d="M 14.5 15.6 Q 16 17 17.5 15.6" fill="none" stroke="#1f2937" stroke-width="0.9" stroke-linecap="round"/>${roundEyes(10.8, 4.3)}</g>`;
  }

  function renderPixelBody(species, p, sec, eye, acc, blink) {
    const tpl = PIXELS_16[species] || PIXELS_16.cat;
    const palette = {
      ".": null,
      "1": p,
      "2": sec,
      "3": blink ? p : eye,
      "4": acc,
      "5": "#1f2937",
      "6": "#f3c6a5",
      "7": "#f8fafc",
      "8": "#facc15",
      "9": "#0f172a",
      a: "#78350f",
      b: "#38bdf8",
      c: "#dc2626",
      e: "#4ade80",
    };
    const rects = [];
    for (let y = 0; y < tpl.length; y++) {
      const row = tpl[y];
      let x = 0;
      while (x < row.length) {
        const fill = palette[row[x]] || null;
        if (!fill) { x++; continue; }
        let end = x + 1;
        while (end < row.length && palette[row[end]] === fill) end++;
        rects.push(`<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="${fill}"/>`);
        x = end;
      }
    }
    return rects.join("");
  }

  function buildAccessory(accessory, smooth) {
    const rx = smooth ? 0.4 : 0;
    switch (accessory) {
      case "crown":
        return `<rect x="5" y="-2" width="1" height="2" rx="${rx}" fill="#ffd32a"/><rect x="7" y="-2" width="2" height="2" rx="${rx}" fill="#ffd32a"/><rect x="10" y="-2" width="1" height="2" rx="${rx}" fill="#ffd32a"/><rect x="5" y="-1" width="6" height="1" rx="${rx}" fill="#ffd32a"/><rect x="5" y="0" width="6" height="1" rx="${rx}" fill="#f59e0b"/><rect x="7" y="0" width="2" height="1" rx="${rx}" fill="#ff4757"/>`;
      case "halo":
        return `<rect x="5" y="-3" width="6" height="1" rx="${rx}" fill="#fde047"/><rect x="4" y="-2" width="1" height="1" rx="${rx}" fill="#facc15"/><rect x="11" y="-2" width="1" height="1" rx="${rx}" fill="#facc15"/><rect x="5" y="-1" width="6" height="1" rx="${rx}" fill="#fef08a" opacity="0.85"/>`;
      case "headphones":
        return `<rect x="4" y="0" width="8" height="1" rx="${rx}" fill="#94a3b8"/><rect x="3" y="1" width="1" height="3" rx="${rx}" fill="#94a3b8"/><rect x="12" y="1" width="1" height="3" rx="${rx}" fill="#94a3b8"/><rect x="1" y="4" width="2" height="3" rx="${rx}" fill="#38bdf8"/><rect x="13" y="4" width="2" height="3" rx="${rx}" fill="#38bdf8"/>`;
      case "shades":
        return `<rect x="3" y="5" width="4" height="2" rx="${rx}" fill="#0f172a"/><rect x="7" y="5" width="2" height="1" rx="${rx}" fill="#334155"/><rect x="9" y="5" width="4" height="2" rx="${rx}" fill="#0f172a"/><rect x="4" y="5" width="1" height="1" rx="${rx}" fill="#38bdf8"/><rect x="10" y="5" width="1" height="1" rx="${rx}" fill="#38bdf8"/>`;
      case "bow":
        return `<rect x="10" y="-1" width="2" height="2" rx="${rx}" fill="#f472b6"/><rect x="12" y="0" width="1" height="1" rx="${rx}" fill="#be185d"/><rect x="13" y="-1" width="2" height="2" rx="${rx}" fill="#f472b6"/>`;
      case "scarf":
        return `<rect x="3" y="8" width="10" height="1" rx="${rx}" fill="#ef4444"/><rect x="4" y="9" width="8" height="1" rx="${rx}" fill="#dc2626"/><rect x="10" y="9" width="2" height="3" rx="${rx}" fill="#ef4444"/><rect x="10" y="11" width="2" height="1" rx="${rx}" fill="#fca5a5"/>`;
      case "hat":
        return `<rect x="7" y="-3" width="2" height="1" rx="${rx}" fill="#6366f1"/><rect x="6" y="-2" width="4" height="1" rx="${rx}" fill="#6366f1"/><rect x="5" y="-1" width="6" height="1" rx="${rx}" fill="#fde047"/><rect x="4" y="0" width="8" height="1" rx="${rx}" fill="#4f46e5"/>`;
      default:
        return "";
    }
  }

  function renderSvg({ species, style = "smooth", coat, belly, eyes, accent, accessory = "none", size = 120, tilt = 0, gx = 0, gy = 0, blink = false }) {
    const def = ROSTER.find((c) => c.id === species) || ROSTER[0];
    const cCoat = coat || def.coat;
    const cBelly = belly || def.belly;
    const cEyes = eyes || def.eyes;
    const cAccent = accent || def.accent;
    const isSmooth = style !== "pixel";
    const uid = `ap${++uidCounter}`;
    const accSvg = buildAccessory(accessory, isSmooth);
    const wrapStyle = `transform:rotate(${tilt}deg);transition:transform 200ms cubic-bezier(.22,1,.36,1);overflow:visible`;

    if (isSmooth) {
      return `<svg width="${size}" height="${size}" viewBox="0 -12 64 76" shape-rendering="geometricPrecision" role="img" aria-label="${def.label} companion" style="${wrapStyle}">${renderSmoothBody(def.id, cCoat, cBelly, cEyes, cAccent, blink, gx, gy, uid)}<g transform="scale(4)">${accSvg}</g></svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 -3 16 19" shape-rendering="crispEdges" role="img" aria-label="${def.label} pixel companion" style="${wrapStyle}">${renderPixelBody(def.id, cCoat, cBelly, cEyes, cAccent, blink)}${accSvg}</svg>`;
  }

  window.AURA_PETS = {
    roster: ROSTER,
    get: (id) => ROSTER.find((c) => c.id === id) || ROSTER[0],
    renderSvg,
  };
})();
