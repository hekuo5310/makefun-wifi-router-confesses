// 9:47 Every Night — entry for u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: the exact minute (9:47) sells the grudge.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = "I die every night at 9:47 because that's when you start the movie, and frankly, after six years of your buffering, I wanted you to feel it too.";
// Gate cap for this bounty is 280 characters.
const cap = 280;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
