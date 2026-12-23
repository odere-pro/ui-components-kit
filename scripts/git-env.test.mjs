import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TEMP_REPO_TESTS = [
  'scripts/pre-push-base.test.mjs',
  'scripts/redline-release.test.mjs',
  'scripts/redline-secrets.test.mjs',
  'scripts/redline-source.test.mjs',
  'scripts/redline-staged.test.mjs',
  'scripts/hook-redlines.test.mjs',
  'scripts/spec-changed.test.mjs',
  'scripts/staged-lint.test.mjs',
  'scripts/vocab-diff.test.mjs',
];

test('HOOK-ENV the temp-repo tests leave the repo of GIT_DIR alone, as in a git hook', () => {
  const host = mkdtempSync(join(tmpdir(), 'git-env-host-'));
  const quiet = { env: { PATH: process.env.PATH, HOME: host }, encoding: 'utf8' };
  const git = (...args) =>
    execFileSync(
      'git',
      ['-C', host, '-c', 'user.name=t', '-c', 'user.email=t@t.t', ...args],
      quiet,
    );
  git('init', '-q');
  git('commit', '-q', '--allow-empty', '-m', 'start');
  git('worktree', 'add', '-q', join(host, 'wt'));
  const env = { ...process.env, GIT_DIR: join(host, '.git', 'worktrees', 'wt') };
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync('node', ['--test', ...TEMP_REPO_TESTS], { cwd: ROOT, env });
  const bare = git('config', 'core.bare').trim();
  assert.equal(bare, 'false');
  assert.equal(result.status, 0, String(result.stdout));
});

test('HOOK-ENV pre-push clears the local git variables before make check', () => {
  const hook = execFileSync('cat', ['.githooks/pre-push'], { cwd: ROOT, encoding: 'utf8' });
  const clear = hook.indexOf('git rev-parse --local-env-vars');
  assert.ok(clear >= 0);
  assert.ok(clear < hook.indexOf('make --no-print-directory check'));
});
