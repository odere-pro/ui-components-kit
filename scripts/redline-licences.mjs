import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { trackedFiles } from './repo.mjs';

const LICENCES = 'docs/references/licences.md';
const FONT = /\.(woff2?|ttf|otf)$/i;
const THIRD_PARTY_DIR = new Set(['vendor', 'third-party']);

export function findAssets(files) {
  return files.filter((file) => {
    const parts = file.split('/');
    return FONT.test(file) || parts.slice(0, -1).some((part) => THIRD_PARTY_DIR.has(part));
  });
}

function tableCells(text) {
  const cells = new Set();
  for (const line of text.split('\n')) {
    if (!line.trim().startsWith('|')) continue;
    for (const cell of line.split('|')) {
      const clean = cell.trim().replace(/`/g, '').replace(/\/+$/, '');
      if (clean !== '') cells.add(clean);
    }
  }
  return cells;
}

function candidates(file) {
  const parts = file.split('/');
  const paths = [];
  for (let end = parts.length; end >= 1; end -= 1) paths.push(parts.slice(0, end).join('/'));
  return paths;
}

export function checkLicences(files, licences) {
  const assets = findAssets(files);
  if (assets.length === 0) return [];
  const cells = licences === null ? new Set() : tableCells(licences);
  return assets.filter((asset) => !candidates(asset).some((path) => cells.has(path)));
}

function main() {
  const root = process.cwd();
  const path = join(root, LICENCES);
  const licences = existsSync(path) ? readFileSync(path, 'utf8') : null;
  const missing = checkLicences(trackedFiles(root), licences);
  for (const file of missing) console.error(`${file}: no row in ${LICENCES}`);
  return missing.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
