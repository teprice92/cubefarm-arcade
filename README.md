# CubeFarm Arcade

A launcher page for Taylor's games and apps. Static site: no build step, no dependencies, no third-party requests.

**Version 0.1.0**


- **Run it:** open `index.html`, or `python3 -m http.server`.
- **Update a version, status or link:** edit that game's line in `GAMES` at the top of `app.js`. The page's own version is `SITE_VERSION`, just above it.
- **A link is down:** set `link: null, note: 'Link pending'`.
- **Add a cabinet:** add a line to `GAMES` and a 320 x 200 SVG drawing to `ART`. The cube farm in the header grows by itself.
- **Deploy:** GitHub Pages can serve the folder as it is. All paths are relative.
- **Screenshots and checks:** `PLAYWRIGHT=/path/to/playwright-core CHROME=/path/to/chrome node tools/shot.cjs`

Fonts: Bungee and Barlow, both under the SIL Open Font License (see `assets/fonts`).
