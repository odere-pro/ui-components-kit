import type { Difference } from './difference.ts';
import type { Parity } from './image-parity.ts';

const byStory = <Item>(items: Item[], pathOf: (item: Item) => string): Map<string, Item[]> => {
  const stories = new Map<string, Item[]>();
  for (const item of items) {
    const story = pathOf(item).split('/').slice(1).join('/').replace('__', '--');
    stories.set(story, [...(stories.get(story) ?? []), item]);
  }
  return new Map([...stories].sort(([one], [two]) => (one < two ? -1 : 1)));
};

const lookOf = (path: string): string => path.split('/')[0] ?? '';

const lineOf = (
  { sizes: [first, second], pixels, levels, box }: Difference,
  [one, two]: Parity['names'],
): string => {
  const size = first === second ? first : `${one} ${first}, ${two} ${second}`;
  const place = box ? `, from ${box.left},${box.top} to ${box.right},${box.bottom}` : '';
  return `${size}: ${pixels} px differ by up to ${levels} levels${place}`;
};

const missing = (title: string, paths: string[]): string[] => {
  if (paths.length === 0) return [];
  const stories = byStory(paths, (path) => path);
  return [
    `${title}: ${paths.length} image(s) of ${stories.size} story(s)`,
    ...[...stories].map(([story, images]) => `  ${story}: ${images.map(lookOf).join(', ')}`),
  ];
};

export const isEqual = ({ differ, needsNoEntry, onlyFirst, onlySecond }: Parity): boolean =>
  differ.length + needsNoEntry.length + onlyFirst.length + onlySecond.length === 0;

export const reportOf = (parity: Parity): string => {
  const [one, two] = parity.names;
  const stories = byStory(parity.differ, ({ path }) => path);
  return [
    ...missing(`only in ${one}`, parity.onlyFirst),
    ...missing(`only in ${two}`, parity.onlySecond),
    ...missing('the same, so take it out of own-code.ts', parity.needsNoEntry),
    ...missing(
      'shows the code of its own library',
      parity.ownCode.map(({ path }) => path),
    ),
    ...(stories.size === 0 ? [] : [`different: ${stories.size} story(s)`]),
    ...[...stories].flatMap(([story, images]) => [
      `  ${story}`,
      ...images.map(
        ({ path, difference }) => `    ${lookOf(path)}: ${lineOf(difference, parity.names)}`,
      ),
    ]),
    `images: ${parity.same.length} same, ${parity.differ.length} different, ${parity.ownCode.length} with own code, ${parity.onlyFirst.length} only in ${one}, ${parity.onlySecond.length} only in ${two}`,
  ].join('\n');
};
