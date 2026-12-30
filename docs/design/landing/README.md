# Landing page design (DHS-77)

The design Nara chose on 28 Dec 2026 as the main design for `cloud.igdisco.com`. The live canvas is
https://claude.ai/artifact/LwqufuF3kuzbEhNwNeB8bp#artboard-LandingDark. These files are a copy of its source so
builders and reviewers can match the page without the link.

- `LandingDark.dc.html` is the page in dark mode, `LandingLight.dc.html` the same page in light mode. They differ only
  in the starting value of `theme`.
- Each is readable as plain HTML with inline styles. The colours are CSS variables set near the top of the `<helmet>`
  block: `.th,.dk{…}` is the dark set, `.th[data-theme=light]{…}` the light set. Elements with class `dk` stay dark in
  light mode (the hero, the two product panels, the price panel, the closing section and the footer).
- The files don't run here on their own: they expect the canvas runtime (`support.js`). Open the link to see it move.
- **Every number and most claims are samples**: prices, plan names, uptime, latencies, data center specifications,
  support hours. The design doc lists what replaces each one. Never copy a figure from these files into the page.
- `assets/` holds the IGDISCO logo (white mark and colour mark) and the favicon, copied from the dashboard repo. The
  two images in the design files point at canvas-only addresses; these are the files to use instead.
- The files were drawn at 1440 px wide. There is no phone design; the design doc says what the builder decides.

Design doc: `docs/superpowers/specs/2026-12-30-DHS-77-landing-page-design.md`.
