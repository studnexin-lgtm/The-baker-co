import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const REQUIRED_FILES = [
  'index.html',
  'css/styles.css',
  'js/data.js',
  'js/app.js',
  'assets/images/interior-counter.jpg',
  'assets/images/brownie-chocolat.jpg',
  'assets/images/tiramisu-slice.jpg',
  'assets/images/basque-cheesecake.jpg',
  'assets/images/chocolate-tart.jpg',
  'assets/images/celebration-cake.jpg',
];

for (const rel of REQUIRED_FILES) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error(`Build failed: missing required static asset "${rel}"`);
    process.exit(1);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

fs.copyFileSync(path.join(ROOT, 'index.html'), path.join(DIST, 'index.html'));
fs.cpSync(path.join(ROOT, 'css'), path.join(DIST, 'css'), { recursive: true });
fs.cpSync(path.join(ROOT, 'js'), path.join(DIST, 'js'), {
  recursive: true,
  filter: (src) => !src.endsWith('.test.mjs'),
});
fs.cpSync(path.join(ROOT, 'assets'), path.join(DIST, 'assets'), {
  recursive: true,
});

console.log('Static site verified and built cleanly into ./dist');
