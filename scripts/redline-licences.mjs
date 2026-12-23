import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { trackedFiles } from './repo.mjs';

const LICENCES = 'docs/references/licences.md';
const FONT = /\.(woff2?|ttf|otf)$/i;
const OPEN_LICENCES = new Set([
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'CC0-1.0',
  'ISC',
  'MIT',
  'OFL-1.1',
]);
const THIRD_PARTY_DIR = new Set(['vendor', 'third-party']);

export function findAssets(files) {
  return files.filter((file) => {
    const parts = file.split('/');
    return FONT.test(file) || parts.slice(0, -1).some((part) => THIRD_PARTY_DIR.has(part));
  });
}

const clean = (cell) => cell.trim().replace(/`/g, '').replace(/\/+$/, '');

function registerRows(text) {
  const rows = [];
  let header = null;
  text.split('\n').forEach((line, index) => {
    if (!line.trim().startsWith('|')) {
      header = null;
      return;
    }
    const cells = line.trim().split('|').slice(1).map(clean);
    if (header === null) header = cells.indexOf('Licence');
    else if (header > 0 && !/^:?-+:?$/.test(cells[0]))
      rows.push({ line: index + 1, path: cells[0], licence: cells[header] ?? '' });
  });
  return rows;
}

export function checkRows(text) {
  return registerRows(text).filter((row) => !OPEN_LICENCES.has(row.licence.split(',')[0].trim()));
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
  const paths = new Set(licences === null ? [] : registerRows(licences).map((row) => row.path));
  return assets.filter((asset) => !candidates(asset).some((path) => paths.has(path)));
}

function main() {
  const root = process.cwd();
  const path = join(root, LICENCES);
  const licences = existsSync(path) ? readFileSync(path, 'utf8') : null;
  const missing = checkLicences(trackedFiles(root), licences);
  for (const file of missing) console.error(`${file}: no row in ${LICENCES}`);
  const closed = licences === null ? [] : checkRows(licences);
  for (const row of closed)
    console.error(`${LICENCES}:${row.line}: "${row.licence}" is not on the list of open licences`);
  return missing.length + closed.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
