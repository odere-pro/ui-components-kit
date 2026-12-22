import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findAssets, checkLicences, checkRows } from './redline-licences.mjs';

const table =
  '| Path | Licence |\n|---|---|\n| `vendor/icons/` | MIT |\n| `fonts/a.woff2` | OFL-1.1 |\n';

test('P0-1b RL-3 findAssets picks fonts and vendor or third-party files', () => {
  const files = [
    'src/a.ts',
    'fonts/a.woff2',
    'x/B.TTF',
    'vendor/icons/a.svg',
    'p/third-party/d.json',
    'c.otf',
    'f.woff',
  ];
  assert.deepEqual(findAssets(files), [
    'fonts/a.woff2',
    'x/B.TTF',
    'vendor/icons/a.svg',
    'p/third-party/d.json',
    'c.otf',
    'f.woff',
  ]);
});

test('P0-1b RL-3 passes when there are no assets', () => {
  assert.deepEqual(checkLicences(['src/a.ts'], null), []);
});

test('P0-1b RL-3 passes when each file or its folder has a table row', () => {
  assert.deepEqual(checkLicences(['fonts/a.woff2', 'vendor/icons/a.svg'], table), []);
});

test('P0-1b RL-3 fails with the path when a row is missing', () => {
  assert.deepEqual(checkLicences(['fonts/a.woff2', 'fonts/b.woff2'], table), ['fonts/b.woff2']);
});

test('P0-1b RL-3 fails each asset when the licence file is missing', () => {
  assert.deepEqual(checkLicences(['fonts/a.woff2'], null), ['fonts/a.woff2']);
});

test('P0-1b RL-3 ignores a path that is named only outside a table row', () => {
  assert.deepEqual(checkLicences(['fonts/a.woff2'], 'see fonts/a.woff2 later\n'), [
    'fonts/a.woff2',
  ]);
});

test('L-16 RL-3 an asset whose row is in a table with no licence column fails', () => {
  const bare = '| Path | Note |\n|---|---|\n| `fonts/a.woff2` | MIT |\n';
  assert.deepEqual(checkLicences(['fonts/a.woff2'], bare), ['fonts/a.woff2']);
});

test('L-16 RL-3 checkRows accepts an open licence with a note after a comma', () => {
  const rows =
    '| Path | Licence |\n|---|---|\n| `a` | `OFL-1.1`, no Reserved Font Name |\n| b | MIT |\n';
  assert.deepEqual(checkRows(rows), []);
});

test('L-16 RL-3 checkRows reports each row with a licence that is not open', () => {
  const cells = ['Proprietary', '', '`MIT` AND Proprietary', 'CC-BY-NC-4.0', 'mit-like'];
  const rows = ['| Path | Licence |', '|---|---|', '| `ok` | MIT |'];
  for (const cell of cells) rows.push(`| \`x\` | ${cell} |`);
  assert.deepEqual(
    checkRows(rows.join('\n')).map((item) => item.line),
    [4, 5, 6, 7, 8],
  );
});

test('L-16 RL-3 the register of this repo passes, and fails with a closed licence', () => {
  const text = readFileSync(new URL('../docs/references/licences.md', import.meta.url), 'utf8');
  assert.deepEqual(checkRows(text), []);
  assert.ok(checkRows(text.replaceAll('OFL-1.1', 'Proprietary')).length > 0);
});
