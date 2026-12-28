import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { changedFiles } from './vocab-diff.mjs';

clearGitEnv();

const HOOKS = fileURLToPath(new URL('../.githooks', import.meta.url));
const NO_COMMIT = '0'.repeat(40);
const temp = () => mkdtempSync(join(tmpdir(), 'pre-push-base-'));
const git = (cwd, ...args) =>
  execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();

function commit(cwd, file) {
  writeFileSync(join(cwd, file), `${file}\n`);
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-qm', file);
}

function repo() {
  const cwd = temp();
  git(cwd, 'init', '-q', '-b', 'main');
  for (const [key, value] of [
    ['user.name', 'test'],
    ['user.email', 'test'],
    ['commit.gpgsign', 'false'],
  ])
    git(cwd, 'config', key, value);
  commit(cwd, 'first.txt');
  for (const name of ['old', 'kit', 'empty', 'other']) {
    const remote = temp();
    git(remote, 'init', '-q', '--bare');
    git(cwd, 'remote', 'add', name, remote);
  }
  git(cwd, 'push', '-q', 'old', 'main');
  commit(cwd, 'moved.txt');
  git(cwd, 'push', '-q', 'kit', 'main');
  git(cwd, 'checkout', '-q', '--orphan', 'unrelated');
  git(cwd, 'commit', '-qm', 'unrelated');
  git(cwd, 'push', '-q', 'other', 'unrelated:main');
  git(cwd, 'checkout', '-q', '-b', 'work', 'main');
  commit(cwd, 'work.txt');
  git(cwd, 'config', 'core.hooksPath', HOOKS);
  return cwd;
}

function pushBase(cwd, remote, base = '') {
  const bin = temp();
  writeFileSync(join(bin, 'make'), '#!/bin/sh\necho "base=$TURBO_SCM_BASE $*"\n', { mode: 0o755 });
  const result = spawnSync('git', ['-C', cwd, 'push', '--dry-run', remote, 'work'], {
    encoding: 'utf8',
    env: { ...process.env, TURBO_SCM_BASE: base, PATH: `${bin}:${process.env.PATH}` },
  });
  assert.equal(result.status, 0, result.stderr);
  const [, used, args] = /^base=(\S*) (.*)$/m.exec(result.stdout + result.stderr);
  assert.match(args, /\btest gates$/);
  return used;
}

test('HOOK-15 a push compares with main of the remote that it goes to', () => {
  const cwd = repo();
  assert.deepEqual(changedFiles(cwd, pushBase(cwd, 'kit')).files, ['work.txt']);
  assert.deepEqual(changedFiles(cwd, pushBase(cwd, 'old')).files, ['moved.txt', 'work.txt']);
});

test('HOOK-15 a base that a person sets stays', () => {
  assert.equal(pushBase(repo(), 'kit', 'old/main'), 'old/main');
});

test('HOOK-15 a push with no usable base checks each file', () => {
  const cwd = repo();
  const url = git(cwd, 'remote', 'get-url', 'empty');
  git(cwd, 'remote', 'remove', 'empty');
  for (const remote of ['other', url]) {
    const base = pushBase(cwd, remote);
    assert.equal(base, NO_COMMIT, remote);
    const { files, note } = changedFiles(cwd, base);
    assert.deepEqual(files, ['first.txt', 'moved.txt', 'work.txt']);
    assert.match(note, /check all files/);
  }
});
