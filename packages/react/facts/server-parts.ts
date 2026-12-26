import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { isClient } from './component.ts';

const RELATIVE = /^(?:import|export) (?!type )[^;]*?from '(\.[^']+)';/gm;
const REACT = /^import (?!type )\{([^}]*)\} from '(react|react-dom)';/gm;

export const serverNames = (folder: string): ReadonlySet<string> => {
  const { stdout } = spawnSync(
    process.execPath,
    ['--conditions=react-server', '-p', "Object.keys(require('react')).join()"],
    { cwd: folder, encoding: 'utf8' },
  );
  return new Set(stdout.trim().split(','));
};

export const browserNames = (
  file: string,
  allowed: ReadonlySet<string>,
  seen: Set<string> = new Set(),
): string[] => {
  if (seen.has(file)) return [];
  seen.add(file);
  const source = readFileSync(file, 'utf8');
  if (isClient(source)) return [];
  const own = [...source.matchAll(REACT)].flatMap(([, names = '', from]) =>
    names
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name !== '' && !name.startsWith('type '))
      .filter((name) => from !== 'react' || !allowed.has(name))
      .map((name) => `${file}: ${name}`),
  );
  const parts = [...source.matchAll(RELATIVE)].map(([, path = '']) => resolve(dirname(file), path));
  return [...own, ...parts.flatMap((part) => browserNames(part, allowed, seen))];
};
