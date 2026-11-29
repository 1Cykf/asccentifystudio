import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Read-only comparison server, limited to files recorded before migration.
const manifest = JSON.parse(await readFile("backups/original-manifest.json", "utf8"));
const types = { ".html": "text/html; charset=utf-8", ".mjs": "text/javascript", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".mp4": "video/mp4", ".json": "application/json" };
createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname).replace(/^\//, "");
    const file = Object.hasOwn(manifest, pathname) ? pathname : `${pathname.replace(/\/$/, "")}${pathname ? "/" : ""}index.html`;
    if (!Object.hasOwn(manifest, file)) { response.writeHead(404).end("Not Found"); return; }
    const data = await readFile(file);
    const headers = { "Content-Type": types[path.extname(file)] ?? "application/octet-stream", "Accept-Ranges": "bytes" };
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
    if (range) {
      const start = Number(range[1]); const end = Math.min(Number(range[2] || data.length - 1), data.length - 1);
      response.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${data.length}`, "Content-Length": end - start + 1 });
      response.end(request.method === "HEAD" ? undefined : data.subarray(start, end + 1));
    } else {
      response.writeHead(200, { ...headers, "Content-Length": data.length });
      response.end(request.method === "HEAD" ? undefined : data);
    }
  } catch { response.writeHead(500).end(); }
}).listen(3001, "127.0.0.1", () => console.log("Original export baseline: http://127.0.0.1:3001"));
