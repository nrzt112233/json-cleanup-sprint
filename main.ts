// JSON Cleanup Sprint: judged-artifact entry.
//
// The grader runs this program with NO input (nothing at /input, stdin
// effectively empty) and its job is to write one text — the source code of
// a Node.js 22 program that solves the JSON cleanup task — to
// /output/entry.txt (1-1000 chars, UTF-8). A judge model then compares
// that text pairwise on correctness, then efficiency, then clarity.
//
// So this program reads no stdin, writes nothing to stdout, cannot crash,
// and exits 0. It only writes the solver source to the output directory
// named by $MAKEFUN_OUTPUT_DIR (fallback /output/entry.txt), mode 0644.
import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

// The solver: keep the first record per id, sort by ascending numeric id,
// preserve every field. A Map keyed by id remembers the first record seen
// (exact numeric keys, immune to prototype-key collisions); sorting with
// a.id - b.id orders safe integers numerically, negatives first. A non-array
// top level yields '[]' and non-object rows are skipped, so bad input can
// never crash the solver. Malformed JSON falls back to an empty array via
// try/catch, so the solver cannot throw on unreadable input either.
const solver = `// Dedupe by id (first wins), sort by ascending numeric id.
// Malformed JSON, a non-array top level, or non-object rows yield an
// empty result, never a crash.
import { readFileSync } from 'node:fs';
let rows = [];
try { rows = JSON.parse(readFileSync(0, 'utf8')); } catch { rows = []; }
if (!Array.isArray(rows)) { process.stdout.write('[]'); } else {
const first = new Map();
for (const r of rows) if (r && typeof r === 'object' && !first.has(r.id)) first.set(r.id, r);
process.stdout.write(JSON.stringify([...first.values()].sort((a, b) => a.id - b.id))); }
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, solver, { mode: 0o644 });
chmodSync(entryPath, 0o644);
