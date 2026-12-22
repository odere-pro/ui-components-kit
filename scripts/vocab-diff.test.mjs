import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { clearGitEnv } from './git-env.mjs';
import { changedFiles, changedLines, parseDiff } from './vocab-diff.mjs';

clearGitEnv();

function repo(files) {
  const root = mkdtempSync(join(tmpdir(), 'vocab-diff-'));
  const git = (...args) => {
    const identity = ['-c', 'user.name=t', '-c', 'user.email=t@t.t', '-c', 'commit.gpgsign=false'];
    const result = spawnSync('git', ['-C', root, ...identity, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  };
  const write = (name, text) => {
    mkdirSync(join(root, name, '..'), { recursive: true });
    writeFileSync(join(root, name), text);
  };
  git('init', '-q', '-b', 'main');
  for (const [name, text] of Object.entries(files)) write(name, text);
  git('add', '.');
  git('commit', '-q', '-m', 'base');
  git('checkout', '-q', '-b', 'work');
  return { root, git, write };
}

const listed = ({ files }) =>
  [...files].map(([file, lines]) => [file, lines === 'all' ? lines : [...lines]]);

test('L-15 the changed lines are the same with each prefix setting of git and with a space in the name', () => {
  const settings = [[], ['diff.noprefix', 'true'], ['diff.mnemonicPrefix', 'true']];
  for (const setting of settings) {
    const { root, git, write } = repo({ 'docs/a.md': 'one\n', 'docs/a b.md': 'one\n' });
    if (setting.length > 0) git('config', ...setting);
    write('docs/a.md', 'one\ntwo\n');
    write('docs/a b.md', 'one\ntwo\n');
    const expected = [
      ['docs/a b.md', [2]],
      ['docs/a.md', [2]],
    ];
    assert.deepEqual(listed(changedLines(root, { mode: 'base', base: 'main' })), expected);
    git('add', '.');
    assert.deepEqual(listed(changedLines(root, { mode: 'staged' })), expected);
    git('commit', '-q', '-m', 'change');
    assert.deepEqual(listed(changedLines(root, { mode: 'base', base: 'main' })), expected);
  }
});

test('L-19 the changed lines stop with an error when git fails', () => {
  const root = mkdtempSync(join(tmpdir(), 'vocab-diff-none-'));
  for (const mode of ['all', 'staged', 'base'])
    assert.throws(() => changedLines(root, { mode, base: 'main' }), /git .* failed/, mode);
});

test('M-11 changedFiles lists committed, staged, unstaged and untracked files, and no deleted file', () => {
  const names = ['committed', 'staged', 'unstaged', 'cut lines', 'deleted', 'same'];
  const { root, git, write } = repo(
    Object.fromEntries(names.map((name) => [`${name}.md`, 'one\ntwo\n'])),
  );
  write('committed.md', 'three\n');
  write('cut lines.md', 'one\n');
  git('rm', '-q', 'deleted.md');
  git('commit', '-q', '-a', '-m', 'change');
  write('staged.md', 'three\n');
  git('add', '.');
  write('unstaged.md', 'three\n');
  write('untracked.md', 'one\n');
  assert.deepEqual(changedFiles(root, 'main'), {
    files: ['committed.md', 'cut lines.md', 'staged.md', 'unstaged.md', 'untracked.md'],
    note: null,
  });
  const all = changedFiles(root, 'no-such-ref');
  assert.match(all.note, /no merge base with no-such-ref/);
  assert.ok(all.files.includes('same.md'));
});

test('VC-3 parseDiff gives the added lines of each file', () => {
  const diff = [
    'diff --git a/a.md b/a.md',
    '--- a/a.md',
    '+++ b/a.md',
    '@@ -1,0 +2,2 @@',
    '+x',
    '+y',
    '@@ -5 +7 @@',
    '-z',
    '+w',
    'diff --git a/b.md b/b.md',
    '+++ b/b.md',
    '@@ -3 +2,0 @@',
    '-gone',
  ].join('\n');
  const changed = parseDiff(diff);
  assert.deepEqual([...changed.get('a.md')], [2, 3, 7]);
  assert.equal(changed.has('b.md'), false);
});
