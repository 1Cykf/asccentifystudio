# Migration verification

## Completed

- Original backup: 614 files, 155,340,415 uncompressed bytes; ZIP integrity and SHA-256 contents verified before migration.
- Next.js production build: passed without warnings after restricting HTML output tracing.
- Strict TypeScript check: passed.
- Original source integrity: all 614 files still match the pre-migration hashes.
- HTTP preservation: all 614 files served by Next.js match the original hashes byte-for-byte.
- All 11 routes return the original HTML with the expected content type: `/`, `/about`, `/contact`, `/pp`, `/service`, `/work`, `/work/bsr`, `/work/ewm`, `/work/gorilla`, `/work/index`, `/work/kadenco`.
- Original `index.html` URLs, trailing-slash forms, query strings and HEAD requests: passed.
- All 24 MP4 assets: partial-content requests return the correct original byte ranges.
- JavaScript module content types: passed.
- Unknown URLs, backup files, package configuration and integration source files: not publicly served.
- Production file tracing includes all 11 HTML files and does not include backup files.
- Dependency installation audit reported zero vulnerabilities.

## Existing export gaps

A static audit found seven missing dynamically imported modules. These are absent from the original backup, not files removed during migration:

| Missing file under `assets/` | Referencing behavior |
| --- | --- |
| `chunk.sFqYMxFT.ueeFYsVh.mjs` | Framer combined CSS loader |
| `TbdGuIcgV0PK5FDSQZ_viZBz4gOde3sQTSJaPaw2RR4.YRbyRwxq.mjs` | Framer snippets loader |
| `cZi4S10-XJ0EAOflpciBHYUmvoGzaxVEaNqHP--H5Rs.CEaQlelL.mjs` | Not-found page and `/404` |
| `JYpZ5VVGFgU3Kb9zW7tDXopbo-eJ0eiT12wsfXc1j-A.D7-Yntnu.mjs` | `/thank-you` |
| `KE6Tjxz1wzZ8bC_NPf4I89-9f77MEnwuvJOB7-tlNb8.Ct0xoBRj.mjs` | `/pl/thank-you` |
| `dv6vfgn8ZiR7PaynLEvph5O4qVBTDFmDN1sXdQt5GWU.yyMg6P-N.mjs` | `/pl/work/index` |
| `hnhFFlgb-jw4jzAO4YqNXlJm42aLegrQ6rxxU44di_A.CkQWq8Yd.mjs` | `/pl/404` |

The export also references routes outside the 11 supplied HTML pages. No replacement pages or modules were invented. Whether a missing dynamic module is loaded depends on the runtime interaction. The contact success flow therefore cannot be certified as complete.

## Not verified

Browser preview access was denied, then denied again by a saved permission or managed policy after the user authorized proceeding. No alternate browser surface was used to bypass that restriction.

Consequently, desktop/mobile screenshots, pixel comparisons, animation playback, menus, project interactions, browser-console errors and contact-form validation were not verified in a browser. Successful contact delivery was not tested, and no test message was submitted. External Framer/Spline service availability and origin restrictions remain unverified.

Byte-identical HTML and assets establish preservation of the supplied application files, not proof that every original feature works. Full visual and interaction acceptance remains pending browser access and, where needed, restoration of missing original modules.
