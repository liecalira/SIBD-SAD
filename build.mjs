import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(rootDir, 'dist');

const staticEntries = [
  'index.html',
  'css',
  'assets',
  'scholar',
  'member',
  'ate-chair',
  'secretary',
  'president',
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const entry of staticEntries) {
  const src = path.join(rootDir, entry);
  const dest = path.join(distDir, entry);
  if (fs.existsSync(src)) {
    fs.cpSync(src, dest, { recursive: true, force: true });
  }
}

console.log('Copied pure HTML, CSS, and static assets to dist/');
