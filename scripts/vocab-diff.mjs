import { spawnSync } from 'node:child_process';

const HUNK = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/;

export function parseDiff(text) {
  const changed = new Map();
  let file = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('+++ ')) {
      file = line.startsWith('+++ b/') ? line.slice(6).replace(/\t$/, '') : null;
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

function gitOutput(root, args) {
  const out = git(root, args);
  if (out === null) throw new Error(`git ${args[0]} failed in ${root}`);
  return out;
}

const FILTER = ['--no-ext-diff', '--no-renames', '--diff-filter=ACMR'];
const DIFF = ['diff', '-U0', '--no-color', '--src-prefix=a/', '--dst-prefix=b/', ...FILTER];
const zList = (root, args) =>
  gitOutput(root, [...args, '-z'])
    .split('\0')
    .filter(Boolean);
const untracked = (root) => zList(root, ['ls-files', '--others', '--exclude-standard']);

function allFiles(root, note) {
  return {
    files: new Map(zList(root, ['ls-files']).map((file) => [file, 'all'])),
    note,
  };
}

function withUntracked(root, changed) {
  const files = new Map(changed);
  for (const file of untracked(root)) files.set(file, 'all');
  return files;
}

export function defaultBase(root) {
  for (const ref of ['origin/main', 'main']) {
    if (git(root, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`]) !== null) return ref;
  }
  return 'main';
}

function mergeBase(root, base) {
  const point = base.startsWith('-') ? null : git(root, ['merge-base', base, 'HEAD']);
  return point === null ? null : point.trim();
}

const noBase = (root, base) => allFiles(root, `no merge base with ${base}: check all files`);

export function changedFiles(root, base) {
  const point = mergeBase(root, base);
  if (point === null) {
    const { files, note } = noBase(root, base);
    return { files: [...files.keys()], note };
  }
  const changed = zList(root, ['diff', '--name-only', ...FILTER, point]);
  return { files: [...new Set([...changed, ...untracked(root)])].sort(), note: null };
}

export function changedLines(root, { mode, base, triggers = [] }) {
  if (mode === 'all') return allFiles(root, null);
  if (mode === 'staged')
    return { files: parseDiff(gitOutput(root, [...DIFF, '--cached'])), note: null };
  const point = mergeBase(root, base);
  if (point === null) return noBase(root, base);
  const files = withUntracked(root, parseDiff(gitOutput(root, [...DIFF, point])));
  const trigger = triggers.find((path) => files.has(path));
  if (trigger) return allFiles(root, `${trigger} changed: check all files`);
  return { files, note: null };
}
