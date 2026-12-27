import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { deflateSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { compareImages, type Sides } from './image-parity.ts';
import { readPng, writePng, type Picture } from './png.ts';
import { exceptions } from '../exceptions.ts';
import { astroSrc } from '../story-pairs.ts';
import { ownCode } from './own-code.ts';
import { isEqual, reportOf } from './report.ts';

let folders: Sides;
let dir: string;

const picture = (width: number, height: number, changes: Record<string, number[]> = {}) => {
  const rgba = new Uint8Array(width * height * 4).fill(200);
  for (const [place, colour] of Object.entries(changes)) {
    const [x = 0, y = 0] = place.split(',').map(Number);
    rgba.set(colour, (y * width + x) * 4);
  }
  return { width, height, rgba };
};

const save = (library: 'first' | 'second', path: string, image: Picture) => {
  const file = join(folders[library].folder, `${path}.png`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, writePng(image));
};

const both = (path: string, first: Picture, second = first) => {
  save('first', path, first);
  save('second', path, second);
};

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'image-parity-'));
  folders = {
    first: { name: 'Astro', folder: join(dir, 'astro') },
    second: { name: 'Svelte', folder: join(dir, 'svelte') },
    out: join(dir, 'out'),
  };
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('the parity of the images', () => {
  it('passes when each image has the same pixels', () => {
    both('light/a__default', picture(4, 3));
    both('dark/a__default', picture(4, 3));
    const parity = compareImages(folders);
    expect(isEqual(parity)).toBe(true);
    expect(reportOf(parity)).toBe(
      'images: 2 same, 0 different, 0 with own code, 0 only in Astro, 0 only in Svelte',
    );
    expect(existsSync(folders.out)).toBe(false);
  });

  it('fails on 1 pixel that differs by 1 level, and names the story, the look and the place', () => {
    both('dark/a__default', picture(4, 3), picture(4, 3, { '2,1': [200, 201, 200, 200] }));
    const parity = compareImages(folders);
    expect(isEqual(parity)).toBe(false);
    expect(reportOf(parity)).toContain(
      '  a--default\n    dark: 4x3: 1 px differ by up to 1 levels, from 2,1 to 3,2',
    );
  });

  it('writes the 2 images and the places that differ', () => {
    both('dark/a__default', picture(4, 3), picture(4, 3, { '2,1': [0, 0, 0, 255] }));
    compareImages(folders);
    const image = (name: string) =>
      readPng(readFileSync(join(folders.out, `dark/a__default-${name}.png`)));
    expect(image('astro')).toEqual(picture(4, 3));
    expect(image('svelte')).toEqual(picture(4, 3, { '2,1': [0, 0, 0, 255] }));
    const at = (1 * 4 + 2) * 4;
    expect([...image('diff').rgba.subarray(at, at + 4)]).toEqual([255, 0, 80, 255]);
  });

  it('counts the pixels that only the larger image has', () => {
    both('print/a__default', picture(4, 3), picture(4, 5));
    expect(reportOf(compareImages(folders))).toContain(
      'print: Astro 4x3, Svelte 4x5: 8 px differ by up to 0 levels, from 0,3 to 4,5',
    );
  });

  it('fails on an image that only 1 library has', () => {
    both('light/a__default', picture(1, 1));
    save('first', 'light/b__long', picture(1, 1));
    save('second', 'dark/c__default', picture(1, 1));
    const parity = compareImages(folders);
    expect(isEqual(parity)).toBe(false);
    expect(reportOf(parity)).toContain(
      'only in Astro: 1 image(s) of 1 story(s)\n  b--long: light\nonly in Svelte: 1 image(s) of 1 story(s)\n  c--default: dark',
    );
  });

  it('compares only the stories with a given name', () => {
    both('light/a__default', picture(1, 1));
    both('light/b__default', picture(1, 1), picture(2, 1));
    expect(compareImages(folders, (path) => path.includes('a__')).same).toEqual([
      'light/a__default',
    ]);
    expect(compareImages(folders, (path) => path.includes('a__')).differ).toEqual([]);
  });

  it('lets a page differ only when it is in the list of the pages with own code', () => {
    both('light/a__page', picture(1, 1), picture(2, 1));
    expect(isEqual(compareImages(folders))).toBe(false);
    const listed = compareImages(folders, undefined, ['a__page']);
    expect(isEqual(listed)).toBe(true);
    expect(reportOf(listed)).toContain('shows the code of its own library: 1 image(s)');
  });

  it('fails on a page of the list that is the same in the 2 libraries', () => {
    both('light/a__page', picture(1, 1));
    const parity = compareImages(folders, undefined, ['a__page']);
    expect(isEqual(parity)).toBe(false);
    expect(reportOf(parity)).toContain('take it out of own-code.ts');
  });

  it('lists the pages with an image of the exceptions of the HTML check, and no other page', () => {
    const files = [...new Set(exceptions.map(({ story }) => story))];
    const pages = files.flatMap((file) => {
      const source = readFileSync(join(astroSrc, file), 'utf8');
      if (source.includes("tags: ['visual-none']")) return [];
      const title = /^export default \{\s+title: '([^']+)'/m.exec(source)?.[1] ?? file;
      return [`${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}__page`];
    });
    expect([...ownCode].sort()).toEqual(pages.sort());
  });

  it('stops when a library has no image, so that an empty folder never passes', () => {
    save('first', 'light/a__default', picture(1, 1));
    expect(() => compareImages(folders)).toThrow('no Svelte image to compare');
    expect(() => compareImages(folders, () => false)).toThrow('no Astro image to compare');
  });
});

const STEP = 3;
const SIZE = 5;

const paeth = (a: number, b: number, c: number) => {
  const near = [a, b, c].map((value) => Math.abs(a + b - c - value));
  const least = Math.min(...near);
  return [a, b, c][near.indexOf(least)] as number;
};

const filteredPng = (rgb: number[], filter: number): Buffer => {
  const at = (x: number, y: number) => (x < 0 || y < 0 ? 0 : (rgb[y * SIZE * STEP + x] as number));
  const rows = Array.from({ length: SIZE }, (_, y) => [
    filter,
    ...Array.from({ length: SIZE * STEP }, (_, x) => {
      const [left, up, corner] = [at(x - STEP, y), at(x, y - 1), at(x - STEP, y - 1)];
      const guess = [0, left, up, (left + up) >> 1, paeth(left, up, corner)][filter] as number;
      return (at(x, y) - guess) & 255;
    }),
  ]);
  const chunk = (type: string, data: Buffer) => {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    return Buffer.concat([length, Buffer.from(type), data, Buffer.alloc(4)]);
  };
  const header = Buffer.from([0, 0, 0, SIZE, 0, 0, 0, SIZE, 8, 2, 0, 0, 0]);
  return Buffer.concat([
    writePng(picture(1, 1)).subarray(0, 8),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.from(rows.flat()))),
  ]);
};

describe('a PNG file', () => {
  const rgb = Array.from({ length: SIZE * SIZE * STEP }, (_, index) => (index * index * 7) & 255);

  it.for([0, 1, 2, 3, 4])('gives its pixels with the filter %i', (filter) => {
    const { rgba } = readPng(filteredPng(rgb, filter));
    expect([...rgba].filter((_, index) => index % 4 !== 3)).toEqual(rgb);
    expect([...rgba].filter((_, index) => index % 4 === 3)).toEqual(Array(SIZE * SIZE).fill(255));
  });

  it('stops on a file that it does not know', () => {
    expect(() => readPng(Buffer.from('GIF89a and more'))).toThrow('not a PNG file');
    const wide = filteredPng(rgb, 0);
    wide[8 + 8 + 8] = 16;
    expect(() => readPng(wide)).toThrow('the PNG format is not known: depth 16, colour 2');
  });
});
