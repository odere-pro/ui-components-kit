import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { typedValues } from './typed-values.ts';

const guide = fileURLToPath(new URL('..', import.meta.url));
const files = globSync(['pages/**/*.{svelte,ts,css}', 'kit/example/*.svelte'], { cwd: guide });
const typedIn = (text: string): string[] => typedValues(text).map(({ typed }) => typed);

describe('GK-1 a guide page types no value that a token holds', () => {
  it('reads the example page too, so the check is never empty', () => {
    expect(files).toContain('kit/example/KitExample.svelte');
  });

  it.each(files)('%s', (file) => {
    const found = typedValues(readFileSync(`${guide}${file}`, 'utf8')).map(
      ({ line, typed, fix }) => `line ${String(line)}: "${typed}": ${fix}`,
    );
    expect(found).toEqual([]);
  });
});

describe('GK-2 the check finds each form of a typed value', () => {
  it.each([
    ['<p>The seal is #BD4D00.</p>', '#BD4D00'],
    ['color: #fff;', '#fff'],
    ['a fill of rgba(13, 13, 13, 0.07)', 'rgba(1'],
    ['<td>4.97:1</td>', '4.97:1'],
    ['at least 3 : 1', '3 : 1'],
    ['Put 8 px between them', '8 px'],
    ['gap: 21px;', '21px'],
  ])('%s', (text, typed) => {
    expect(typedIn(text)).toEqual([typed]);
  });

  it.each([
    '<a href="#fade">Fade</a>',
    'The page works at 1440 px.',
    'grid-template-columns: 2fr 1fr;',
    'It starts at 10:15.',
    '&#169; 2026',
    'const id = "#add-a-page";',
  ])('leaves "%s" alone', (text) => {
    expect(typedIn(text)).toEqual([]);
  });
});
