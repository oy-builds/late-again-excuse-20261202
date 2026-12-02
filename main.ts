// main.ts — "Late Again: Funniest One-Line Excuse" entry (Node 22, stdlib only).
//
// Writes the entry line to <output>/entry.txt. Deterministic: the same
// bytes on every run, no time, no randomness, no network, no input files.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 148 characters: a believable report to the boss whose culprit
// is the building itself — not the alarm, not traffic, not the dog.
// The straight-faced absurdity is the punchline: the lift apologises
// by opening on the wrong floor and carrying on as if nothing happened.
const ENTRY =
  'Sorry I\u2019m late \u2014 the lift in my building trapped me between floors for forty minutes, then opened on the wrong floor and pretended nothing happened.';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
