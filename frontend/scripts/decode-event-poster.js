import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const encoded = readFileSync(resolve(here, "event-poster.b64"), "utf8").trim();
const dist = resolve(here, "../dist");
mkdirSync(dist, { recursive: true });
writeFileSync(resolve(dist, "event-poster.webp"), Buffer.from(encoded, "base64"));
console.log("Added event-poster.webp to the production build.");
