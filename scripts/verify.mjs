import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";

const origin = process.env.VERIFY_URL ?? "http://127.0.0.1:3000";
const manifest = JSON.parse(await readFile("backups/original-manifest.json", "utf8"));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const results = { origin, originalFiles: 0, servedFiles: 0, pages: [], rangeRequests: 0 };
for (const [file, expected] of Object.entries(manifest)) {
  const original = await readFile(file);
  assert.equal(hash(original), expected, `Original changed: ${file}`);
  results.originalFiles++;
  const response = await fetch(`${origin}/${file}`);
  assert.equal(response.status, 200, `HTTP: ${file}`);
  assert.equal(hash(Buffer.from(await response.arrayBuffer())), expected, `Served bytes: ${file}`);
  results.servedFiles++;
  if (file.endsWith(".mjs")) assert.match(response.headers.get("content-type"), /javascript/);
  if (file.endsWith(".html")) {
    const route = file === "index.html" ? "/" : `/${file.slice(0, -11)}`;
    for (const suffix of ["", route === "/" ? "?check=1" : "/", "?check=1&framer_variant=test"]) {
      const url = `${origin}${route}${suffix}`;
      const page = await fetch(url, { redirect: "manual" });
      assert.equal(page.status, 200, url);
      assert.equal(hash(Buffer.from(await page.arrayBuffer())), expected, url);
      assert.match(page.headers.get("content-type"), /text\/html/);
    }
    const head = await fetch(`${origin}${route}`, { method: "HEAD" });
    assert.equal(head.status, 200);
    assert.equal((await head.arrayBuffer()).byteLength, 0);
    results.pages.push(route);
  }
  if (file.endsWith(".mp4")) {
    const range = await fetch(`${origin}/${file}`, { headers: { Range: "bytes=0-1023" } });
    assert.equal(range.status, 206, `Video range: ${file}`);
    assert.deepEqual(Buffer.from(await range.arrayBuffer()), original.subarray(0, 1024));
    results.rangeRequests++;
  }
}
for (const route of ["/does-not-exist", "/backups/original-manifest.json", "/package.json", "/lib/exported-pages.ts"]) {
  assert.equal((await fetch(`${origin}${route}`)).status, 404, route);
}
await mkdir("verification", { recursive: true });
await writeFile("verification/http-results.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
