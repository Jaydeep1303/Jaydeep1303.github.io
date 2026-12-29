# jaydeepmodi.github.io

Personal site and portfolio — Jaydeep Modi, Senior Technical Lead, iOS.

Hand-written HTML and CSS. No build step, no framework, no dependencies.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site — hero, current work, shipping record, engineering notes, history, writing, contact |
| `styles.css` | All styling, including dark mode and print |
| `404.html` | Served by GitHub Pages for bad URLs |
| `jaydeep-modi-cv.pdf` | The CV, linked from the header and footer |

## Publishing

1. Push these files to the root of the repository, on the `main` branch.
2. **Settings → Pages** → Source *Deploy from a branch*, Branch `main`, Folder `/ (root)`. Save.
3. The site is live at `https://<your-username>.github.io` in about a minute.

The repository must be named exactly `<your-username>.github.io` and be public, or Pages
will not serve it as a user site.

## Before you publish — two things to check

**1. The canonical URL.** In `index.html`, this line assumes the handle `jaydeepmodi`:

```html
<meta property="og:url" content="https://jaydeepmodi.github.io/">
```

If you kept a different username, change it. It only affects link previews on LinkedIn
and in messaging apps, but those previews are exactly where this link will get shared.

**2. The App Store links.** Six products in the shipping record link out to the App Store.
Click every one before you publish. A dead link on a portfolio is worse than no link,
and apps built for clients do get pulled.

## Editing it later

Everything is plain HTML in one file. To add a product, copy an existing `<li>` inside
`<ol class="ledger">` and change the four cells — name, sector, reach, link. To add an
article, add an `<li>` to `<ul class="articles">`, wrapped in an `<a>` once the articles
are published somewhere linkable.

## Still to add

- Links on the four articles in the Writing section
- A link to this GitHub profile in the hero, once there are public repositories worth showing

## Design

Newsreader for headings, IBM Plex Sans for text, IBM Plex Mono for figures in the
shipping record where tabular numerals align. Navy `#1A4F8A` accent, matching the CV.
Dark mode follows the operating system. Fonts load from Google Fonts; everything else
is local.
