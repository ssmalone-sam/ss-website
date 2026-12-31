# ss-website

Personal site — static HTML/CSS, no build step. Deployed on Vercel.

## Structure

- `index.html` — page markup, including the project cards in `.project-grid`
- `style.css` — styles
- `vbmail.html` — vbMail project page; screenshots in `images/vbmail/` are copied from the vbMail repo's `public/landing/` (demo data only)
- `postapprover.html` — postApprover project page; screenshots in `images/postapprover/` are WebP copies of the postApprover repo's `public/landing/` (demo data only)
- `netecho.html` — NetEcho project page; screenshots in `images/netecho/` are WebP copies of the NetEcho repo's `screenshots/ipad/` and `screenshots/iphone/`
- `tumblecast.html` — TumbleCast project page; screenshots in `images/tumblecast/` are WebP copies of the TumbleCast repo's `screenshots/medium/`
- `dayspan.html` — Dayspan project page (the `daylight` repo); text only until screenshots are available

## Adding a project card

Add a new `<article class="project-card">` to `.project-grid` in `index.html`, with an `<h3>` title and a `<p>` description in the style of the existing cards.

## Run locally

Open `index.html` directly in a browser, or serve the directory with any static file server.
