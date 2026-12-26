import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { differenceOf } from '../images/difference.ts';
import { readPng, writePng } from '../images/png.ts';
import { looksOf, type Look } from './looks.ts';
import { serve } from './site.ts';
import { showStory, type Shown } from './story-page.ts';
import type { Rename } from './words.ts';

export type Fault = { story: string; look: string; detail: string };
export type Result = { pages: number; faults: Fault[] };
type WordsOf = (file: string) => readonly Rename[];
export type Folders = { astro: string; other: string; out: string; words?: WordsOf };

const TABS = 4;
export const WHOLE_TILES = '--disable-partial-raster';

const treeFault = (first: string, second: string): string[] => {
  if (first === second) return [];
  const [one, two] = [first.split('\n'), second.split('\n')];
  const at = one.findIndex((line, i) => line !== two[i]);
  const place = at === -1 ? one.length : at;
  const [astro = 'nothing', other = 'nothing'] = [one[place], two[place]];
  return [`the accessibility tree has "${other.trim()}" in the place of "${astro.trim()}"`];
};

const lookFault = (first: Shown, second: Shown, path: string): string[] => {
  if (first.image.equals(second.image)) return [];
  const difference = differenceOf(readPng(first.image), readPng(second.image));
  if (difference === undefined) return [];
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(`${path}-astro.png`, first.image);
  writeFileSync(`${path}-other.png`, second.image);
  writeFileSync(`${path}-diff.png`, writePng(difference.picture));
  const { sizes, pixels, levels } = difference;
  return [
    `${pixels} pixels differ by up to ${levels} levels, Astro ${sizes[0]}, other ${sizes[1]}`,
  ];
};

export const faultsOf = (first: Shown, second: Shown, path: string): string[] => [
  ...[first, second]
    .filter(({ status }) => status !== 'success')
    .map(({ status }) => `a story ends with the status ${status}`),
  ...treeFault(first.tree, second.tree),
  ...lookFault(first, second, path),
];

export const comparePages = async (
  { astro, other, out, words }: Folders,
  isWanted: (story: string) => boolean = () => true,
): Promise<Result> => {
  rmSync(out, { recursive: true, force: true });
  const [first, second] = [await serve(astro), await serve(other)];
  const browser = await chromium.launch({ args: [WHOLE_TILES] });
  const queue: { story: string; look: Look }[] = [...second.stories.keys()]
    .filter(isWanted)
    .flatMap((story) => looksOf(story).map((look) => ({ story, look })));
  const pages = queue.length;
  const faults: Fault[] = [];
  const work = async () => {
    const tabs = await Promise.all([browser.newPage(), browser.newPage()]);
    for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
      const { story, look } = next;
      if (!first.stories.has(story)) {
        faults.push({ story, look: look.name, detail: 'Astro has no such story' });
        continue;
      }
      const shown = await Promise.all([
        showStory(tabs[0], first.origin, story, look, words?.(first.stories.get(story) ?? '')),
        showStory(tabs[1], second.origin, story, look),
      ]);
      const path = join(out, look.name, story);
      for (const detail of faultsOf(...shown, path))
        faults.push({ story, look: look.name, detail });
    }
  };
  try {
    await Promise.all(Array.from({ length: TABS }, work));
  } finally {
    await browser.close();
    first.stop();
    second.stop();
  }
  return { pages, faults: faults.sort((one, two) => one.story.localeCompare(two.story)) };
};
