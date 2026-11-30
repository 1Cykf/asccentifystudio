// SSR sync: renders StudioFooter and patches all HTML files
import { readFile, writeFile, unlink } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const footerSrc = await readFile(path.join(root, "assets/studio-footer.mjs"), "utf8");

// Patch bundled react import → real React for SSR
const patchedSrc = `import { createElement } from "react";\n` + footerSrc.replace(
  /import\s*\{[^}]+\}\s*from\s*["']\.\/react\.[^"']+["'];?/,
  `const initReactRuntime = () => {}; const h = createElement;`
).replace(
  /^initReactRuntime\(\);?$/m,
  "// initReactRuntime skipped in SSR"
);

const tmpPath = path.join(root, "scripts", "_ssr_tmp_footer.mjs");
await writeFile(tmpPath, patchedSrc, "utf8");

const tmpUrl = pathToFileURL(tmpPath).href + "?t=" + Date.now();
const { StudioFooter } = await import(tmpUrl);

const darkHtml  = renderToStaticMarkup(createElement(StudioFooter, { isLight: false }));
const lightHtml = renderToStaticMarkup(createElement(StudioFooter, { isLight: true }));
console.log("Dark HTML length:", darkHtml.length);
console.log("Light HTML length:", lightHtml.length);

const htmlFiles = [
  "index.html",
  "about/index.html",
  "contact/index.html",
  "pp/index.html",
  "terms/index.html",
  "service/index.html",
  "work/index.html",
  "work/bsr/index.html",
  "work/ewm/index.html",
  "work/gorilla/index.html",
  "work/index/index.html",
  "work/kadenco/index.html",
];

const lightPages = new Set([
  "work/bsr/index.html",
  "work/ewm/index.html",
  "work/gorilla/index.html",
  "work/kadenco/index.html",
  "work/index/index.html",
]);

let patched = 0, skipped = 0;

for (const rel of htmlFiles) {
  const filePath = path.join(root, rel);
  let content;
  try { content = await readFile(filePath, "utf8"); }
  catch { console.warn("SKIP (missing):", rel); skipped++; continue; }

  const replacement = lightPages.has(rel) ? lightHtml : darkHtml;
  let updated = content;

  // Replace new wrapper format (asc-ft-wrap div … closing </footer></div>)
  updated = updated.replace(/<div class="asc-ft-wrap"[\s\S]*?<\/footer><\/div>/g, replacement);
  // Replace old footer element
  updated = updated.replace(/<footer[^>]*class="asc-footer"[\s\S]*?<\/footer>/g, replacement);

  if (updated === content) {
    console.warn("NO MATCH:", rel);
    skipped++;
    continue;
  }

  await writeFile(filePath, updated, "utf8");
  console.log("PATCHED:", rel);
  patched++;
}

try { await unlink(tmpPath); } catch {}
console.log(`\nResult: ${patched} patched, ${skipped} skipped`);
