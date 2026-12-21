import { spawnSync } from 'node:child_process';

const HUNK = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/;

export function parseDiff(text) {
  const changed = new Map();
  let file = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('+++ ')) {
      file = line.startsWith('+++ b/') ? line.slice(6) : null;
      continue;
    }
    const hunk = line.match(HUNK);
    if (!hunk || !file) continue;
    const start = Number(hunk[1]);
    const count = hunk[2] === undefined ? 1 : Number(hunk[2]);
    if (count === 0) continue;
    const lines = changed.get(file) || new Set();
    for (let number = start; number < start + count; number += 1) lines.add(number);
    changed.set(file, lines);
  }
  return changed;
}

function git(root, args) {
  const result = spawnSync('git', ['-C', root, '-c', 'core.quotePath=false', ...args], {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  });
  return result.status === 0 ? result.stdout : null;
}

const DIFF = ['diff', '-U0', '--no-color', '--no-ext-diff', '--no-renames', '--diff-filter=ACMR'];
const zList = (text) => (text || '').split('\0').filter(Boolean);

function allFiles(root, note) {
  return {
    files: new Map(zList(git(root, ['ls-files', '-z'])).map((file) => [file, 'all'])),
    note,
  };
}

function withUntracked(root, changed) {
  const files = new Map(changed);
  for (const file of zList(git(root, ['ls-files', '--others', '--exclude-standard', '-z'])))
    files.set(file, 'all');
  return files;
}

export function defaultBase(root) {
  for (const ref of ['origin/main', 'main']) {
    if (git(root, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`]) !== null) return ref;
  }
  return 'main';
}

export function changedLines(root, { mode, base, triggers = [] }) {
  if (mode === 'all') return allFiles(root, null);
  if (mode === 'staged')
    return { files: parseDiff(git(root, [...DIFF, '--cached']) || ''), note: null };
  const point = base.startsWith('-') ? null : git(root, ['merge-base', base, 'HEAD']);
  if (point === null) return allFiles(root, `no merge base with ${base}: check all files`);
  const files = withUntracked(root, parseDiff(git(root, [...DIFF, point.trim()]) || ''));
  const trigger = triggers.find((path) => files.has(path));
  if (trigger) return allFiles(root, `${trigger} changed: check all files`);
  return { files, note: null };
}
