# Kelvin's Holiday Transmission — Lovey Edition ❤️🚀

A cinematic, full-screen iPhone web companion for Christmas 2026 and New Year 2027. It opens as an interactive mission console rather than a conventional scrolling website: a rocket arrival, a transparent pixel Kelvin character, two holiday greetings, an 11-photo memory archive with unaltered original photographs, a long personal letter, and a direct reconnection invitation.

## Self-contained folder layout

All files needed by the companion—including the 11 original photographs—live inside this one folder:

```text
companion/
├── index.html
├── styles.css
├── app.js
├── sw.js
├── manifest.webmanifest
└── assets/
    ├── kelvin-run.png
    ├── kelvin-heart-offer.gif
    ├── kelvin-heart-hug.gif
    ├── icon-192.png
    ├── icon-512.png
    ├── apple-touch-icon.png
    └── photos/
        ├── photo-01.webp
        ├── photo-02.webp
        ├── ...
        └── photo-11.webp
```

There is **no separate root-level assets folder to upload**. The original photographs are stored in `companion/assets/photos/`, beside Kelvin's transparent animations and icons.

## Publish with GitHub Pages

1. Upload the complete `companion/` folder to the root of the new repository.
2. Make sure the `companion/assets/photos/` directory contains all eleven WebP files.
3. Commit the files to `main`.
4. Open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. After the Pages deployment completes, visit `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/companion/`.

## iPhone installation

1. Open the published companion URL in Safari.
2. Tap Share → Add to Home Screen.
3. Enable **Open as Web App** if offered.
4. Tap Add.

The iPhone Home Screen icon launches the full-screen companion. iOS does not allow a webpage to float over unrelated apps, so Kelvin roams within the companion viewport, above its scene content rather than above other apps.

## Experience flow

1. **Arrival:** rocket entry, transparent pixel-Kelvin running animation, tap reactions.
2. **Roaming courier:** Kelvin runs around the companion viewport across all five scenes. On the holiday scene, he throws the selected full-length Christmas or New Year letter onto the screen; closing it animates the letter back to him. In the memories scene, he delivers the selected photograph the same way.
3. **Holidays:** separate full-length Christmas 2026 and New Year 2027 letters, each with its own delivery button.
4. **Memories:** all eleven original photographs, captions, filmstrip navigation, and Kelvin-delivered large-photo viewer. The photographs are displayed as their original image files, without pixel filters or animated image effects.
4. **Letter:** a long, direct letter adapted from the birthday project, with a clear statement that Kelvin wants to rebuild the relationship.
5. **Question:** transparent animated portrait offering a heart, with Facebook and Messenger buttons and a respectful “I need more time” response.

## Existing profile links

- Facebook: https://www.facebook.com/Raiden234/
- Messenger: https://m.me/Raiden234

## Privacy

The companion has no analytics, tracking, login, or response-submission service. The “I need more time” button displays a local message only. If this repository is public, the 11 photographs are publicly accessible as part of the project; keep the repository public only if both people are comfortable with that.

The transparent character GIFs and pixel sprite are stored as image assets. The memory gallery displays the original photograph files directly. The photo delivery transition moves the viewer into place; it does not animate or alter the photograph itself.
