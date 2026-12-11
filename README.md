# Asccentify Studio

The Asccentify Studio website, built with Next.js 16 on the Bun runtime and deployed to Cloudflare as
static HTML. The site is moving off its original Framer export one page at a time:

- **Rebuilt in Next.js:** the home page, `/contact`, `/creative-posting`, `/website-development`,
  `/app-development`, `/privacy-policy` and `/terms-conditions`, in `app/`. Plain React components and Tailwind CSS, no Framer.
- **Still on the Framer export:** About, Work and the case studies, and the Product Design page,
  served from `content/*.html` and hydrated by Framer's runtime in `public/assets/`.
  Links from these pages to a Next.js page always do a full page load (see `lib/render-page.ts`), so
  Framer's router never shows its old copy of a page that has been rebuilt.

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
  contact/, creative-posting/, website-development/, app-development/, privacy-policy/, terms-conditions/   The other Next.js pages
  layout.tsx             Fonts, metadata and <html> for the Next.js pages
  fonts/                 Stack Sans, Fragment Mono and the wordmark font
  [...path]/route.ts     Serves the Framer pages in `bun run dev`
  sitemap.ts, robots.ts  /sitemap.xml and /robots.txt
components/              Nav, footer, hero, logo strip, CTA, section dots; home/, contact/, service/ for page sections
styles/globals.css       Tailwind setup: design tokens (@theme), page-state variants, scroll reveal
components/ui.ts         Class lists used in several places (buttons, section labels, page gutters)
lib/
  content.ts             Site copy: services, recent work cards, stats, logos, service steps. Edit text here
  contact.ts             Contact page copy, testimonials and FAQs
  legal.ts               Wording of the Privacy Policy and the Terms & Conditions
  seo.ts                 Titles, descriptions, keywords and structured data for the Next.js pages
  site.ts                Which pages are Next.js and which are Framer, Framer page titles, the site URL
  render-page.ts         Builds a Framer page: expands includes, fixes SEO URLs and titles
public/images/           Optimised images for the Next.js pages (WebP work previews, logos, avatars)
content/
  about.html, work/bsr.html, ...   One HTML file per Framer page
  partials/site/         Our own shared code: footer, loader, notice, style overrides
  partials/framer/       Framer runtime snippets shared by several pages
public/assets/           Framer bundles, our custom modules (*.mjs), images, fonts, video
scripts/build-static.ts  Builds out/ for Cloudflare
scripts/sync-footer.mjs  Re-renders the footer partials from public/assets/studio-footer.mjs
cloudflare/              _headers (caching), _redirects (old addresses) and the 404 page, copied into out/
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
