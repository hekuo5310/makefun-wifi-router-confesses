// 9:47 Every Night — the Wi-Fi router finally confesses.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A precise minute sells the grudge: the router has kept score for
// six years of buffering and chooses movie night for revenge.
const entry =
  "I die every night at 9:47 because that's when you start the movie, " +
  'and frankly, after six years of your buffering, I wanted you to feel it too.';

// Draft notes: routers usually die vaguely at night, so naming
// 9:47 makes the confession feel observed rather than invented.
// Six years of buffering gives the router a motive, and wanting
// the owner to feel it turns a technical failure into a small,
// deliberate act of revenge.
// Gate cap for this bounty: 280 characters.
const cap = 280;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
