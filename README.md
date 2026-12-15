<div align="center">

# Bug Fix My Heart

**An interactive, mobile-first birthday gift web app disguised as a system update that stalls at 99%.**

[![License: MIT](https://img.shields.io/badge/License-MIT-5eead4.svg)](LICENSE)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20FR%20%7C%20AR-38bdf8.svg)](#multilingual--rtl-support)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-4ade80.svg)](#quick-start)

[Quick Start](#quick-start) · [Screenshots](#screenshots) · [Config Cheat Sheet](#config-cheat-sheet-jsconfigjs) · [Private Hosting](#how-to-host-privately)

</div>

---

## Overview

Instead of a plain greeting card, **Bug Fix My Heart** presents a sleek dark-mode OS upgrade for the recipient's birthday (e.g. `v24.0`). At **99%**, a critical conflict triggers a glitch screen and reveals **3 playful bugs** they must patch to unlock the finale:

```mermaid
flowchart LR
  A["OTA Update (Stalls at 99%)"] --> B["Glitch & 3 Bugs Found"]
  B --> C["Bug 01: Memory Quiz"]
  C --> D["Bug 02: Catch Hearts"]
  D --> E["Bug 03: Encrypted Vault"]
  E --> F["100% Finale: Fireworks, Photos & Letter"]
```

---

## Screenshots

| 1. System Update (`AR \| FR \| EN`) | 2. 3 Bugs Detected | 3. Bug 01 — Memory Quiz |
| :---: | :---: | :---: |
| ![System Update](assets/screenshots/screen-1-update.png) | ![3 Bugs Found](assets/screenshots/screen-2-bugs.png) | ![Memory Quiz](assets/screenshots/screen-3-quiz.png) |

| 4. Bug 02 — Heart Catcher | 5. Bug 03 — Vault & Hint | 6. 100% Finale & Slideshow |
| :---: | :---: | :---: |
| ![Catch Hearts](assets/screenshots/screen-4-hearts.png) | ![Encrypted Vault](assets/screenshots/screen-5-vault.png) | ![Finale Screen](assets/screenshots/screen-6-finale.png) |

---

## Features

- **Single-File Personalization:** Every name, age, quiz question, love reason, password, photo path, music track, and letter lives inside `js/config.js`.
- **Multilingual & Native RTL:** Instant `AR | FR | EN` switcher on the first screen, saved in `localStorage`, with automatic `dir="rtl"` for Arabic and `dir="ltr"` for English/French.
- **Zero-Dependency Stack:** Pure HTML, CSS, and Vanilla JS—no build tools or frameworks required.
- **Built-in Audio Engine:** Plays your custom MP3 if configured, or automatically falls back to a gentle Web Audio API chord synth on first tap.
- **Accessible & Motion-Aware:** Respects `prefers-reduced-motion` across animations, typewriter text, and canvas fireworks.

---

## Project Structure

```text
bug-fix-my-heart/
├── index.html                 # App shell & semantic screens
├── css/
│   └── style.css              # Dark glassmorphism UI + logical RTL/LTR styles
├── js/
│   ├── config.js              # All personalizable content & translations
│   └── app.js                 # Game logic, i18n engine, canvas & audio
├── assets/
│   ├── photos/                # Put your photos here (placeholders included)
│   ├── music/                 # Optional background MP3 (.gitkeep included)
│   └── screenshots/           # README UI previews
├── .gitignore
├── LICENSE
└── README.md
```

---

## Quick Start

1. **Clone or download** this repository.
2. **Edit `js/config.js`** with your names (`herName`, `yourName`), `age`, `password`, `photos`, and `text`.
3. **Add your photos** inside `assets/photos/` (ignored by `.gitignore` except `placeholder-*.png`) and optionally add an MP3 in `assets/music/`.
4. **Preview locally** by opening `index.html` or serving the folder:
   ```bash
   npx serve .
   ```

---

## Config Cheat Sheet (`js/config.js`)

You can use `{herName}`, `{yourName}`, and `{age}` inside any string in `CONFIG.text` and they will be interpolated automatically.

| Key | Type | Description |
| --- | --- | --- |
| `herName` | `string` | Recipient's name (default: `"Alex"`). |
| `yourName` | `string` | Your name / letter sign-off (default: `"Sam"`). |
| `age` | `number` | Birthday age / version (e.g. `24` → `v24.0` and `24` hearts). |
| `languages` | `string[]` | Languages shown in the switcher on screen 1 (e.g. `["ar", "fr", "en"]`). |
| `defaultLanguage` | `"en" \| "fr" \| "ar"` | Default language and fallback when a text block is missing. |
| `password` | `string[]` | Accepted answers (case-insensitive; normalizes Arabic & Western digits). |
| `photos` | `string[]` | Plain image paths (e.g. `["assets/photos/placeholder-1.png", ...]`). |
| `music` | `string` | Audio file path (e.g. `"assets/music/song.mp3"`), or `""` for built-in synth. |
| `text[lang].questions` | `array` | 3 quiz objects (`question`, `options`, `correctIndex`, `wrongMessages`, `reaction`). |
| `text[lang].reasons` | `string[]` | 6 short reasons revealed as hearts are caught. |
| `text[lang].passwordPrompt` | `string` | Prompt shown on the vault lock screen. |
| `text[lang].hint` | `string` | Hint unlocked automatically after 2 wrong tries. |
| `text[lang].finaleTitle` | `string` | Main headline on the finale screen. |
| `text[lang].finaleSubtitle` | `string` | Subtitle below the finale headline. |
| `text[lang].changelog` | `array` | 3 `{ tag, text }` items shown in the finale release notes. |
| `text[lang].letter` | `object` | `{ title, paragraphs, signOff }` rendered with a typewriter effect. |

---

## Multilingual & RTL Support

- **Switcher Visibility:** Only the languages listed in `CONFIG.languages` appear in the `AR | FR | EN` bar at the top of the first screen (if only 1 language is listed, the bar hides automatically).
- **Persistence & Fallback:** User selection is stored in `localStorage` (`bfmh_lang`, wrapped in `try/catch`) and applied immediately without reloading. If any block in `CONFIG.text[lang]` is missing, it falls back to `CONFIG.text[CONFIG.defaultLanguage]`.
- **Direction:** `dir="rtl"` is applied **only** when `"ar"` is active; `"en"` and `"fr"` use `dir="ltr"`.

---

## How to Host Privately

- **Search-Engine Opt-Out:** `index.html` includes `<meta name="robots" content="noindex, nofollow" />`.
- **Unlisted Static Hosting:** Deploy the folder to **Cloudflare Pages**, **Vercel**, or an unlisted **GitHub Pages** URL and share the link directly.
- **Optional Encrypted Hosting (`build.js` / StatiCrypt):** If you want the entire HTML/JS bundle encrypted with a passphrase before uploading (so personal text isn't readable in source), you can optionally run an encryption build script (such as a `build.js` or [StatiCrypt](https://github.com/robinmoisson/staticrypt)) to output an encrypted `dist/` folder and deploy `dist/`.

---

## License

[MIT](LICENSE)
