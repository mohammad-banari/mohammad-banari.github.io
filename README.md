# Mohammad Banari · Portfolio

A static GitHub Pages site for a Berlin-based solid-state physicist. It features professional experience, measured thin-film research, the WaferScope process-monitoring demo, and a printable public résumé.

## Preview and publish

Open `index.html` in your browser. The research figures, résumé, and demo also work locally. No build, packages, or server are required.

For GitHub Pages, use **Settings → Pages → Deploy from a branch → main → / (root)**. Once the deployment succeeds, visit [mohammad-banari.github.io](https://mohammad-banari.github.io/).

## Edit

- `index.html`: homepage and software projects.
- `experience.html`: experience at IKZ (`#ikz`), Luleå University (`#lulea`), Semnan University (`#semnan`), and Jav Afzooneh Avar (`#jaa`).
- `research.html`: measured oxide epitaxy (`#epitaxy`), photodetector figures (`#photodetectors`), and a publication index (`#publications`). Preserve these anchors when editing.
- `resume.html`: public career summary with a print layout.
- `assets/style.css`: shared navigation, section colors, layout, and print styles. `assets/figures.js` adds keyboard-accessible image enlargement; direct image links work without JavaScript.
- `demo.html`: WaferScope's standalone build from the [Semiconductor Dashboard repository](https://github.com/mohammad-banari/Semiconductor_Dashboard), with a portfolio header and a research link. Update from the upstream generated build. All default demo measurements are synthetic.

The AFM and HRXRD figures are selected presentation outputs, not the raw files. The two Ceramics International figures are credited at the point of use under CC BY 4.0. Before adding a PDF, email, photo, or unpublished results, make sure they are intended for public display.

## Checks

GitHub Actions runs `tests/portfolio.mjs` in Chrome. It covers layout, internal role links, figure loading and keyboard dismissal, WaferScope, and the résumé print view.
