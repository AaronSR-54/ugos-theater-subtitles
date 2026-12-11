<p align="center">
  <img src="assets/logo-512.png" width="120" alt="UGOS Theater Subtitles logo">
</p>

<h1 align="center">UGOS Theater · Subtitles</h1>

<p align="center">
  Browser extension to customize subtitles in the <strong>Theater</strong> web player from <strong>UGOS Pro</strong>.
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-3b82f6">
  <img alt="No permissions" src="https://img.shields.io/badge/permissions-none-22c55e">
  <img alt="MIT License" src="https://img.shields.io/badge/license-MIT-yellow">
</p>

![Settings panel over the player](docs/screenshot.png)

---

## Table of contents

- [What it does](#what-it-does)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Language](#language)
- [Fonts](#fonts)
- [Troubleshooting](#troubleshooting)
- [How it works](#how-it-works)
- [Development](#development)
- [Publishing to the Chrome Web Store](#publishing-to-the-chrome-web-store)
- [Privacy](#privacy)
- [Disclaimer](#disclaimer)
- [License](#license)

---

## What it does

Theater — the video app in UGOS Pro — lets you pick subtitle tracks, but its web
player has no appearance settings. This extension adds a **CC** button to the
player with a panel to change:

- The font.
- Size, weight, italic and letter spacing.
- Text color, background and background opacity.
- Outline and shadow.
- Vertical position and horizontal alignment.

It does not modify the NAS, the video files or the subtitles: it only applies CSS
in the browser. Settings are stored in the browser.

![Player with the CC button](docs/screenshot-player.png)

## Features

- **Fonts**: System, Hanken Grotesk, Archivo, Noto Sans, Liberation Sans,
  Adwaita Sans, Georgia, Fraunces, Anton, Mono and **Custom**.
- **Size** from 16 to 72 px.
- **Weight** from normal to extra bold, **italic** and **letter spacing**.
- **Text color** and **background** with opacity.
- **Outline** with a custom color and **shadow** for readability.
- **Vertical position** and **left / center / right** alignment.
- **Live preview** inside the panel.
- **Quick presets**: Cinema, Legible, Minimal and Large.
- The **CC** button follows the playback bar: it hides when the bar hides
  (including fullscreen) and comes back when you move the mouse.
- If the panel is open, the button and panel stay visible.
- Works both in a separate player window and inside the UGOS desktop (iframe).
- UI in **English and Spanish**, following the browser language.

## Requirements

- A NAS running **UGOS Pro** with the **Theater** app installed.
- A Chromium-based browser: **Brave**, **Chrome**, **Edge**, **Vivaldi**,
  **Opera**, etc.
- Access to the NAS web interface.
- **Developer mode** enabled in the browser to load the extension unpacked.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/AaronSR-54/ugos-theater-subtitles.git
cd ugos-theater-subtitles
```

If you do not use Git, download the ZIP from GitHub and extract it.

### 2. Load the extension in the browser

In **Brave**:

1. Open `brave://extensions`.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked**.
4. Select the **`extension`** folder inside the repository, not the repository
   root: `ugos-theater-subtitles/extension`.

In **Chrome** use `chrome://extensions`. In **Edge**, use
`edge://extensions`.

> Select the folder that contains `manifest.json`:
>
> ```text
> ugos-theater-subtitles/
> └── extension/
>     ├── manifest.json
>     ├── content.js
>     └── icons/
> ```

### 3. Open Theater and play a video

Open your NAS web interface, launch **Theater**, play a video and move the mouse so
the playback bar appears. The **CC** button will show in the top-right corner,
below the UGOS window close button.

### Updating

```bash
cd ugos-theater-subtitles
git pull
```

Then open `brave://extensions` and click **Reload** on the extension. Make sure the
version matches the one in `manifest.json`.

## Usage

1. Play a video in Theater.
2. Move the mouse to show the playback bar.
3. Click the extension **CC** button (top right).
4. Adjust the style. The preview and the real subtitles update live.
5. Close the panel with **Close** or by clicking outside it.

The extension **CC** button is different from the player's native **CC** icon: the
native one selects the subtitle track; the extension one changes the appearance.

### Saved settings

Everything is stored in the browser's `localStorage` under the
`ugosTheaterSubtitleStyleV2` key. Nothing is sent to the NAS or to the internet.

## Language

The panel includes an **EN / ES** switch in the header and follows the browser
language by default:

- Spanish browser → Spanish UI.
- Any other language → English UI.
- The switch selection is saved for the browser.

You can also force a language with the `ugos-lang` query parameter on the player
URL:

```text
?ugos-lang=es
?ugos-lang=en
```

## Fonts

The font list uses system fonts. If a font is not installed, the browser falls
back to the next one in the stack. Use **Font → Custom…** to type the exact name
of any installed font, for example:

```text
Fira Sans
Inter
IBM Plex Sans
```

On Linux you can list available fonts with:

```bash
fc-list : family | sort -u
```

## Troubleshooting

### The CC button does not appear

- Make sure you are **inside the player**, not on the UGOS desktop. The button is
  intentionally hidden on the desktop.
- Move the mouse: the button follows the playback bar and hides with it.
- Reload the extension in `brave://extensions`.
- Reload the NAS tab with `F5`.
- Open the browser console (`F12`) and check for extension errors.

### The extension is not listed

Make sure you selected the **`extension`** folder, the one containing
`manifest.json`. Selecting the repository root will not work.

### The button overlaps something

The button position is in `extension/content.js`:

```js
host.style.cssText = 'position:fixed;top:58px;right:16px;z-index:2147483647;';
```

Change `top` or `right` and click **Reload** on the extensions page.

### Embedded subtitles do not change the same way

The extension works best with **external SRT/ASS subtitles** (the ones Theater
loads in its own overlay). For **embedded** tracks, the browser renders them
natively: size, color and font usually work, but position and alignment may not
respond in every browser.

### A font is not applied

It is not installed on that machine. Pick another one or use **Custom** with the
exact name. The font list is in `extension/content.js`, in the `FONTS` array.

### The extension disappeared after moving the folder

Load it again from the new path with **Load unpacked**. Chrome stores the folder
path, so moving the project breaks the previous installation.

## How it works

- `extension/manifest.json` declares a **content script** for the Theater player
  routes.
- `extension/content.js` injects a stylesheet and creates an isolated **Shadow
  DOM** panel so the UGOS CSS cannot affect it.
- Styles are applied to `.current-subtitle-text` (external Theater subtitles) and
  to `video::cue` (native tracks).
- Button visibility is synchronized with `.video-contorl`, the player playback
  bar.
- There is no background script, no permissions and no network requests.

### Project structure

```text
ugos-theater-subtitles/
├── extension/               # Extension loaded by the browser
│   ├── manifest.json
│   ├── content.js
│   └── icons/
├── assets/                  # Source logo and large PNG
├── docs/
│   ├── screenshot.png       # Panel open
│   ├── screenshot-player.png
│   └── demo/                # Local demo page
├── scripts/
│   └── serve-demo.sh
├── README.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

## Development

There is no build step and there are no dependencies: edit
`extension/content.js` and reload the extension.

### Local demo

The repository includes a page that mimics the player, so you can test the
extension without a NAS:

```bash
./scripts/serve-demo.sh
```

Open `http://localhost:8899/web-video-player/` and click the **CC** button. The
page lives at `docs/demo/web-video-player/index.html`.

### Testing changes

1. Edit `extension/content.js` or `extension/manifest.json`.
2. Open `brave://extensions` and click **Reload**.
3. Reload the player tab or the demo page.

### Release a version

1. Bump the version in `extension/manifest.json`.
2. Add an entry to `CHANGELOG.md`.
3. Build the ZIP with `manifest.json` at the root:

   ```bash
   cd extension
   zip -r ../ugos-theater-subtitles.zip .
   ```

4. Upload that ZIP to the Chrome Web Store or distribute it manually.

## Publishing to the Chrome Web Store

Publishing is optional. If you want to do it:

- Developer account: **one-time $5 fee**, verified email and 2FA.
- Listing: 128×128 icon, at least one 1280×800 or 640×400 screenshot,
  description and category.
- A public privacy policy is recommended (and usually required when using
  content scripts).
- Review: from a few hours to several days; broad host permissions can make it
  longer.
- This extension collects no data, uses no remote code and requests no
  permissions, which makes review easier.

For easy installation on several devices without a public store listing, you can
also use an **unlisted** listing (link only) or distribute the ZIP.

## Privacy

- No personal data is collected.
- No network requests are made.
- No information is sent to the NAS or to third parties.
- No remote code is executed.
- Only the style configuration is stored in the browser's `localStorage`.

## Disclaimer

**Unofficial** project. It is not affiliated with, associated with or endorsed by
UGREEN. “UGOS”, “UGOS Pro” and “Theater” are trademarks of their respective owners
and are used here only to describe compatibility.

## License

[MIT](LICENSE) © 2026 Aarón Sanz Roca
