import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const WORKFLOW = readFileSync(join(ROOT, '.github/workflows/release.yml'), 'utf8');
const CHANGESET = join(ROOT, 'node_modules/.bin/changeset');
const SCRIPT = join(ROOT, 'scripts/release-dry-run.mjs');
const FIRST = '@x/a@1.0.0';
const SECOND = '@x/b@1.0.0';

clearGitEnv();
const made = [];
after(() => made.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const NO_NAME = {
  ...process.env,
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_CONFIG_SYSTEM: '/dev/null',
  GIT_CONFIG_COUNT: '1',
  GIT_CONFIG_KEY_0: 'user.useConfigOnly',
  GIT_CONFIG_VALUE_0: 'true',
  GITHUB_ACTOR: 'owner',
  GITHUB_ACTOR_ID: '1',
};

const git = (dir, ...args) =>
  execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', env: NO_NAME });
const tagsOf = (dir) => git(dir, 'tag', '--list').split('\n').filter(Boolean);

const releaseRepo = () => {
  const work = mkdtempSync(join(tmpdir(), 'release-tags-'));
  made.push(work);
  const repo = join(work, 'repo');
  const origin = join(work, 'origin');
  const write = (path, value) => {
    mkdirSync(dirname(join(repo, path)), { recursive: true });
    writeFileSync(join(repo, path), typeof value === 'string' ? value : JSON.stringify(value));
  };
  write('package.json', { name: 'root', private: true, version: '0.0.0' });
  write('pnpm-workspace.yaml', 'packages:\n  - packages/*\n');
  write('.changeset/config.json', { changelog: false, access: 'public', baseBranch: 'main' });
  for (const name of ['a', 'b'])
    write(`packages/${name}/package.json`, { name: `@x/${name}`, version: '1.0.0' });
  execFileSync('git', ['init', '-q', '--bare', origin], { env: NO_NAME });
  execFileSync('git', ['init', '-q', '-b', 'main', repo], { env: NO_NAME });
  git(repo, 'remote', 'add', 'origin', origin);
  git(repo, 'add', '-A');
  git(repo, '-c', 'user.name=t', '-c', 'user.email=t', 'commit', '-q', '-m', 'Start');
  return { repo, origin };
};

const commandOf = (step) => {
  const block = step.match(/\n {8}run: \|\n((?: {10}.*(?:\n|$))+)/);
  const text = block ? block[1].replace(/^ {10}/gm, '') : step.match(/\n {8}run: (.+)/)?.[1];
  return text
    ?.replaceAll('pnpm exec changeset', `"${CHANGESET}"`)
    .replaceAll('scripts/release-dry-run.mjs', `"${SCRIPT}"`);
};

const tagSteps = () => {
  const job = WORKFLOW.slice(WORKFLOW.indexOf('\n  publish:\n'));
  return job
    .split(/\n {6}- /)
    .slice(1)
    .filter((step) => /git config|changeset git-tag|--(?:check-)?tags\b/.test(step))
    .filter((step) => !step.includes('gh release'))
    .map(commandOf);
};

const runStep = (repo, command) =>
  spawnSync('bash', ['-e', '-c', command], { cwd: repo, env: NO_NAME, encoding: 'utf8' });

const script = (repo, option) =>
  spawnSync(process.execPath, [SCRIPT, option], { cwd: repo, env: NO_NAME, encoding: 'utf8' });

test('T-2 the tag steps of the workflow put each package tag on the origin', () => {
  const { repo, origin } = releaseRepo();
  for (const command of tagSteps()) {
    const result = runStep(repo, command);
    assert.equal(result.status, 0, `${command}\n${result.stderr}`);
  }
  assert.deepEqual(tagsOf(origin), [FIRST, SECOND]);
});

test('T-2 the job stops when a tool says that it made the tags and made none', () => {
  const { repo, origin } = releaseRepo();
  const steps = tagSteps().filter((command) => !command.includes('git config'));
  const results = steps.map((command) => runStep(repo, command).status);
  assert.deepEqual(tagsOf(origin), []);
  assert.ok(
    results.some((status) => status !== 0),
    'a step fails',
  );
});

test('T-2 --check-tags fails and names each package with no tag', () => {
  const { repo } = releaseRepo();
  git(repo, 'tag', FIRST);
  const missing = script(repo, '--check-tags');
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, new RegExp(SECOND));
  assert.doesNotMatch(missing.stderr, new RegExp(FIRST));
  git(repo, 'tag', SECOND);
  assert.equal(script(repo, '--check-tags').status, 0);
});

test('T-2 --tags fails on an empty list, and prints the made tags after a partial publish', () => {
  const { repo } = releaseRepo();
  const empty = script(repo, '--tags');
  assert.equal(empty.status, 1);
  assert.equal(empty.stdout, '');
  git(repo, 'tag', SECOND);
  const partial = script(repo, '--tags');
  assert.equal(partial.status, 0);
  assert.equal(partial.stdout.trim(), SECOND);
});

test('T-2 a private package needs no tag', () => {
  const { repo } = releaseRepo();
  mkdirSync(join(repo, 'packages/c'));
  writeFileSync(
    join(repo, 'packages/c/package.json'),
    JSON.stringify({ name: '@x/c', version: '0.0.0', private: true }),
  );
  git(repo, 'tag', FIRST);
  git(repo, 'tag', SECOND);
  const result = script(repo, '--check-tags');
  assert.equal(result.status, 0, result.stderr);
});
