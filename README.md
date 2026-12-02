# HireMeDaddy — public homepage

Static, single-page marketing site. No build command, npm, server, external library, image CDN, or external font request.

## GitHub Pages

Copy `index.html` and `assets/` into the publishing root of your existing GitHub Pages repository. Preserve any existing `redirect/` directory, CNAME, and other deployed files. The ZIP intentionally does not include or overwrite redirect logic or custom-domain configuration. If starting from a new repo, enable Pages for the appropriate branch/root in Settings → Pages and configure your custom domain there.

## Customize before launch

- `index.html`: page copy, contact email, metadata, and the early-access link. The CTA currently opens a prefilled email to `info@hiremedaddy.com`; no form submission or signup system is integrated. Replace both early-access links and/or section copy when your app download or registration flow is ready.
- `assets/site.js`: interactive illustrative demo data. These are fictional examples, not a feed of current jobs. The demo's saved state exists only in memory and resets on reload. No data is sent anywhere.
- `assets/style.css`: brand palette and layout. Barlow and MuseoModerno are preferred when locally installed, with system-font fallbacks; no font files are bundled. All artwork is CSS or inline SVG.
- `assets/favicon.svg`: lowercase h / orange spark favicon, editable SVG.

The site does not connect to the VPS, payments, auth, real jobs, or your Windows app. It has no tracking, cookies or analytics. Keep your existing GitHub Pages custom-domain settings and redirect paths unchanged.

## Dream edition
Original retro-futurist landscape, warm sunset, glass details and CSS motion. No video footage or music from the reference is used. MuseoModerno display typography and Barlow UI typography are configured in assets/dream.css. Supply your own local font files using assets/fonts/README.txt; otherwise installed fonts or system fallbacks are used. No external requests are necessary. Keep your existing redirect directory when deploying.
