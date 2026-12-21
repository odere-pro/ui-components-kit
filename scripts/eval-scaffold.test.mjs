import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const env = clearGitEnv({ ...process.env });

function put(root, path, text) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}

test('ES-1 the scaffold copies the fixture and the repo files, commits them, then applies the change', () => {
  const repo = mkdtempSync(join(tmpdir(), 'es-repo-'));
  const caseDir = join(repo, '.claude', 'evals', 'ds-a-behaviour');
  put(repo, 'docs/standard/terms.csv', 'term\nchip\n');
  put(caseDir, 'fixture/docs/guide.md', '# Guide\n');
  put(caseDir, 'change/docs/guide.md', '# Guide\n\nOne more line.\n');
  put(caseDir, 'repo-files', 'docs/standard/terms.csv\n');
  const work = mkdtempSync(join(tmpdir(), 'es-work-'));
  const run = spawnSync(process.execPath, [join(here, 'eval-scaffold.mjs'), caseDir], {
    cwd: work,
    env,
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(work, 'docs/standard/terms.csv'), 'utf8'), 'term\nchip\n');
  assert.match(readFileSync(join(work, 'docs/guide.md'), 'utf8'), /One more line/);
  const git = (...args) => execFileSync('git', args, { cwd: work, env, encoding: 'utf8' });
  assert.equal(git('rev-list', '--count', 'HEAD').trim(), '1');
  assert.equal(git('branch', '--show-current').trim(), 'main');
  assert.equal(git('status', '--short').trim(), 'M docs/guide.md');
});

test('ES-2 the scaffold fails on a repo file that does not exist', () => {
  const repo = mkdtempSync(join(tmpdir(), 'es-repo-'));
  const caseDir = join(repo, '.claude', 'evals', 'ds-b-behaviour');
  put(caseDir, 'repo-files', 'docs/gone.md\n');
  const work = mkdtempSync(join(tmpdir(), 'es-work-'));
  const run = spawnSync(process.execPath, [join(here, 'eval-scaffold.mjs'), caseDir], {
    cwd: work,
    env,
    encoding: 'utf8',
  });
  assert.equal(run.status, 2);
  assert.match(run.stderr, /eval-scaffold: docs\/gone\.md is not in the repository/);
  assert.equal(existsSync(join(work, '.git')), false);
});

test('ES-3 the scaffold reads the repo files from the root that the second argument gives', () => {
  const repo = mkdtempSync(join(tmpdir(), 'es-repo-'));
  const caseDir = join(repo, 'out', 'eval-plugin', 'evals', 'ds-c-behaviour');
  put(repo, 'docs/real.md', '# Real\n');
  put(caseDir, 'repo-files', 'docs/real.md\n');
  const work = mkdtempSync(join(tmpdir(), 'es-work-'));
  const run = spawnSync(process.execPath, [join(here, 'eval-scaffold.mjs'), caseDir, repo], {
    cwd: work,
    env,
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(work, 'docs/real.md'), 'utf8'), '# Real\n');
});
