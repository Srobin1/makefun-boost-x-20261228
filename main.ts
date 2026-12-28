// Boost X round 28 Dec 2026: prints the entered post links from POSTS.json.
// Node 22 standard library only; run with: node main.ts
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as {
  posts: string[];
};

console.log("make.fun Boost X daily 20261228-2000");
manifest.posts.forEach((link, index) => {
  console.log(`post ${index + 1}: ${link}`);
});
console.log(`${manifest.posts.length} post(s) entered so far`);
