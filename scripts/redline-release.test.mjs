import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { findCommands, isManualOnly, scanRepo } from './redline-release.mjs';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

const publish = ['npm', 'publish'].join(' ');
const pnpmPublish = ['pnpm', 'publish'].join(' ');
const tagPush = ['git', 'push', '--tags'].join(' ');
const originPush = ['git', 'push', 'origin', 'v1.0.0'].join(' ');

test('P0-1b RL-4 findCommands finds publish commands and tag pushes', () => {
  const text = [
    'ok',
    publish,
    pnpmPublish,
    'changeset ' + 'publish',
    'yarn npm ' + 'publish',
    tagPush,
    originPush,
    'git push --follow-' + 'tags',
  ].join('\n');
  assert.deepEqual(findCommands(text), [2, 3, 4, 5, 6, 7, 8]);
});

test('P0-1b RL-4 findCommands ignores a plain push', () => {
  assert.deepEqual(findCommands('git push origin main\nnpm install'), []);
});

test('P0-1b RL-4 isManualOnly accepts only workflow_dispatch', () => {
  assert.equal(isManualOnly('name: r\non: workflow_dispatch\njobs: {}'), true);
  assert.equal(isManualOnly('on: [workflow_dispatch]\n'), true);
  assert.equal(isManualOnly('on:\n  workflow_dispatch:\n    inputs: {}\njobs:\n  a: {}\n'), true);
  assert.equal(isManualOnly('on:\n  workflow_dispatch:\n  push:\n    branches: [main]\n'), false);
  assert.equal(isManualOnly('on:\n  push:\n'), false);
  assert.equal(isManualOnly('on: push\n'), false);
  assert.equal(isManualOnly('name: x\n'), false);
});

function repo(files) {
  const root = mkdtempSync(join(tmpdir(), 'redline-release-'));
  execFileSync('git', ['-C', root, 'init', '-q']);
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(join(root, name, '..'), { recursive: true });
    writeFileSync(join(root, name), body);
  }
  execFileSync('git', ['-C', root, 'add', '.']);
  return root;
}

test('F-13 RL-4 scanRepo scans tracked files without a workflows folder', () => {
  const root = repo({ 'a.sh': publish, 'b.txt': 'npm install' });
  const report = scanRepo(root);
  assert.ok(report.length >= 1);
  assert.deepEqual(report, ['a.sh:1']);
});

test('F-13 RL-4 command line exits non-zero without a workflows folder', () => {
  const root = repo({ 'a.sh': publish });
  const script = fileURLToPath(new URL('./redline-release.mjs', import.meta.url));
  const result = spawnSync('node', [script], { cwd: root });
  assert.notEqual(result.status, 0);
});

test('P0-1b RL-4 scanRepo fails a command in a script and an automatic workflow', () => {
  const root = repo({
    '.github/workflows/ci.yml': `on:\n  push:\njobs:\n  a:\n    steps:\n      - run: ${publish}\n`,
    'scripts/r.sh': tagPush,
  });
  assert.deepEqual(scanRepo(root), ['.github/workflows/ci.yml:6', 'scripts/r.sh:1']);
});

test('P0-1b RL-4 scanRepo allows a manual workflow and exempts docs', () => {
  const root = repo({
    '.github/workflows/release.yml': `on: workflow_dispatch\njobs:\n  a:\n    steps:\n      - run: ${publish}\n`,
    'docs/guide.md': publish,
  });
  assert.deepEqual(scanRepo(root), []);
});
