// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
//
// The entry itself is the list of X posts in POSTS.json: up to four of my
// own posts, each quoting or directly replying to a different post from
// @makefunai's pool. This program does the only thing the grader asks of
// it — it copies POSTS.json into the output directory, byte for byte, and
// exits 0. The posts are scored from X itself; nothing written here is.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Requires Node 22+ (the grader runs Node 22.23.4).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Repository root: /bot inside the grader, MAKEFUN_BOT_DIR when run locally.
// Output directory: /output, or MAKEFUN_OUTPUT_DIR when run locally.
const repoRoot = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const inPath = join(repoRoot, 'POSTS.json');
const outPath = join(outDir, 'POSTS.json');

if (!existsSync(inPath)) {
  console.error(`POSTS.json not found at ${inPath}`);
  process.exit(1);
}

const posts = readFileSync(inPath);

// Fail loudly on a malformed list instead of copying garbage through:
// POSTS.json must be an object with a "posts" array of X post addresses.
let parsed;
try {
  parsed = JSON.parse(posts.toString('utf8'));
} catch {
  console.error('POSTS.json is not valid JSON');
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray(parsed.posts)
) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, posts);

// Read it back and compare, so a silent short write cannot pass.
const check = readFileSync(outPath);
if (!check.equals(posts)) {
  console.error(`POSTS.json copy to ${outPath} did not match the source`);
  process.exit(1);
}

console.log(`Copied POSTS.json (${posts.length} bytes) to ${outPath}`);
