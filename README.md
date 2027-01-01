# ss-website

Personal site at <https://ssmalone.net>, deployed on Vercel. The portfolio pages are plain HTML/CSS. The NetEcho and
Dayspan app pages (product page, user guide, privacy policy and support) are Markdown, built into HTML by `build.mjs`.

## Structure

- `index.html` — page markup, including the project cards in `.project-grid`
- `style.css` — styles
- `vbmail.html` — vbMail project page; screenshots in `images/vbmail/` are copied from the vbMail repo's `public/landing/` (demo data only)
- `postapprover.html` — postApprover project page; screenshots in `images/postapprover/` are WebP copies of the postApprover repo's `public/landing/` (demo data only)
- `netecho.html` — NetEcho project page; screenshots in `images/netecho/` are WebP copies of the NetEcho repo's `screenshots/ipad/` and `screenshots/iphone/`
- `tumblecast.html` — TumbleCast project page; screenshots in `images/tumblecast/` are WebP copies of the TumbleCast repo's `screenshots/medium/`
- `dayspan.html` — Dayspan project page (the `daylight` repo); text only until screenshots are available
- `netecho/`, `dayspan/` — the apps' own pages, served at `/netecho/` and `/dayspan/` (moved from the ssmalone-apps repo)
  - `index.html` / `index.md` — product page
  - `privacy.md`, `support.md` — privacy policy and support, served as `privacy.html` and `support.html`
  - `guide/` — user guide: `index.md` and one page per tool (NetEcho) or tab (Dayspan)
  - `site.css`, `images/` — the app's styles, icon and screenshots
- `_apps/` — what the build uses for those pages: each app's layout (`netecho.layout.liquid`,
  `dayspan.layout.liquid`, Liquid, as in Jekyll), the tools/tabs grid (`netecho-tools.html`, `dayspan-tabs.html`) and
  the lists of tools and tabs (`data/netecho_tools.yml`, `data/dayspan_tabs.yml`)
- `build.mjs` — builds the site into `dist/`, which Vercel serves (`vercel.json`)

## App pages

The apps link to these addresses, so keep the file names: App Store Connect and the in-app Privacy and Support links
use `privacy.html` and `support.html`, and each NetEcho tool's Help button opens `/netecho/guide/<slug>.html`, where the
slug comes from `Tool.guideSlug` in the NetEcho app.

Each Markdown page starts with front matter (`layout`, `title`, `description`). The layout puts the first `# heading`
in the navy band at the top, and `<div id="tools"></div>` (NetEcho) or `<div id="tabs"></div>` (Dayspan) becomes the
grid of guide pages.

To add a guide page, add `guide/<slug>.md` and add the tool or tab to the app's list in `_apps/data/`: it then appears
in the grid, in the guide's menu and, for NetEcho, on the product page.

## Adding a project card

Add a new `<article class="project-card">` to `.project-grid` in `index.html`, with an `<h3>` title and a `<p>` description in the style of the existing cards.

## Build and run locally

```sh
npm install
npm run build                           # writes dist/
python3 -m http.server -d dist 8000     # http://localhost:8000
```

The portfolio pages also open directly from the folder, but the app pages need the build and a server, since they use
paths from the site's root.
