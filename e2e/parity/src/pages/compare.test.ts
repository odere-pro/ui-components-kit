import { mkdtempSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { writePng } from '../images/png.ts';
import { faultsOf } from './compare.ts';
import { looksOf } from './looks.ts';
import type { Shown } from './story-page.ts';

const image = (level: number): Buffer =>
  Buffer.from(writePng({ width: 1, height: 1, rgba: new Uint8Array([level, 0, 0, 255]) }));

const shown = (change: Partial<Shown> = {}): Shown => ({
  tree: '- button "Save"',
  image: image(10),
  status: 'success',
  ...change,
});

const folder = () => join(mkdtempSync(join(tmpdir(), 'pages-')), 'light', 'story');

it('2 equal pages have no fault', () => {
  expect(faultsOf(shown(), shown(), folder())).toEqual([]);
});

it('a change of 1 level in 1 pixel is a fault, and the images show it', () => {
  const path = folder();
  expect(faultsOf(shown(), shown({ image: image(11) }), path)).toEqual([
    '1 pixels differ by up to 1 levels, Astro 1x1, other 1x1',
  ]);
  expect(readdirSync(join(path, '..')).sort()).toEqual([
    'story-astro.png',
    'story-diff.png',
    'story-other.png',
  ]);
});

it.each([
  ['another name', '- button "Send"', 'has "- button "Send"" in the place of "- button "Save""'],
  [
    '1 more part',
    '- button "Save"\n- link "Help"',
    'has "- link "Help"" in the place of "nothing"',
  ],
  ['no part', '', 'has "" in the place of "- button "Save""'],
])('an accessibility tree with %s is a fault', (_, tree, text) => {
  expect(faultsOf(shown(), shown({ tree }), folder())).toEqual([`the accessibility tree ${text}`]);
});

it('a story that fails is a fault', () => {
  expect(faultsOf(shown(), shown({ status: 'error' }), folder())).toEqual([
    'a story ends with the status error',
  ]);
});

it('each story has 2 looks, and the default story has the classic theme and a small page also', () => {
  expect(looksOf('components-link--long').map(({ name }) => name)).toEqual(['light', 'dark']);
  expect(looksOf('components-link--default').map(({ name }) => name)).toEqual([
    'light',
    'dark',
    'classic-light',
    'classic-dark',
    'narrow-dark',
  ]);
});
