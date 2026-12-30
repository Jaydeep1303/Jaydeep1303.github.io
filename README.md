# jaydeep1303.github.io

Personal site and portfolio of Jaydeep Modi, Senior Technical Lead, iOS.

Live at https://jaydeep1303.github.io. Hand-written HTML, CSS and JavaScript, with no build step and no dependencies.

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page: 3D hero, work, experience, skills, contact |
| `work/` | Case studies: LumaLife, DigiGold, RISE |
| `assets/css/styles.css` | Shared styles, including dark mode and print |
| `assets/css/case.css` | Extra styles for case study pages |
| `assets/js/main.js` | Scroll, drag and tilt for the 3D scenes |
| `assets/js/network.js` | Live network lines behind the hero |
| `assets/js/email.js` | Gmail, mail app or copy choice for email links |
| `assets/img/` | Favicon, link preview image, and app screens from the public App Store listings |
| `jaydeep-modi-cv.pdf` | The CV, linked from the home page |
| `404.html` | Served by GitHub Pages for bad URLs |

## How the 3D works

The phone is HTML elements stacked with CSS 3D transforms. `main.js` turns scroll position
into a few custom properties on `.rig`. Without JavaScript the page still reads normally, and
the motion is removed for visitors who ask for reduced motion.

## Editing

- **Add an app:** copy a card (`<li class="third">`) in the work section of `index.html`.
- **Add a case study:** copy `work/lumalife.html`, link it from its card, add it to `sitemap.xml`.
- **Update the CV:** replace `jaydeep-modi-cv.pdf`, keeping the file name.

- **Changed any CSS or JS:** run `python3 tools/stamp.py` before committing, so visitors never get
  a cached old file next to a new one.

Pushing to `main` publishes the site.

## Copyright

© 2026 Jaydeep Modi. All rights reserved. Please don't reuse my photo, CV or text.
