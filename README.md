# Bug Fix My Heart

An interactive, mobile-friendly birthday gift web app disguised as a **system update that stalls at 99%**. To finish the update, the recipient patches 3 playful "bugs":

1. **Bug 01 — Memory Check Quiz:** 3 custom questions with playful wrong-answer messages.
2. **Bug 02 — Heart Memory Overflow:** A touch/mouse/keyboard basket mini-game that reveals reasons you love them as they catch hearts.
3. **Bug 03 — Encrypted Vault Lock:** A password challenge (with an automatic hint after 2 wrong tries).
4. **Finale:** Canvas fireworks, a swipeable photo slideshow, a typewriter birthday letter, and gentle background music (MP3 or built-in Web Audio synth).

Supports **English (LTR)**, **French (LTR)**, and **Arabic (RTL)** out of the box—switching via the `AR | FR | EN` buttons on the first screen or `defaultLanguage` in `js/config.js` updates the entire interface, direction, and content.

---

## Quick Start

1. **Download or clone** this repository.
2. **Open `js/config.js`** and replace the placeholder names (`Alex` / `Sam`), `age`, `password`, `photos`, and `text` with your own.
3. **Add your photos** to `assets/photos/` (or update the paths in `CONFIG.photos`).
4. *(Optional)* **Add background music** (for example `assets/music/song.mp3`) and set `CONFIG.music` to its path, or leave `music: ""` to use the built-in soft synth.
5. **Preview locally** by opening `index.html` in a browser or running a local static server:
   ```bash
   npx serve .
   ```

---

## Config Cheat Sheet (`js/config.js`)

All personal content lives in a single `CONFIG` object in `js/config.js`. You can use `{herName}`, `{yourName}`, and `{age}` inside text strings and they will be filled in automatically.

| Key | Type | Description |
| --- | --- | --- |
| `herName` | `string` | Recipient's name (e.g. `"Alex"`). |
| `yourName` | `string` | Your name / sign-off name (e.g. `"Sam"`). |
| `age` | `number` | Birthday age/version number (e.g. `24` → `v24.0` and `24` hearts). |
| `languages` | `string[]` | Languages shown in the switcher on screen 1 (e.g. `["ar", "fr", "en"]`). |
| `defaultLanguage` | `"en" \| "ar" \| "fr"` | Default language (and fallback if a text block is missing); `"ar"` uses RTL, `"en"`/`"fr"` use LTR. |
| `password` | `string[]` | Array of accepted answers (case-insensitive; supports Arabic & Western digits). |
| `photos` | `string[]` | Array of plain image paths (e.g. `["assets/photos/placeholder-1.png", ...]`). |
| `music` | `string` | Path to an audio file (e.g. `"assets/music/song.mp3"`), or `""` for built-in synth. |
| `text[lang].questions` | `array` | 3 quiz objects (`question`, `options`, `correctIndex`, `wrongMessages`, `reaction`). |
| `text[lang].reasons` | `string[]` | 6 short reasons revealed at milestones during the heart-catching game. |
| `text[lang].passwordPrompt` | `string` | Prompt shown on the password lock screen. |
| `text[lang].hint` | `string` | Hint revealed automatically after 2 wrong password attempts. |
| `text[lang].finaleTitle` | `string` | Main birthday headline on the finale screen. |
| `text[lang].finaleSubtitle` | `string` | Subtitle below the finale headline. |
| `text[lang].changelog` | `array` | 3 `{ tag, text }` release-note items shown on the finale card. |
| `text[lang].letter` | `object` | `{ title, paragraphs, signOff }` rendered with a typewriter effect. |

---

## How to Host Privately

- **Search engines:** `index.html` already includes `<meta name="robots" content="noindex, nofollow" />` so search engines won't index the page.
- **Unlisted static hosting:** Upload the folder to **Cloudflare Pages**, **Vercel**, or a private/unlisted **GitHub Pages** URL and share the link directly.
- **Optional encrypted hosting (`build.js` / StatiCrypt):** If you want the entire HTML/JS/assets bundle password-protected before uploading (so personal photos and text aren't readable in source without the passphrase), you can optionally use an encryption build script (such as `build.js` or [StatiCrypt](https://github.com/robinmoisson/staticrypt)) to output an encrypted `dist/` folder and deploy `dist/` instead of the raw files.

---

## License

[MIT](LICENSE)
