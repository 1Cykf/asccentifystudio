# Asccentify Studio — Next.js runtime-preserving migration

This application runs on Next.js 16 with strict TypeScript and App Router route handlers. The original Framer export is the source of truth. All original HTML, CSS, scripts, fonts, images and videos remain unchanged in their original locations.

## Run

```sh
npm ci
npm run dev
```

For production:

```sh
npm run build
npm run start
```

Use the address printed by Next.js. To bind explicitly to IPv4 for local verification:

```sh
npm run start -- --hostname 127.0.0.1 --port 3000
```

## Architecture

- `app/[[...path]]/route.ts` serves the 11 exported pages through the Next.js App Router.
- `lib/exported-pages.ts` contains the typed route allowlist. It serves each original HTML document byte-for-byte, preserving script execution order, inline styles, metadata and markup.
- Framer remains the sole browser renderer and retains its original router, transitions and integrations. No Next.js hydration, wrapper DOM, iframe, CSS reset, image optimization or replacement navigation is injected into the exported pages.
- `scripts/prepare-assets.mjs` copies assets and the two service modules to `public/` before development or build. Original files are never moved or modified. Next.js serves these files with native static-file and video range support.
- TypeScript covers the Next.js integration. Compiled Framer components remain JavaScript; this is intentionally not a native TSX component reconstruction.
- Original slashless, trailing-slash and `index.html` URLs are accepted without redirects. Query strings remain visible to the original runtime. Unknown URLs return 404.
- No backend, database or environment configuration was supplied. Existing external Framer form and Spline endpoints are unchanged.
- Production must include the original HTML files and generated `public/` folder. The Next.js configuration explicitly includes all 11 HTML files in output tracing and excludes the backup from that traced dependency set. This project requires a Next.js Node server; it is not configured for `output: "export"`.

Next.js supports returning complete HTML responses from [App Router route handlers](https://nextjs.org/docs/app/getting-started/route-handlers).

## Backup and verification

Before any project changes, all 614 original files were archived to `backups/original-20261129-230925.zip`. The archive was checked for corruption and every archived file was compared with its original SHA-256 hash. `backups/original-manifest.json` records these hashes. Keep this backup separately when deploying.

```sh
npm run typecheck
# With the production server running at http://127.0.0.1:3000:
npm run verify
```

`VERIFY_URL` can select a different test server. Verification checks original-file integrity, exact served bytes for every file, all 11 routes and URL forms, query strings, HEAD responses, module MIME types, video range requests and protection of non-public project files. Results are written to `verification/http-results.json`.

For manual browser comparison, `node scripts/baseline-server.mjs` serves the unchanged original files on `http://127.0.0.1:3001`. It only serves files in the original manifest. Compare with the Next.js production server at matching desktop/tablet/mobile viewport sizes, including menus, scrolling, transitions, project interactions and form validation.

See `MIGRATION-VERIFICATION.md` for actual results and remaining verification limits.
"# asccentifystudio" 
