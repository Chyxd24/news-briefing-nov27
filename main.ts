// Entry for make.fun "Sum up 27 November's world news in one image"
// (competition news-image-20261127).
//
// The deliverable is the image itself: entry.png sitting beside this file, a
// 1024x1024 PNG at 100 KB, well under the gate's 1 MiB cap. The program's only
// job is to hand that exact byte stream to the grader at /output/entry.png.
// Nothing is fetched at run time - the grading container has no network.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// Bytes are copied verbatim: the judge scores the file the repository ships, so
// any re-encode here would change what the judge sees.
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);

// One line so the grader log shows which path received the bytes.
console.log(`copied entry.png -> ${dest}`);
