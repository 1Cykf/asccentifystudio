# Asccentify Studio

The Asccentify Studio website, built with Next.js 16 on the Bun runtime and deployed to Cloudflare as
static HTML. The site is moving off its original Framer export one page at a time:

- **Rebuilt in Next.js:** the home page (`app/page.tsx`). Plain React components and CSS, no Framer.
- **Still on the Framer export:** every other page, served from `content/*.html` and hydrated by
  Framer's runtime in `public/assets/`.

## Run

Requires [Bun](https://bun.sh) 1.3+.

```sh
bun install
bun run dev        # develop at http://localhost:3000
bun run build      # build the deployable site into out/
bun run preview    # build, then serve out/ exactly as Cloudflare will (http://localhost:8787)
bun run typecheck
```

Set `SITE_URL` to change the domain used in canonical URLs, social previews and the sitemap
(default `https://asccentify-studio.com`).

## Deploy (Cloudflare, free plan)

Cloudflare builds and deploys automatically from GitHub. In the Worker's **Settings → Build**:

- **Build command:** `bun install && bun run build`. Add a `BUN_VERSION` variable (for example `1.3.14`) if the build can't find Bun.
- **Deploy command:** `npx wrangler deploy`

`wrangler.jsonc` serves `out/` as static files: `/about` serves `about.html`, and `/about/` or
`/about/index.html` redirect to `/about`. Unknown URLs get `404.html`. The only server code is
`worker/index.ts`, which runs just for `.mp4` files so videos support the range requests Safari needs.
You can also deploy by hand with `bun run deploy`.

## Where things live

```
app/
  page.tsx               Home page (Next.js)
  layout.tsx             Fonts, metadata and <html> for the Next.js pages
  fonts/                 Stack Sans, Fragment Mono and the wordmark font
  [...path]/route.ts     Serves the Framer pages in `bun run dev`
  sitemap.ts, robots.ts  /sitemap.xml and /robots.txt
components/              Nav, footer, scroll effects; components/home/ for home sections
styles/                  globals.css (tokens, buttons), chrome.css (nav, menu), home.css, footer.css
lib/
  content.ts             Site copy: services, recent work cards, stats, logos. Edit text here
  site.ts                Which pages are Next.js and which are Framer, and the site URL
  render-page.ts         Builds a Framer page: expands includes, fixes SEO URLs
public/images/           Optimised images for the Next.js pages (WebP work previews, logos, avatars)
content/
  about.html, work/bsr.html, ...   One HTML file per Framer page
  partials/site/         Our own shared code: footer, loader, notice, style overrides
  partials/framer/       Framer runtime snippets shared by several pages
public/assets/           Framer bundles, our custom modules (*.mjs), images, fonts, video
scripts/build-static.ts  Builds out/ for Cloudflare
scripts/sync-footer.mjs  Re-renders the footer partials from public/assets/studio-footer.mjs
cloudflare/              _headers (caching) and the 404 page, copied into out/
worker/index.ts          Video range requests on Cloudflare
wrangler.jsonc           Cloudflare deployment settings
```

### Shared partials

A block used on several pages lives once in `content/partials/` and is pulled into a page with
a marker such as `<!--#include site/footer-dark-->`. Edit the partial, and every page that includes it changes.

Partials are inserted byte-for-byte. Markup inside `<div id="main">` (for example the footer) is hydrated
by Framer's React, so it must match what the component renders. Change the footer in
`public/assets/studio-footer.mjs`, then run `bun run sync:footer` to regenerate both footer partials.

### Custom behaviour

Our additions to the Framer site are plain ES modules in `public/assets/` with readable names, for example
`contact-faqs.mjs`, `testimonials-carousel.mjs`, `trusted-teams.mjs`, `services-dropdown.mjs` and `service-detail-*.mjs`.
Files with hashed names (`framer.Cma68-54.mjs`, `GbMC1mGnU.Bkfj6I7A.mjs`, …) are Framer's compiled output: don't edit them.

### URLs

On Cloudflare, `/about` is the one URL for each page; `/about/` and `/about/index.html` redirect to it.
`/work/index` redirects to `/work`. Unknown paths return the 404 page.
