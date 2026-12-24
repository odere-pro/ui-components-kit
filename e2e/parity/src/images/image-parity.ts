import { copyFileSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { differenceOf, type Difference } from './difference.ts';
import { readPng, writePng } from './png.ts';

export type Folders = { astro: string; svelte: string; out: string };
export type Pair = { path: string; difference: Difference };

export type Parity = {
  same: string[];
  differ: Pair[];
  ownCode: Pair[];
  needsNoEntry: string[];
  onlyAstro: string[];
  onlySvelte: string[];
};

const imagesOf = (folder: string, name: string): string[] =>
  globSync('**/*.png', { cwd: folder })
    .map((path) => path.replace(/\.png$/, ''))
    .filter((path) => path.includes(name))
    .sort();

const notIn = (paths: string[], others: string[]): string[] => {
  const known = new Set(others);
  return paths.filter((path) => !known.has(path));
};

export const compareImages = (
  { astro, svelte, out }: Folders,
  name = '',
  ownCode: readonly string[] = [],
): Parity => {
  const [first, second] = [imagesOf(astro, name), imagesOf(svelte, name)];
  for (const [library, images] of Object.entries({ Astro: first, Svelte: second }))
    if (images.length === 0) throw new Error(`no ${library} image to compare`);
  rmSync(out, { recursive: true, force: true });
  const onlyAstro = notIn(first, second);
  const parity: Parity = {
    same: [],
    differ: [],
    ownCode: [],
    needsNoEntry: [],
    onlyAstro,
    onlySvelte: notIn(second, first),
  };
  for (const path of notIn(first, onlyAstro)) {
    const isListed = ownCode.includes(basename(path));
    const [one, two] = [join(astro, `${path}.png`), join(svelte, `${path}.png`)];
    const files = [readFileSync(one), readFileSync(two)] as const;
    const difference = files[0].equals(files[1])
      ? undefined
      : differenceOf(readPng(files[0]), readPng(files[1]));
    if (difference === undefined) {
      (isListed ? parity.needsNoEntry : parity.same).push(path);
      continue;
    }
    (isListed ? parity.ownCode : parity.differ).push({ path, difference });
    mkdirSync(dirname(join(out, path)), { recursive: true });
    copyFileSync(one, join(out, `${path}-astro.png`));
    copyFileSync(two, join(out, `${path}-svelte.png`));
    writeFileSync(join(out, `${path}-diff.png`), writePng(difference.picture));
  }
  return parity;
};
