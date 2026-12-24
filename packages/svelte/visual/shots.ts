import type { Mode } from '../.storybook/modes.ts';

export type Shot = {
  path: string;
  width: number;
  fluid?: boolean;
  theme?: 'classic';
  media?: 'print';
};

const WIDE = 1200;
const NARROW = 390;

export const NARROW_TAG = 'visual-narrow';
export const PRINT_TAG = 'visual-print';
export const ONE_MODE_TAG = 'visual-one-mode';
export const NONE_TAG = 'visual-none';

export const shotsOf = (storyId: string, mode: Mode, tags: readonly string[] = []): Shot[] => {
  if (tags.includes(NONE_TAG) || (tags.includes(ONE_MODE_TAG) && mode === 'dark')) return [];
  const name = storyId.replace('--', '__');
  const isDefault = storyId.endsWith('--default');
  const shots: Shot[] = [{ path: `${mode}/${name}`, width: WIDE }];
  if (isDefault) shots.push({ path: `classic-${mode}/${name}`, width: WIDE, theme: 'classic' });
  if (mode === 'light') return shots;
  if (isDefault || tags.includes(NARROW_TAG))
    shots.push({ path: `narrow-${mode}/${name}`, width: NARROW, fluid: true });
  if (isDefault || tags.includes(PRINT_TAG))
    shots.push({ path: `print/${name}`, width: WIDE, fluid: true, media: 'print' });
  return shots;
};

export const modeOfShot = (path: string): Mode =>
  /^(?:classic-)?light\//.test(path) ? 'light' : 'dark';

export const pathsNotIn = (paths: readonly string[], others: readonly string[]): string[] => {
  const known = new Set(others);
  return paths.filter((path) => !known.has(path)).sort();
};
