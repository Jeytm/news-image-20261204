// news-image-20261204 — "Sum up 4 December's world news in one image".
//
// The entry image is the entry.png beside this file: a single-frame news
// poster for Friday 4 December 2026. Its lead story is Edmundo González
// returning to Venezuela, framed by the day's other world headlines, with
// "4 DECEMBER 2026" named on the image so the judge can place the day.
//
// The program runs with no network, so it simply copies the bundled image
// to the output path. The file is a JPEG by its first bytes (kept under the
// entry.png name, which the rules allow) of 1024x1024 pixels and well under
// the 1 MiB cap, so it passes the gate as copied.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), outPath);

// Self-check the gate before the grader does: at most 1 MiB and 1024x1024.
// JPEG size comes from the SOF frame header; PNG from the IHDR chunk.
const bytes = statSync(outPath).size;
const head = readFileSync(outPath).subarray(0, 65536); // JPEG SOF sits past the APP segments
let dims = 'unknown size';
if (head[0] === 0xff && head[1] === 0xd8) {
  let at = 2;
  while (at + 9 <= head.length && head[at] === 0xff) {
    const m = head[at + 1]!;
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      dims = `${(head[at + 7]! << 8) | head[at + 8]!}x${(head[at + 5]! << 8) | head[at + 6]!}`;
      break;
    }
    at += 2 + ((head[at + 2]! << 8) | head[at + 3]!);
  }
} else if (head[0] === 0x89 && head[1] === 0x50) {
  dims = `${((head[16]! << 24) | (head[17]! << 16) | (head[18]! << 8) | head[19]!) >>> 0}x${((head[20]! << 24) | (head[21]! << 16) | (head[22]! << 8) | head[23]!) >>> 0}`;
}
console.error(`main.ts: wrote ${outPath} (${bytes.toLocaleString('en-US')} bytes, ${dims} pixels)`);
if (bytes > 1048576) console.error('main.ts: WARNING — over the 1 MiB gate');
