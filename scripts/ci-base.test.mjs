import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { changedFiles } from './vocab-diff.mjs';

clearGitEnv();

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CI = readFileSync(join(ROOT, '.github/workflows/ci.yml'), 'utf8');
const BASE = /TURBO_SCM_BASE: \$\{\{ github\.event_name == 'pull_request' && '([^']+)'/.exec(CI)[1];
const TURBO = join(ROOT, 'node_modules/.bin/turbo');
const made = [];
after(() => made.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const git = (cwd, ...args) =>
  execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();

const write = (cwd, file, text) => {
  mkdirSync(dirname(join(cwd, file)), { recursive: true });
  writeFileSync(join(cwd, file), text);
};

const commit = (cwd, file) => {
  write(cwd, file, 'new\n');
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-qm', file);
  return git(cwd, 'rev-parse', 'HEAD');
};

const merge = (cwd, base, branch) => {
  git(cwd, 'checkout', '-q', '--detach', base);
  git(cwd, 'merge', '-q', '--no-ff', '-m', `Merge ${branch}`, branch);
  return git(cwd, 'rev-parse', 'HEAD');
};

const workspace = () => {
  const cwd = mkdtempSync(join(tmpdir(), 'ci-base-'));
  made.push(cwd);
  const names = ['a', 'b', 'c'];
  write(
    cwd,
    'package.json',
    JSON.stringify({ name: 'root', private: true, packageManager: 'pnpm@12.14.0' }),
  );
  write(cwd, 'pnpm-workspace.yaml', 'packages:\n  - packages/*\n');
  write(cwd, 'turbo.json', readFileSync(join(ROOT, 'turbo.json'), 'utf8'));
  write(cwd, '.gitignore', '.turbo\n');
  const importers = ['.', ...names.map((name) => `packages/${name}`)];
  write(
    cwd,
    'pnpm-lock.yaml',
    `lockfileVersion: '9.0'\nimporters:\n${importers.map((path) => `  ${path}: {}\n`).join('')}`,
  );
  for (const name of names)
    write(
      cwd,
      `packages/${name}/package.json`,
      JSON.stringify({ name, version: '1.0.0', scripts: { typecheck: 'true' } }),
    );
  git(cwd, 'init', '-q', '-b', 'main');
  for (const [key, value] of [
    ['user.name', 'test'],
    ['user.email', 'test'],
    ['commit.gpgsign', 'false'],
  ])
    git(cwd, 'config', key, value);
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-qm', 'Start');
  return { cwd, start: git(cwd, 'rev-parse', 'HEAD') };
};

const selected = (cwd) => {
  const plan = execFileSync(TURBO, ['run', 'typecheck', '--affected', '--dry=json'], {
    cwd,
    encoding: 'utf8',
    stdio: 'pipe',
    env: { ...process.env, TURBO_SCM_BASE: BASE, TURBO_TELEMETRY_DISABLED: '1' },
  });
  return JSON.parse(plan)
    .tasks.filter((task) => task.task === 'typecheck' && task.command === 'true')
    .map((task) => task.package)
    .sort();
};

const pullRequest = ({ behind }) => {
  const { cwd, start } = workspace();
  const main = behind ? commit(cwd, 'packages/c/before.txt') : start;
  git(cwd, 'checkout', '-qb', 'work', start);
  commit(cwd, 'packages/a/new.txt');
  git(cwd, 'checkout', '-qb', 'other', start);
  commit(cwd, 'packages/b/new.txt');
  git(cwd, 'checkout', '-qb', 'upper', 'work');
  commit(cwd, 'packages/b/upper.txt');
  return { cwd, main };
};

const MOVES = {
  'did not move': ({ main }) => main,
  'took another branch': ({ cwd, main }) => merge(cwd, main, 'other'),
  'took this branch': ({ cwd, main }) => merge(cwd, main, 'work'),
};

for (const behind of [false, true])
  for (const [move, newMain] of Object.entries(MOVES))
    test(`CI-1 a pull request ${behind ? 'behind' : 'on'} main selects its package when main ${move}`, () => {
      const state = pullRequest({ behind });
      const tested = merge(state.cwd, state.main, 'work');
      git(state.cwd, 'update-ref', 'refs/remotes/origin/main', newMain(state));
      git(state.cwd, 'checkout', '-q', '--detach', tested);
      assert.deepEqual(selected(state.cwd), ['a']);
      assert.deepEqual(changedFiles(state.cwd, BASE).files, ['packages/a/new.txt']);
    });

test('CI-1 the upper branch of a stack selects both packages when main took the lower branch', () => {
  const state = pullRequest({ behind: true });
  const tested = merge(state.cwd, state.main, 'upper');
  git(state.cwd, 'update-ref', 'refs/remotes/origin/main', merge(state.cwd, state.main, 'work'));
  git(state.cwd, 'checkout', '-q', '--detach', tested);
  assert.deepEqual(selected(state.cwd), ['a', 'b']);
});
