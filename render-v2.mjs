import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(here, 'melody-v2.html');
const outPath = path.join(here, 'entry-v2cand.png');
const chrome = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const profile = fs.mkdtempSync('/tmp/melody-chrome-');

const args = [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--hide-scrollbars',
  `--user-data-dir=${profile}`,
  '--window-size=1024,1024',
  `--screenshot=${outPath}`,
  `file://${htmlPath}`,
];

const code = await new Promise((resolve) => {
  const child = spawn(chrome, args, { stdio: 'ignore' });
  child.on('error', () => resolve(1));
  child.on('close', (c) => resolve(c ?? 1));
});
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
if (code !== 0) { console.error('chromium failed'); process.exit(1); }
if (!fs.existsSync(outPath)) { console.error('no output'); process.exit(1); }
console.log('rendered');
