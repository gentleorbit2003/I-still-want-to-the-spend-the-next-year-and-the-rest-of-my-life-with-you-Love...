# Kelvin's Holiday Transmission for Lovey ❤️🚀

An iPhone-friendly, installable web companion for Christmas 2026 and New Year 2027. The design combines an aerospace-inspired rocket arrival, transparent pixel-character animations, the 11 real memory photographs already stored in the birthday site, browser-generated pixel treatments for those photographs, a personal letter, and an optional reconnection question.

## What is included

- Rocket-arrival animation and a transparent running Kelvin sprite.
- Christmas 2026 and New Year 2027 greetings.
- Eleven existing memory photos and their original captions from the birthday project.
- **Original / Pixel version** switch on each memory. Pixel mode is rendered locally from the original photo using a canvas; the source photo itself is not changed.
- Transparent animated portrait GIF where Kelvin extends his hand and offers a heart, with the question “Can we love each other again?”
- Existing Facebook and Messenger destinations from the birthday project's `script.js`:
  - Facebook: `https://www.facebook.com/Raiden234/`
  - Messenger: `https://m.me/Raiden234`
- An “I need more time” response that reassures Lovey there is no pressure.
- Add-to-Home-Screen support and offline caching after a successful first visit.

## Important: this is not a system overlay

The character artwork has transparent backgrounds and appears to pop into the companion experience. On iPhone, a website cannot draw an always-on character over other apps such as Messenger, Instagram, or Safari. The companion runs inside its own Home Screen web app. This is the strongest no-install-from-App-Store / no-Xcode route for an iPhone.

## Memory photo paths

This companion intentionally reuses the original images in the existing repository instead of uploading duplicate photographs. The 11 paths are expected at:

`../assets/photos/photo-01.webp` through `../assets/photos/photo-11.webp`

The expected repository layout is:

```text
repository-root/
├── index.html                 # existing birthday site (do not overwrite)
├── script.js                  # existing birthday site (do not overwrite)
├── assets/
│   └── photos/
│       ├── photo-01.webp
│       ├── ...
│       └── photo-11.webp
└── companion/
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── sw.js
    ├── manifest.webmanifest
    └── assets/
```

If you move the companion outside `/companion/`, update `memoriesDirectory` in `app.js` and `LOCAL_FILES` in `sw.js`.

## Publish on the existing GitHub Pages site

1. Extract the companion bundle.
2. In `gentleorbit2003/to-my-lovey-evanie`, upload the **entire `companion/` folder** to the repository root.
3. Confirm GitHub shows paths such as `companion/index.html` and `companion/assets/kelvin-heart-offer.gif`.
4. Commit to `main` (or create a branch and merge a pull request if GitHub requires it).
5. Keep the existing Pages source on `main` and `/(root)`; do not replace the root birthday site.
6. Open the companion URL after GitHub Pages finishes deploying:

   `https://gentleorbit2003.github.io/to-my-lovey-evanie/companion/`

## Install on an iPhone

1. Open the URL in Safari.
2. Tap the Share button (or Page Menu → Share, depending on Safari layout).
3. Choose **Add to Home Screen**. If not visible, scroll to the bottom of the actions list and use **Edit Actions**.
4. Turn on **Open as Web App**.
5. Tap **Add**.

The Kelvin icon will appear on that iPhone's Home Screen. Tapping it opens the companion in its own app-like window.

## Test before sending

- The rocket entrance plays and the transparent runner appears.
- Tapping Kelvin changes the small greeting.
- Both holiday cards display Christmas 2026 and New Year 2027.
- All 11 photographs load from `../assets/photos/`.
- Original / Pixel version changes each photo correctly.
- The full photo viewer opens, and previous / next buttons work.
- The portrait animation displays with transparency.
- Messenger and Facebook open the expected existing profiles.
- “I need more time” reveals a respectful, no-pressure message.

## Privacy and publication

The page has no analytics, tracking, account login, or form submission. The “I need more time” button only reveals a local message; it does not send a response to Kelvin. Facebook and Messenger links open the destinations already used in the birthday project. The project reuses the original memory photographs already present in the repository. If the repository is public, those photographs are publicly accessible; make sure both people are comfortable with that before keeping the repository public.
