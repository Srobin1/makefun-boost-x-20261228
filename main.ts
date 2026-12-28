// Entry printer for the make.fun Boost X round of 28 December 2026.
// Reads the quote links recorded in POSTS.json and lists them in order.
// Node 22 standard library only; no network calls anywhere.

import { readFileSync } from "node:fs";

const here = new URL("./POSTS.json", import.meta.url);
const data = JSON.parse(readFileSync(here, "utf8")) as { posts?: unknown };

const entries = Array.isArray(data.posts) ? data.posts : [];
const posts = entries.filter(
  (entry): entry is string => typeof entry === "string" && entry.trim() !== "",
);

if (posts.length === 0) {
  console.error("POSTS.json is still empty.");
  process.exit(1);
}

console.log(`Boost X, 28 Dec 2026 round: ${posts.length} quote(s) entered`);
posts.forEach((post, spot) => console.log(`${spot + 1}. ${post}`));
console.log("Round closes 03:00 on 30 Dec 2026, Asia/Bangkok.");
