import { copyFileSync, existsSync, globSync, renameSync } from 'node:fs';
import { join } from 'node:path';

export const nameFailureImages = (out: string, baselines: string) => {
  for (const path of globSync('**/*-reference.png', { cwd: out }))
    renameSync(join(out, path), join(out, path.replace(/-reference\.png$/, '-actual.png')));
  for (const path of globSync('**/*-actual.png', { cwd: out })) {
    const baseline = join(baselines, path.replace(/-actual\.png$/, '.png'));
    if (existsSync(baseline))
      copyFileSync(baseline, join(out, path.replace(/-actual\.png$/, '-expected.png')));
  }
};
