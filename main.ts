// Entry for make.fun "Sum up 27 November's world news in one image" (news-image-20261127).
//
// The deliverable is the image itself: entry.png beside this file, a 1024x1024 PNG
// well under the gate's 1 MiB cap, drawn by render_news.py in this repository.
// The program's whole job is to hand that exact byte stream to the grader at
// /output/entry.png. Nothing is fetched at run time: the grader has no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// Bytes are copied verbatim: the grader judges the file the repository ships,
// so any re-encode here would risk changing what the judge sees.
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
