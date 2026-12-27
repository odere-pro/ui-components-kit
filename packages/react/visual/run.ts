import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMode, type Mode } from '../.storybook/modes.ts';
import { containerOf, type Place } from './container.ts';

const BASELINES = /^packages\/[^/]+\/visual\/baselines\//;

export const takePictures = (place: Place, mode?: Mode): number => {
  const container = containerOf(place);
  const taken = join(place.packageDir, 'visual/taken');
  container.build((path) => !BASELINES.test(path));
  container.create(
    ['pnpm', 'exec', 'vitest', 'run', '--config', 'visual/vitest.config.ts', '--update'],
    mode === undefined ? {} : { VISUAL_MODE: mode },
  );
  try {
    rmSync(taken, { recursive: true, force: true });
    const status = container.start();
    if (status !== 0) return status;
    if (container.copyOut('visual/taken', taken) !== 0) throw new Error('visual: docker cp failed');
    return 0;
  } finally {
    container.remove();
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2];
  if (mode !== undefined && !isMode(mode)) throw new Error('visual: use light, dark or no mode');
  const packageDir = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
  const root = fileURLToPath(new URL('../../..', import.meta.url)).replace(/\/$/, '');
  process.exitCode = takePictures({ root, packageDir }, mode);
}
