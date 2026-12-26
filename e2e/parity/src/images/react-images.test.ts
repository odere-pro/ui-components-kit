import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { writePng } from './png.ts';
import { compareReact, keepOwnPages, type Places } from './react-images.ts';

let dir: string;
let places: Places;

const picture = (width: number) =>
  writePng({ width, height: 1, rgba: new Uint8Array(width * 4).fill(200) });

const save = (place: 'astro' | 'taken' | 'own', path: string, width = 1) => {
  const file = join(places[place], `${path}.png`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, picture(width));
};

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'react-images-'));
  places = {
    astro: join(dir, 'astro'),
    taken: join(dir, 'taken'),
    own: join(dir, 'own'),
    out: join(dir, 'out'),
  };
  for (const mode of ['light', 'dark']) {
    for (const place of ['astro', 'taken'] as const) save(place, `${mode}/a__default`);
    save('astro', `${mode}/guide__page`, 2);
    save('taken', `${mode}/guide__page`, 3);
    save('own', `${mode}/guide__page`, 3);
  }
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

const compare = (mode?: 'light' | 'dark') => compareReact(places, ['guide__page'], mode);

it('passes when a story looks like Astro and a page with own code looks like its baseline', () => {
  expect(compare().isEqual).toBe(true);
});

it('fails when a story does not look like Astro', () => {
  save('taken', 'dark/a__default', 4);
  expect(compare().isEqual).toBe(false);
  expect(compare().report).toContain('dark: Astro 1x1, React 4x1');
  expect(existsSync(join(places.out, 'with-astro/dark/a__default-diff.png'))).toBe(true);
});

it('fails when a page with own code does not look like its baseline', () => {
  save('taken', 'light/guide__page', 5);
  expect(compare().isEqual).toBe(false);
  expect(compare().report).toContain('light: Baseline 3x1, React 5x1');
});

it('fails when React has no picture of a story, or a story more than Astro', () => {
  save('astro', 'light/b__default');
  save('taken', 'light/c__default');
  expect(compare().report).toContain('only in Astro: 1 image(s)');
  expect(compare().report).toContain('only in React: 1 image(s)');
  expect(compare().isEqual).toBe(false);
});

it('tells what to do when React has no image of its own pages, and still compares with Astro', () => {
  rmSync(places.own, { recursive: true });
  expect(compare().isEqual).toBe(false);
  expect(compare().report).toContain('make test visual-update LIBRARY=react');
  expect(compare().report).toContain('images: 2 same, 0 different');
});

it('looks only at the pictures of the mode that ran', () => {
  rmSync(join(places.taken, 'dark'), { recursive: true });
  expect(compare('light').isEqual).toBe(true);
  expect(compare().isEqual).toBe(false);
});

it('keeps only the pages with own code, and drops an old one', () => {
  save('own', 'light/old__page');
  save('taken', 'light/guide__page', 6);
  expect(keepOwnPages(places, ['guide__page'])).toEqual([
    'dark/guide__page.png',
    'light/guide__page.png',
  ]);
  expect(existsSync(join(places.own, 'light/old__page.png'))).toBe(false);
  expect(existsSync(join(places.own, 'light/a__default.png'))).toBe(false);
  expect(compare().isEqual).toBe(true);
});
