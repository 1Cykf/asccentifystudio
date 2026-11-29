import { cp, mkdir } from "node:fs/promises";

// Copies only: the original export remains untouched and is the source of truth.
await mkdir("public/service", { recursive: true });
await cp("assets", "public/assets", { recursive: true });
for (const name of ["service-boot.mjs", "service-page.mjs"]) {
  await cp(`service/${name}`, `public/service/${name}`);
}
console.log("Original assets and service modules copied unchanged to public/.");
