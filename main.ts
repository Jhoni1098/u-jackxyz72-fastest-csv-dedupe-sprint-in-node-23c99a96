import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `// main.mjs: CSV dedupe. Header once, exact duplicates removed,
// first occurrence and order kept. One read, one pass, one Set
// lookup per row, one write: O(n), no per-row string building.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const id = process.argv[2] ?? "entry";
const inPath = process.env.INPUT_PATH ?? \`/input/\${id}.in\`;
const outPath = process.env.OUTPUT_PATH ?? \`/output/\${id}.out\`;

const text = readFileSync(inPath, "utf8");
const lines = text ? text.split(/\\r?\\n/) : [];
if (lines.at(-1) === "") lines.pop(); // ignore one trailing empty line

const seen = new Set();
const out = lines.length ? [lines[0]] : [];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i]; // whole line is the key: exact match only
  if (seen.size !== seen.add(row).size) out.push(row); // new row only
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, out.length ? out.join("\\n") + "\\n" : "");
`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry);
