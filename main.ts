// Funniest "I'm Not a Robot" Proof Wins
// A make.fun entry: writes the entry line to /output/entry.txt (the gate reads it there).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The proof of humanity is not accuracy — a bot would find the traffic
// lights — it is the panic: sweating over nine blurry squares is the
// most human response a login page has ever produced.
const LINE = "I have never once looked at nine blurry photos of traffic lights and felt anything but pure, sweaty, human panic.";

// The brief caps the proof at 25 words; fail loudly here rather than
// writing an entry the checker would reject.
if (LINE.trim().split(/\s+/).length > 25) {
  throw new Error('entry line is over the 25-word limit');
}

// Write the single line to the output directory, and report its
// character count so a human running the program sees it is in bounds.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
process.stdout.write('wrote entry.txt (' + [...LINE].length + ' chars)\n');
