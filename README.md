# Mohammad Banari · Portfolio

[![Portfolio checks](https://github.com/mohammad-banari/mohammad-banari.github.io/actions/workflows/check.yml/badge.svg)](https://github.com/mohammad-banari/mohammad-banari.github.io/actions/workflows/check.yml)

**[Open the live portfolio](https://mohammad-banari.github.io/)** · [Contact](https://mohammad-banari.github.io/contact.html) · [WaferScope demo](https://mohammad-banari.github.io/demo.html) · [Download CV](https://mohammad-banari.github.io/assets/Mohammad-Banari-CV.pdf)

A static GitHub Pages site for a Berlin-based solid-state physicist. It features professional experience, measured thin-film research, the WaferScope process-monitoring demo, and a printable public résumé.

## Preview and publish

Open `index.html` in your browser. The research figures, résumé, and demo also work locally. No build, packages, or server are required.

For GitHub Pages, use **Settings → Pages → Deploy from a branch → main → / (root)**. Once the deployment succeeds, visit [mohammad-banari.github.io](https://mohammad-banari.github.io/).

## Edit

- `index.html`: homepage and software projects.
- `experience.html`: experience at IKZ (`#ikz`), Luleå University (`#lulea`), Semnan University (`#semnan`), and Jav Afzooneh Avar (`#jaa`).
- `research.html`: measured oxide epitaxy (`#epitaxy`), photodetector figures (`#photodetectors`), and a publication index (`#publications`). Preserve these anchors when editing.
- `resume.html`: public career summary with a print layout. Update the public PDF at `assets/Mohammad-Banari-CV.pdf` when the résumé changes.
- `contact.html` and `assets/contact.js`: require a name, email, and message, then open a prefilled draft using the visitor’s email app. GitHub Pages does not process or store the form fields, and the visitor sends the email themselves. The direct email link is also available without JavaScript.
- `assets/style.css`: shared navigation, section colors, layout, and print styles. `assets/figures.js` adds keyboard-accessible image enlargement; direct image links work without JavaScript.
- `demo.html`: WaferScope's standalone build from the [Semiconductor Dashboard repository](https://github.com/mohammad-banari/Semiconductor_Dashboard), with a portfolio header and a research link. Update from the upstream generated build. All default demo measurements are synthetic.

The AFM and HRXRD figures are selected presentation outputs, not the raw files. The two Ceramics International figures are credited at the point of use under CC BY 4.0. Before adding a PDF, email, photo, or unpublished results, make sure they are intended for public display.

The original decorative background is in `assets/portfolio-lines.svg`. [Poppins](https://github.com/google/fonts/tree/main/ofl/poppins) and [Roboto Slab](https://github.com/google/fonts/tree/main/apache/robotoslab) are self-hosted Latin WOFF2 subsets; their license notices are in `assets/fonts/`.

## Checks

With Node.js 24 and Chrome installed, run the same checks as GitHub Actions:

```sh
npm install --no-save --ignore-scripts --no-package-lock playwright-core@1.56.1
node tests/portfolio.mjs
node tests/waferscope-device.mjs
```

The portfolio test covers responsive layout, figure loading, research and role links, contact validation and email-draft generation, and the one-page résumé. The WaferScope test starts with fresh, isolated browser sessions on desktop and in Pixel 7 touch emulation. It checks the sample results, selection, filtering, and CSV export. For the live site, run `node tests/waferscope-device.mjs https://mohammad-banari.github.io/demo.html`. Set `PORTFOLIO_CHROMIUM_PATH` to use an installed Chromium binary instead of Chrome.
