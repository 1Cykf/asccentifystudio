# Asccentify Studio

The Asccentify Studio website: a Framer-designed site served by Next.js 16 on the Bun runtime.
Every page is prerendered to static HTML at build time; Framer's runtime hydrates and animates it in the browser.

## Run

Requires [Bun](https://bun.sh) 1.3+.

```sh
bun install
bun run dev        # http://localhost:3000
bun run build      # production build
bun run start      # serve the production build
bun run typecheck
```

Set `SITE_URL` to change the domain used in canonical URLs, social previews and the sitemap
(default `https://asccentify-studio.com`).

## Where things live

```
app/
  [[...path]]/route.ts   Serves every page (prerendered at build time)
  sitemap.ts, robots.ts  /sitemap.xml and /robots.txt
lib/
  site.ts                List of pages and the site URL. Add new pages here
  render-page.ts         Builds a page: expands includes, fixes SEO URLs
content/
  index.html, about.html, work/bsr.html, ...   One HTML file per page
  partials/site/         Our own shared code: footer, loader, notice, style overrides
  partials/framer/       Framer runtime snippets shared by several pages
public/assets/           Framer bundles, our custom modules (*.mjs), images, fonts, video
scripts/sync-footer.mjs  Re-renders the footer partials from public/assets/studio-footer.mjs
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

`/about`, `/about/` and `/about/index.html` all serve the same page without redirecting, because Framer's
router reads the address as typed. Unknown paths return 404.
