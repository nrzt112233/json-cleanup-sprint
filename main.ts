// JSON Cleanup: keep the first record per id, sort by ascending numeric id.
//
// Usage: node main.ts < input.json > output.json
// Reads a JSON array of objects from stdin and writes the cleaned JSON
// array to stdout. Standard library only, no extra output.
//
// Rules (inputs are always valid, ids are safe integers):
//   - Duplicates: only the first record for each id is kept, even when a
//     later duplicate carries different data.
//   - Order: surviving records are sorted by ascending numeric id, so
//     negative ids sort before zero and positives numerically, not as text.
//   - Fields: every field of every kept record is preserved untouched.
//   - An empty input array produces an empty output array.
import { readFileSync } from 'node:fs';

// Read all of stdin (fd 0) as UTF-8 text.
const input = readFileSync(0, 'utf8');

// Parse the input array. A Map keyed by id remembers the first record
// seen for each id; a Map (rather than a plain object) keeps numeric
// keys exact and is immune to prototype-key collisions.
const records = JSON.parse(input);
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Sort by ascending numeric id. Subtracting two safe integers is exact,
// so this orders negatives, zero and positives numerically.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);

// Write exactly the resulting JSON array to stdout.
process.stdout.write(JSON.stringify(cleaned) + '\n');
