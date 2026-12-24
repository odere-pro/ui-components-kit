import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMode, type Mode } from '../.storybook/modes.ts';
import { containerOf, type Place } from './container.ts';
import { nameFailureImages } from './failureImages.ts';

type Command = 'compare' | 'update';

const BASELINES = /^packages\/[^/]+\/visual\/baselines\//;

const isCommand = (value: unknown): value is Command => value === 'compare' || value === 'update';

export const runVisual = (command: Command, place: Place, mode?: Mode) => {
  const container = containerOf(place);
  const visual = join(place.packageDir, 'visual');
  const baselines = `${container.folder}/visual/baselines/`;
  container.build(
    (path) => !BASELINES.test(path) || (command === 'compare' && path.startsWith(baselines)),
  );

  const vitest = ['pnpm', 'exec', 'vitest', 'run', '--config', 'visual/vitest.config.ts'];
  container.create(
    [...vitest, ...(command === 'update' ? ['--update'] : [])],
    mode === undefined ? {} : { VISUAL_MODE: mode },
  );
  try {
    const status = container.start();
    const out = join(visual, 'out');
    rmSync(out, { recursive: true, force: true });
    mkdirSync(out, { recursive: true });
    if (command === 'compare') {
      if (status !== 0) {
        container.copyOut('visual/out/.', out);
        nameFailureImages(out, join(visual, 'baselines'));
      }
      return status;
    }
    if (status !== 0) return status;
    const fresh = join(out, 'baselines');
    if (container.copyOut('visual/baselines', fresh) !== 0)
      throw new Error('visual: docker cp failed');
    rmSync(join(visual, 'baselines'), { recursive: true, force: true });
    cpSync(fresh, join(visual, 'baselines'), { recursive: true });
    rmSync(out, { recursive: true });
    return 0;
  } finally {
    container.remove();
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, mode] = process.argv.slice(2);
  if (!isCommand(command)) throw new Error('visual: use compare or update');
  if (mode !== undefined && (command === 'update' || !isMode(mode)))
    throw new Error('visual: use compare light, compare dark, compare or update');
  const packageDir = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
  const root = fileURLToPath(new URL('../../..', import.meta.url)).replace(/\/$/, '');
  process.exitCode = runVisual(command, { root, packageDir }, mode);
}
