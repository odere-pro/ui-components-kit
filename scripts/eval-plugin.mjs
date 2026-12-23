import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PARTS = ['skills', 'agents', 'evals'];
export const MANIFEST = {
  name: 'ui-components-kit',
  version: '0.0.0',
  description: 'The skills and agents of the design library, as a plugin for claude plugin eval.',
};

export function build(root, folder) {
  const out = resolve(root, 'out');
  const dest = resolve(root, folder);
  const rel = relative(out, dest);
  if (rel === '' || rel.startsWith('..') || rel.startsWith(sep))
    throw new Error('eval-plugin: the folder must be in out/');
  rmSync(dest, { recursive: true, force: true });
  for (const part of PARTS)
    cpSync(join(root, '.claude', part), join(dest, part), {
      recursive: true,
      filter: (path) => basename(path) !== 'results',
    });
  mkdirSync(join(dest, '.claude-plugin'), { recursive: true });
  writeFileSync(
    join(dest, '.claude-plugin', 'plugin.json'),
    `${JSON.stringify(MANIFEST, null, 2)}\n`,
  );
  return dest;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  console.log(build(root, process.argv[2] || 'out/eval-plugin'));
}
