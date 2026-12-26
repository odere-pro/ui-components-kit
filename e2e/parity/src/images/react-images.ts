import { cpSync, globSync, rmSync } from 'node:fs';
import { basename, join } from 'node:path';
import { compareImages } from './image-parity.ts';
import { isEqual, reportOf } from './report.ts';

export type Mode = 'light' | 'dark';
export type Places = { astro: string; taken: string; own: string; out: string };
export type Result = { isEqual: boolean; report: string };

const NO_OWN_IMAGE =
  'React has no image of its pages with own code: run make test visual-update LIBRARY=react';

const modeOf = (path: string): Mode => (/^(?:classic-)?light\//.test(path) ? 'light' : 'dark');

export const compareReact = (
  { astro, taken, own, out }: Places,
  ownPages: readonly string[],
  mode?: Mode,
): Result => {
  const isAsked = (path: string) => mode === undefined || modeOf(path) === mode;
  const isOwn = (path: string) => ownPages.includes(basename(path));
  const react = { name: 'React', folder: taken };
  rmSync(out, { recursive: true, force: true });
  const withAstro = compareImages(
    { first: { name: 'Astro', folder: astro }, second: react, out: join(out, 'with-astro') },
    isAsked,
    ownPages,
  );
  if (globSync('**/*.png', { cwd: own }).length === 0)
    return { isEqual: false, report: `${reportOf(withAstro)}\n${NO_OWN_IMAGE}` };
  const withOwn = compareImages(
    { first: { name: 'Baseline', folder: own }, second: react, out: join(out, 'with-baseline') },
    (path) => isAsked(path) && isOwn(path),
  );
  return {
    isEqual: isEqual(withAstro) && isEqual(withOwn),
    report: `${reportOf(withAstro)}\n${reportOf(withOwn)}`,
  };
};

export const keepOwnPages = (
  { taken, own }: Pick<Places, 'taken' | 'own'>,
  ownPages: readonly string[],
): string[] => {
  const pages = globSync('**/*.png', { cwd: taken })
    .filter((path) => ownPages.includes(basename(path, '.png')))
    .sort();
  if (pages.length === 0) throw new Error('no React image of a page with own code');
  rmSync(own, { recursive: true, force: true });
  for (const path of pages) cpSync(join(taken, path), join(own, path));
  return pages;
};
