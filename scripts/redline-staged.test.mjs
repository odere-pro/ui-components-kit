import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkMessage, checkStaged } from './redline-staged.mjs';
import { hashTerm } from './redline-source.mjs';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

const HASHES = new Set([hashTerm('zorp quux')]);
const token = ['npm', '_', 'b'.repeat(36)].join('');

function repo() {
  const root = mkdtempSync(join(tmpdir(), 'redline-staged-'));
  const git = (...args) => {
    execFileSync(
      'git',
      [
        '-C',
        root,
        '-c',
        'user.name=t',
        '-c',
        'user.email=t@t.t',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      { stdio: 'ignore' },
    );
  };
  git('init', '-q');
  return { root, git };
}

test('HOOK-10 checkStaged passes a clean staged file', () => {
  const { root, git } = repo();
  writeFileSync(join(root, 'a.md'), 'clean text\n');
  git('add', 'a.md');
  assert.deepEqual(checkStaged(root, HASHES), []);
});

test('HOOK-10 checkStaged reads the staged content, not the work tree', () => {
  const { root, git } = repo();
  writeFileSync(join(root, 'a.md'), 'from Zorp Quux\n');
  git('add', 'a.md');
  writeFileSync(join(root, 'a.md'), 'clean text\n');
  const report = checkStaged(root, HASHES);
  assert.equal(report.length, 1);
  assert.match(report[0], /^a\.md:1: RL-2/);
});

test('HOOK-11 checkStaged reports a secret, a source path and an env file without values', () => {
  const { root, git } = repo();
  writeFileSync(join(root, 'b.ts'), `const t = '${token}'\n`);
  writeFileSync(join(root, 'zorp-quux.md'), 'x\n');
  writeFileSync(join(root, '.env'), 'X=1\n');
  git('add', '-f', 'b.ts', 'zorp-quux.md', '.env');
  const report = checkStaged(root, HASHES).join('\n');
  assert.match(report, /b\.ts:1: RL-1/);
  assert.match(report, /zorp-quux\.md: RL-2 path/);
  assert.match(report, /\.env: RL-1 env file/);
  assert.ok(!report.includes(token));
});

test('HOOK-12 checkMessage blocks the import source and a secret, and skips comment lines', () => {
  assert.deepEqual(checkMessage('Add the button\n\n# zorp quux in a comment\n', HASHES), []);
  assert.match(checkMessage('Port the zorp quux styles\n', HASHES).join(), /RL-2/);
  assert.match(checkMessage(`Set ${token}\n`, HASHES).join(), /RL-1/);
});
