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

**For the existing Project Heartbound repository:** the updated `companion/` folder and its assets are already committed to `main`. You do not need to upload the ZIP or upload the same files again. Configure Pages as follows:

1. Open the repository on GitHub and select **Settings**.
2. In the sidebar, select **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then click **Save**.
5. Once the Pages deployment finishes, open `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/companion/`.

**For a new repository:** extract the ZIP, upload the entire `companion/` folder to the repository root, commit it to `main`, and then follow steps 1–5 above.

## iPhone installation

1. Open the published companion URL in Safari.
2. Tap Share → Add to Home Screen.
3. Enable **Open as Web App** if offered.
4. Tap Add.

The iPhone Home Screen icon launches the full-screen companion. iOS does not allow a webpage to float over unrelated apps, so Kelvin roams within the companion viewport, above its scene content rather than above other apps.

## Experience flow

1. **Arrival:** rocket entry, transparent pixel-Kelvin running animation, and tap reactions.
2. **Roaming courier:** Kelvin runs around the companion viewport across all five scenes. On the holiday scene, he throws the selected full-length Christmas or New Year letter onto the screen; closing it animates the letter back to him. In the memories scene, he delivers the selected photograph the same way.
3. **Holidays:** separate full-length Christmas 2026 and New Year 2027 letters, each with its own delivery button.
4. **Memories:** all eleven original photographs, captions, filmstrip navigation, and Kelvin-delivered photo viewer. Photographs are shown unaltered, without pixel filters or animated image effects.
5. **Letter:** a long, direct letter adapted from the birthday project, with a clear statement that Kelvin wants to rebuild the relationship.
6. **Question:** transparent animated portrait offering a heart, with Facebook and Messenger buttons and a respectful “I need more time” response.

## Existing profile links

- Facebook: https://www.facebook.com/Raiden234/
- Messenger: https://m.me/Raiden234

## Privacy

The companion has no analytics, tracking, login, or response-submission service. The “I need more time” button displays a local message only. If this repository is public, the 11 photographs are publicly accessible as part of the project; keep the repository public only if both people are comfortable with that.

The transparent character GIFs and pixel sprite are stored as image assets. The memory gallery displays the original photograph files directly. The photo delivery transition moves the viewer into place; it does not animate or alter the photograph itself.
