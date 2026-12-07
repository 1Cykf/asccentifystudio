import { cp, rm } from "node:fs/promises";

// Copies only: the original export remains untouched and is the source of truth.
await rm("public/service", { recursive: true, force: true });
await cp("assets", "public/assets", { recursive: true });
console.log("Original assets copied unchanged to public/.");
