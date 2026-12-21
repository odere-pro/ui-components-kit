import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findAssets, checkLicences } from './redline-licences.mjs';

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
