// Re-renders the footer component (public/assets/studio-footer.mjs) into the two
// server-rendered footer partials every page includes. Run after editing the footer:
//   bun run sync:footer
import { readFile, writeFile, unlink } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "public/assets/studio-footer.mjs"), "utf8");

// The browser module imports Framer's bundled React; swap in the real one for server rendering.
const serverSource =
  `import { createElement } from "react";\n` +
  source
    .replace(
      /import\s*\{[^}]+\}\s*from\s*["']\.\/react\.[^"']+["'];?/,
      "const initReactRuntime = () => {}; const h = createElement;",
    )
    .replace(/^initReactRuntime\(\);?$/m, "");

const tmp = path.join(root, "scripts", "_footer.tmp.mjs");
await writeFile(tmp, serverSource, "utf8");
try {
  const { StudioFooter } = await import(`${pathToFileURL(tmp).href}?t=${Date.now()}`);
  for (const [name, isLight] of [["footer-dark", false], ["footer-light", true]]) {
    const html = renderToStaticMarkup(createElement(StudioFooter, { isLight }));
    await writeFile(path.join(root, "content/partials/site", `${name}.html`), html, "utf8");
    console.log(`Wrote content/partials/site/${name}.html (${html.length} chars)`);
  }
} finally {
  await unlink(tmp).catch(() => {});
}
