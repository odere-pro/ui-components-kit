import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { reactOwnCode } from './own-code.ts';
import { compareReact, keepOwnPages, type Mode } from './react-images.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const isMode = (value: string | undefined): value is Mode => value === 'light' || value === 'dark';

const places = {
  astro: pathOf('../../../../packages/astro/visual/baselines'),
  taken: pathOf('../../../../packages/react/visual/taken'),
  own: pathOf('../../../../packages/react/visual/baselines'),
  out: pathOf('../../../../packages/react/visual/out'),
};

const take = (mode: Mode | undefined): number => {
  const react = pathOf('../../../../packages/react');
  const args = ['run', 'visual:take', ...(mode === undefined ? [] : [mode])];
  const { status, error } = spawnSync('pnpm', args, { cwd: react, stdio: 'inherit' });
  if (error) throw error;
  return status ?? 1;
};

const start = ([command, mode]: string[]): number => {
  const isKnown = command === 'compare' ? mode === undefined || isMode(mode) : mode === undefined;
  if (!isKnown || (command !== 'compare' && command !== 'update'))
    throw new Error('images: use compare light, compare dark, compare or update');
  const status = take(isMode(mode) ? mode : undefined);
  if (status !== 0) return status;
  if (command === 'update') {
    console.log(`images: ${keepOwnPages(places, reactOwnCode).length} kept for React`);
    return 0;
  }
  const result = compareReact(places, reactOwnCode, isMode(mode) ? mode : undefined);
  console.log(result.report);
  return result.isEqual ? 0 : 1;
};

process.exitCode = start(process.argv.slice(2));
