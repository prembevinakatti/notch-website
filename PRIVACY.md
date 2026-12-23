# Privacy Policy — NanoNotch

**Last updated:** December 23, 2026

NanoNotch is a **local-first** Windows desktop utility. There are **no ads**, **no analytics**, **no tracking SDKs**, and **no NanoNotch cloud account** required to use `v1.0.0`.

---

## 1. Data Stored Locally on Your PC

The following data stays strictly on your device inside Windows app storage / WebView2 storage:

- Preferences (language, theme, monitor position, notch size, tool order, companion customization)
- Notes, tasks/todos, timer presets, and clipboard history *(auto-blurred in Presentation Mode)*
- Optional saved files dragged onto the Shelf
- API keys or tokens *(optional features in v1.1/v1.2)* — stored natively in **Windows Credential Manager**, never exposed to the frontend WebView
- Password & 2FA Vault *(v1.2 Pro)* — encrypted locally with **AES-GCM** and Windows DPAPI / optional Windows Hello

You can delete all local data anytime by clearing items inside the app, removing credentials under **Windows Control Panel → Credential Manager**, and uninstalling NanoNotch.

---

## 2. Network Requests Made by NanoNotch

NanoNotch only contacts external services when the corresponding feature is active:

| Feature | Service Contacted | Data Sent | Control |
| :--- | :--- | :--- | :--- |
| **In-app Updates** | GitHub Releases (`prembevinakatti/notch-website`) | Anonymous HTTP GET for `latest.json` & `changelog.json` (no user or device IDs) | Can be disabled in **Settings → General → Updates** |
| **Live Song Lyrics** | LRCLIB (`lrclib.net`) | Current track title, artist, album, and duration from Windows SMTC | Toggle in **Settings → Display** or **Now Playing → Lyrics** |
| **Weather** | Open-Meteo / IP geolocation | Approximate location from IP (auto mode) or city coordinates you choose | Manual location override in **Settings → General → Weather** |
| **Optional v1.1 Tools** *(when released)* | Currency / Translation APIs | Amount/currency codes or text you explicitly submit | Only runs on user action |
| **Optional v1.2 Integrations** *(when released & enabled)* | GitHub, Trading 212, AI providers (Groq, OpenAI, Anthropic, OpenRouter, or local Ollama), local Discord RPC | Prompts, usernames, or requests you explicitly trigger using your own API keys | Opt-in only; Ollama runs 100% offline |
| **Pro License Verification** *(v1.1+ Pro only)* | NanoNotch license worker (Cloudflare Workers) + Polar.sh / Dodo Payments | Your license key, device label, and a one-way **SHA-256 hash** of Windows `MachineGuid` (used to bind seats and sign a 30-day offline receipt) | Only when you click **Activate** / **Refresh** / **Deactivate** |

---

## 3. Audio, Screen Capture & Camera Privacy

- **Privacy Dots:** Read Windows mic/camera/screen-recording active status locally — never record audio or video.
- **Offline OCR** *(v1.1 Pro)*: Uses Windows' built-in local OCR engine (`Windows.Media.Ocr`). No screenshots leave your PC.
- **Live Meeting Copilot** *(v1.2 Pro)*: Audio loopback stays inside a **15-second RAM-only ring buffer** and is never saved to disk. Audio is only transcribed when you trigger capture or enable Auto-VAD, using your chosen speech-to-text provider (including 100% offline local `whisper.cpp` + `Ollama`).

---

## 4. Children's Privacy & Data Retention

NanoNotch does not knowingly collect personal information from anyone. Because NanoNotch operates without user-tracking servers, we retain no telemetry, usage logs, clipboard contents, notes, audio, or screenshots.

---

## 5. Contact & Source Requests

For privacy questions, bug reports, or **GNU GPL v3.0 corresponding source code requests**, open an issue at:
https://github.com/prembevinakatti/notch-website/issues
