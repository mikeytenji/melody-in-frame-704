import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'entry.png');
if (!fs.existsSync(src)) {
  console.error('Error: entry.png not found next to main.ts — render the melody card first.');
  process.exit(1);
}
const size = fs.statSync(src).size;
if (size === 0 || size > 1048576) {
  console.error(`Error: entry.png size ${size} bytes is outside the allowed range (1 to 1048576 bytes).`);
  process.exit(1);
}
const rawOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOut ? (path.isAbsolute(rawOut) ? rawOut : path.resolve(here, rawOut)) : '/output';
fs.mkdirSync(outDir, { recursive: true });
const dest = path.join(outDir, 'entry.png');
fs.copyFileSync(src, dest);
console.log(`Wrote ${dest}`);
