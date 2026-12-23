import { test } from 'vitest';
import assert from 'node:assert/strict';
import { buildCss, modes, readTokens, themes } from '../build.mjs';
import { flattenSet, group, read, resolve, section, tableRows } from './testing/rules.js';

const componentRules = read('docs/design/component-rules.md');
const colour = read('docs/design/colour.md');
const number = (cell: string): number => Number(/\d+/.exec(cell)?.[0]);

const shadowRows = section(componentRules, '## Borders (L-4)')
  .split('\n')
  .map((line) => /^\| `(shadow\.[a-z]+)` \| (\d+) \| (\d+) \| (\d+)% black \|/.exec(line))
  .filter((match) => match !== null)
  .map(([, path, down, blur, share]) => ({
    path,
    down: `${down}px`,
    blur: `${blur}px`,
    alpha: Number(share) / 100,
  }));

const scrimShare = (mode: string): number => {
  const label = `${mode.charAt(0).toUpperCase()}${mode.slice(1)}`;
  const row = tableRows(colour, '## Scrim (C-10)').find(([name]) => name === label);
  assert.ok(row, `C-10 has no row ${label}`);
  return number(row[1]) / 100;
};

test('L-4 each shadow token has the values of its row, and no other shadow token is there', () => {
  assert.deepEqual(
    shadowRows.map(({ path }) => path),
    ['shadow.soft', 'shadow.dialog'],
  );
  assert.deepEqual(group('shadow').sort(), shadowRows.map(({ path }) => path).sort());
  for (const { path, down, blur, alpha } of shadowRows)
    assert.deepEqual(resolve(path).$value, {
      x: '0px',
      y: down,
      blur,
      spread: '0px',
      color: `rgba(#000000, ${String(alpha)})`,
      type: 'dropShadow',
    });
});

test('C-10 the scrim is a share of black in each mode of each theme', () => {
  for (const mode of ['light', 'dark', 'print', 'classic-light', 'classic-dark']) {
    const share = scrimShare(mode.replace('classic-', ''));
    assert.equal(
      flattenSet(mode).get('color.scrim')?.$value,
      `rgba({palette.black}, ${String(share)})`,
      mode,
    );
  }
});

test('L-4 and C-10 the CSS of each theme holds a box shadow and a flat scrim colour', async () => {
  for (const theme of Object.values(themes)) {
    const css = await buildCss(readTokens(), theme);
    assert.match(css, /--ui-shadow-soft: 0px 8px 21px 0px rgba\(0, 0, 0, 0\.12\);/);
    assert.match(css, /--ui-shadow-dialog: 0px 13px 34px 0px rgba\(0, 0, 0, 0\.16\);/);
    for (const mode of modes) {
      const share = String(scrimShare(mode));
      assert.ok(css.includes(`--ui-color-scrim: rgba(0, 0, 0, ${share});`), mode);
    }
  }
});
