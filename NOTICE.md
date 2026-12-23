# Legal Notices, Attribution & License Compliance

## 1. Software License (GNU GPL v3.0)

**NanoNotch** (public releases & website: `https://github.com/prembevinakatti/notch-website`) is distributed under the **GNU General Public License v3.0 (GPL-3.0)** ([`LICENSE`](LICENSE)).

In accordance with GPL-3.0 terms, any distribution of this codebase or compiled binaries:

1. Retains the GNU GPL v3.0 license (`LICENSE`) and these attribution notices;
2. Documents significant modifications and their dates; and
3. Provides access to corresponding source code under GPL-3.0 terms (to request corresponding source code for a distributed binary release, open an issue at `https://github.com/prembevinakatti/notch-website/issues`).

---

## 2. Attribution & Modification Log

- **Base Windows Notch Architecture**: Derived from open-source GPL-3.0 (`L4-Windows-NotchBar` by `Linux5Real`) and MIT (`NotchDrop` corner curvature proportions by `Lakr233` in `src/notch/geometry.ts`).

### Modification Record (`2026-12-04` – `2026-12-23`)

- **Product identity & UX (`2026-12-04` – `2026-12-06`)**: Rebranded as **AuraNotch**, later renamed **NanoNotch** (`2026-12-23`); added custom iconography (`src-tauri/icons/`), Dark/Light/System theme tokens, English/German localization, and per-user Windows autostart.
- **Notch Eyes & Companions (`2026-12-06` – `2026-12-23`)**: Added 15 animated cursor-tracking Notch Eyes, classic & hero-inspired companions with Smooth vector and 16×16 Pixel render styles, accessories, and a built-in 16×16 Pixel Editor (v1.1 Pro).
- **Media, Productivity & Controls**: Added synced live karaoke lyrics (`LRCLIB`, free in `v1.0.0`), per-app Windows audio mixer, Control Center, Focus Line Mode, Privacy Dots, Presentation Mode, Notifications, System/Gaming FPS telemetry, and Weather.
- **Incremental Release Waves (`2026-12-23`)**: Added compile-time release stage gating (`v1.0` / `v1.1` / `v1.2`) across frontend and Rust (`src/release.ts`, `src-tauri/src/release.rs`), keeping future overlays (Mac Dock, Window Switcher, Desktop Widgets, RGB Aura, Live Copilot, Teleprompter, Ask AI, Vault, Network, GitHub, Trading, Usage, Discord) cleanly staged for `v1.1.0` and `v1.2.0`.
- **Signed Auto-Updates & Public Distribution (`2026-12-23`)**: Configured Tauri signed updater (`latest.json`) and changelog hosting on `https://github.com/prembevinakatti/notch-website`.
- **Privacy Policy**: Added [`PRIVACY.md`](PRIVACY.md) documenting local storage and optional network requests.

---

## 3. Third-Party Packages & Trademarks

- Rust crates (`src-tauri/Cargo.toml`) and npm dependencies (`package.json`) remain under their respective open-source licenses.
- Windows, Microsoft Edge, and Windows Hello are trademarks of Microsoft Corporation. Optional integrations (Discord, Spotify, GitHub, Claude, OpenAI, Gemini, Cursor, Grok, Trading 212) belong to their respective owners and are not affiliated with NanoNotch.
- Note: Existing internal app identifier (`app.auranotch.desktop`) and legacy backend service slugs remain unchanged for backward compatibility with local settings and Credential Manager entries.
