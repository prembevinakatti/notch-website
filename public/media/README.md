# Media Replacement Slots

This landing page renders 100% live code visuals (CSS/SVG/Canvas/Three.js) out of the box so it runs immediately with zero broken media.

When you have real screen recordings or captures, drop them into these paths:

- `public/media/hero-demo.mp4` — Optional looping hero background/demo clip (H.264/MP4, muted, 1080p, < 6 MB)
- `public/media/screenshots/notch-overview.webp` — Open notch overview capture
- `public/media/screenshots/copilot-hud.webp` — Live Meeting Copilot under-camera HUD
- `public/media/screenshots/mac-dock.webp` — Floating dock overlay
- `public/media/screenshots/switcher.webp` — Alt+Tab window switcher
- `public/media/screenshots/widgets.webp` — Desktop widgets layout

Set `MEDIA_SLOTS` flags inside `src/lib/constants.ts` to enable them once placed.
