import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function trackedFiles(root) {
  const out = execFileSync('git', ['-C', root, 'ls-files', '-z'], {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  });
  return out.split('\0').filter((name) => name !== '');
}

export function readText(root, file) {
  try {
    const data = readFileSync(join(root, file));
    return data.includes(0) ? null : data.toString('utf8');
  } catch {
    return null;
  }
}

export function stagedFiles(root) {
  const out = execFileSync(
    'git',
    ['-C', root, 'diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'],
    { encoding: 'utf8', maxBuffer: 1 << 28 },
  );
  return out.split('\0').filter((name) => name !== '');
}

export function readStaged(root, file) {
  try {
    const data = execFileSync('git', ['-C', root, 'show', `:${file}`], {
      maxBuffer: 1 << 28,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return data.includes(0) ? null : data.toString('utf8');
  } catch {
    return null;
  }
}

export function isPrivate(root, name) {
  const manifest = readText(root, `packages/${name}/package.json`);
  return manifest !== null && JSON.parse(manifest).private === true;
}
