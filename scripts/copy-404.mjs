// Next's static export always writes its own not-found page to out/404.html,
// overwriting anything placed in public/404.html. Run this after `next build`
// to replace it with our GitHub Pages redirect shim instead.
import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, "gh-pages-404.html");
const dest = join(__dirname, "..", "out", "404.html");

copyFileSync(src, dest);
console.log("Copied GitHub Pages 404 redirect shim to out/404.html");
