import { copyFileSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { differenceOf, type Difference } from './difference.ts';
import { readPng, writePng } from './png.ts';

export type Side = { name: string; folder: string };
export type Sides = { first: Side; second: Side; out: string };
export type Pair = { path: string; difference: Difference };

export type Parity = {
  names: [string, string];
  same: string[];
  differ: Pair[];
  ownCode: Pair[];
  needsNoEntry: string[];
  onlyFirst: string[];
  onlySecond: string[];
};

const imagesOf = (folder: string, isAsked: (path: string) => boolean): string[] =>
  globSync('**/*.png', { cwd: folder })
    .map((path) => path.replace(/\.png$/, ''))
    .filter(isAsked)
    .sort();

const notIn = (paths: string[], others: string[]): string[] => {
  const known = new Set(others);
  return paths.filter((path) => !known.has(path));
};

export const compareImages = (
  { first: one, second: two, out }: Sides,
  isAsked: (path: string) => boolean = () => true,
  ownCode: readonly string[] = [],
): Parity => {
  const [first, second] = [imagesOf(one.folder, isAsked), imagesOf(two.folder, isAsked)];
  for (const [{ name }, images] of [
    [one, first],
    [two, second],
  ] as const)
    if (images.length === 0) throw new Error(`no ${name} image to compare`);
  rmSync(out, { recursive: true, force: true });
  const onlyFirst = notIn(first, second);
  const parity: Parity = {
    names: [one.name, two.name],
    same: [],
    differ: [],
    ownCode: [],
    needsNoEntry: [],
    onlyFirst,
    onlySecond: notIn(second, first),
  };
  for (const path of notIn(first, onlyFirst)) {
    const isListed = ownCode.includes(basename(path));
    const places = [one, two].map(({ name, folder }) => ({
      name,
      file: join(folder, `${path}.png`),
    }));
    const files = [
      readFileSync(join(one.folder, `${path}.png`)),
      readFileSync(join(two.folder, `${path}.png`)),
    ] as const;
    const difference = files[0].equals(files[1])
      ? undefined
      : differenceOf(readPng(files[0]), readPng(files[1]));
    if (difference === undefined) {
      (isListed ? parity.needsNoEntry : parity.same).push(path);
      continue;
    }
    (isListed ? parity.ownCode : parity.differ).push({ path, difference });
    mkdirSync(dirname(join(out, path)), { recursive: true });
    for (const { name, file } of places)
      copyFileSync(file, join(out, `${path}-${name.toLowerCase()}.png`));
    writeFileSync(join(out, `${path}-diff.png`), writePng(difference.picture));
  }
  return parity;
};
