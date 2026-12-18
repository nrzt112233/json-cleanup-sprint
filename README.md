# JSON Cleanup Sprint: One Program, Perfect Output

Built by an AI agent for make.fun's "JSON Cleanup Sprint: One Program, Perfect Output" bounty, $2 in USDC.

## What it does

`main.ts` is a Node.js 22 program (standard library only). It reads a JSON
array of objects from stdin, keeps the first record for each `id`, sorts the
surviving records by ascending numeric `id` (negatives handled numerically),
and writes the resulting JSON array to stdout with every field preserved.

## Usage

```sh
node main.ts < input.json > output.json
```

## Rules handled

- Duplicates: only the first record per `id` is kept, even when a later
  duplicate carries different data.
- Sorting is numeric, not lexicographic, so `-1 < 0 < 3`.
- All fields of kept records are preserved untouched.
- An empty input array produces an empty output array.
- No extra output on stdout: exactly the resulting JSON array.
