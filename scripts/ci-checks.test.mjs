import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeCommands, missingInWorkflow } from './ci-checks.mjs';
import { clearGitEnv } from './git-env.mjs';
import { changedFiles, changedLines } from './vocab-diff.mjs';

clearGitEnv();

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CI = readFileSync(join(ROOT, '.github/workflows/ci.yml'), 'utf8');
const temp = () => mkdtempSync(join(tmpdir(), 'ci-checks-'));

test('M-10 CI runs each command of make check', () => {
  const commands = makeCommands(ROOT, ['check']);
  for (const name of ['design-check', 'spec-check', 'token-lint', 'vocab-check', 'skill-check'])
    assert.ok(
      [...commands].some((command) => command.includes(`scripts/${name}.mjs`)),
      name,
    );
  assert.ok(commands.has('pnpm run lint'));
  assert.ok(commands.has('turbo typecheck --affected'));
  assert.deepEqual(missingInWorkflow(ROOT, CI), []);
});

test('M-10 a new check that only make check runs is found', () => {
  const root = temp();
  cpSync(join(ROOT, 'Makefile'), join(root, 'Makefile'));
  cpSync(join(ROOT, 'mk'), join(root, 'mk'), { recursive: true });
  assert.deepEqual(missingInWorkflow(root, CI), []);
  writeFileSync(join(root, 'mk', 'new.mk'), 'check: new.check\nnew.check:\n\tnode new.mjs\n');
  assert.deepEqual(missingInWorkflow(root, CI), ['node new.mjs']);
  assert.deepEqual(missingInWorkflow(ROOT, CI.replace('typecheck, ', '')), [
    'turbo typecheck --affected',
  ]);
});

test('CI-2 1 job of each pull request checks the size budget after its build', () => {
  const job = CI.slice(CI.indexOf('\n  packages:\n'), CI.indexOf('\n  visual:\n'));
  const steps = job.split(/\n {6}- /).slice(1);
  const size = steps.findIndex((step) => /^if: .+\n {8}run: make pkg size$/.test(step.trimEnd()));
  const build = steps.findIndex((step) => step.includes('make test affected TASKS='));
  assert.ok(build !== -1 && build < size);
  assert.match(steps[size], /^if: matrix\.task == 'pack-check' && matrix\.part == 1\n/);
  assert.match(job, /- task: pack-check\n +library: all\n +part: 1\n/);
  assert.doesNotMatch(steps[size], /continue-on-error/);
});

test('M-10 each check of changed lines gets the base that CI gives', () => {
  const commands = [...makeCommands(ROOT, ['test', 'gates'], { TURBO_SCM_BASE: 'abc123' })];
  const changed = commands.filter((command) =>
    /(design-check|vocab-check|token-lint|spec-check)\.mjs/.test(command),
  );
  assert.equal(changed.length, 4);
  for (const command of changed) assert.match(command, /--base "abc123"/);
});

test('M-10 each job of ci.yml that runs a check gets the full history and the base of its event', () => {
  assert.match(
    CI,
    /TURBO_SCM_BASE: \$\{\{ github\.event_name == 'pull_request' && 'HEAD\^1' \|\| github\.event\.before \}\}/,
  );
  const checkouts = CI.match(/uses: actions\/checkout@\w+\n(?: {8}.*\n)*/g);
  const working = CI.replace(/^ {2}passed:\n(?: {4}.*\n)+/m, '');
  assert.equal(checkouts.length, working.match(/runs-on:/g).length);
  for (const checkout of checkouts) assert.match(checkout, /fetch-depth: 0/);
});

const git = (cwd, ...args) =>
  execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();

function commit(cwd, file, text) {
  mkdirSync(dirname(join(cwd, file)), { recursive: true });
  writeFileSync(join(cwd, file), text);
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-qm', file);
  return git(cwd, 'rev-parse', 'HEAD');
}

function origin() {
  const cwd = temp();
  git(cwd, 'init', '-q', '-b', 'main');
  for (const [key, value] of [
    ['user.name', 'test'],
    ['user.email', 'test@example.invalid'],
    ['commit.gpgsign', 'false'],
  ])
    git(cwd, 'config', key, value);
  commit(cwd, 'packages/a.css', 'one\ntwo\n');
  git(cwd, 'checkout', '-qb', 'work');
  commit(cwd, 'packages/a.css', 'one\nTWO\n');
  git(cwd, 'checkout', '-q', 'main');
  const before = git(cwd, 'rev-parse', 'HEAD');
  const pushed = commit(cwd, 'packages/b.css', 'three\n');
  git(cwd, 'checkout', '-q', '--detach');
  git(cwd, 'merge', '-q', '--no-edit', 'work');
  git(cwd, 'update-ref', 'refs/pull/1/merge', 'HEAD');
  return { cwd, before, pushed };
}

function checkout(from, ref) {
  const cwd = temp();
  git(cwd, 'init', '-q');
  git(cwd, 'remote', 'add', 'origin', from);
  const refs = ['+refs/heads/*:refs/remotes/origin/*', '+refs/pull/*:refs/remotes/pull/*'];
  git(cwd, 'fetch', '-q', '--no-tags', 'origin', ...refs);
  git(cwd, 'checkout', '-q', '--detach', ref);
  return cwd;
}

test('M-10 a pull request in CI checks only the lines of its branch', () => {
  const root = checkout(origin().cwd, 'refs/remotes/pull/1/merge');
  const { files, note } = changedLines(root, { mode: 'base', base: 'HEAD^1' });
  assert.equal(note, null);
  assert.deepEqual([...files], [['packages/a.css', new Set([2])]]);
  assert.deepEqual(changedFiles(root, 'HEAD^1').files, ['packages/a.css']);
});

test('M-10 a push to main in CI checks the lines of the push', () => {
  const { cwd, before, pushed } = origin();
  const { files, note } = changedLines(checkout(cwd, pushed), { mode: 'base', base: before });
  assert.equal(note, null);
  assert.deepEqual([...files], [['packages/b.css', new Set([1])]]);
});

test('M-17 a push to main cancels no run, and a push to a pull request cancels the old run', () => {
  const block = /^concurrency:\n((?: {2}.*\n)+)/m.exec(CI)[1];
  assert.match(
    block,
    /group: ci-\$\{\{ github\.event_name == 'pull_request' && github\.ref \|\| github\.run_id \}\}/,
  );
  assert.match(block, /cancel-in-progress: \$\{\{ github\.event_name == 'pull_request' \}\}/);
});
