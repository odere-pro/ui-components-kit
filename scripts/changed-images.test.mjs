import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { summary } from './changed-images.mjs';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

const SCRIPT = fileURLToPath(new URL('changed-images.mjs', import.meta.url));
const FOLDER = 'packages/astro/visual/baselines/ink-dark';
const root = mkdtempSync(join(tmpdir(), 'changed-images-'));
after(() => rmSync(root, { recursive: true, force: true }));

const git = (...args) =>
  execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();
const write = (path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};
const commit = () => {
  git('add', '-A');
  git('commit', '-qm', 'step');
  return git('rev-parse', 'HEAD');
};
const run = (env) =>
  spawnSync(process.execPath, [SCRIPT], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, GITHUB_STEP_SUMMARY: '', TURBO_SCM_BASE: 'base', ...env },
  });

git('init', '-q', '-b', 'base');
for (const [key, value] of [
  ['user.name', 'test'],
  ['user.email', 'test'],
  ['commit.gpgsign', 'false'],
])
  git('config', key, value);
for (const name of ['old', 'same', 'gone']) write(`${FOLDER}/${name}.png`, name);
const before = commit();
git('checkout', '-qb', 'work');

test('a branch with no new baseline says so and exits 0', () => {
  write('packages/astro/visual/out/new.png', 'not a baseline');
  commit();
  const result = run({});
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, 'changed-images: 0 baseline images changed\n');
});

test('the summary shows each changed image before and after, at its commit', () => {
  write(`${FOLDER}/old.png`, 'other');
  write(`${FOLDER}/new.png`, 'new');
  rmSync(join(root, FOLDER, 'gone.png'));
  const head = commit();
  const file = join(root, 'summary.md');
  const result = run({
    GITHUB_STEP_SUMMARY: file,
    GITHUB_SERVER_URL: 'server',
    GITHUB_REPOSITORY: 'owner/repo',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /3 baseline images changed/);
  const text = readFileSync(file, 'utf8');
  const image = (sha, name) =>
    `<img src="server/owner/repo/raw/${sha}/${FOLDER}/${name}.png" width="320">`;
  for (const row of [
    `| ink-dark<br>old<br>changed | ${image(before, 'old')} | ${image(head, 'old')} |`,
    `| ink-dark<br>new<br>new | - | ${image(head, 'new')} |`,
    `| ink-dark<br>gone<br>removed | ${image(before, 'gone')} | - |`,
  ])
    assert.ok(text.includes(row), text);
  assert.ok(!text.includes('same'));
});

test('a base that git does not know exits 1', () => {
  const result = run({ TURBO_SCM_BASE: 'missing' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /changed-images: git merge-base failed/);
});

test('a base commit that a new history left out gives no list and exits 0', () => {
  const file = join(root, 'left-out.md');
  const result = run({ TURBO_SCM_BASE: 'c'.repeat(40), GITHUB_STEP_SUMMARY: file });
  assert.equal(result.status, 0, result.stderr);
  const text = 'the base commit cccccccc is not in this history, so there is no list';
  assert.equal(result.stdout, `changed-images: ${text}\n`);
  assert.equal(readFileSync(file, 'utf8'), `Changed baseline images: ${text}.\n`);
});

test('a long list shows 60 rows of pictures and names the others', () => {
  const images = Array.from({ length: 62 }, (_, index) => ({
    word: 'changed',
    path: `${index}.png`,
  }));
  const text = summary({ before: 'x', after: 'y', images }, 'server');
  assert.equal(text.match(/<img /g).length, 120);
  assert.ok(
    text.includes('2 more, with no picture here:\n\n- changed: `60.png`\n- changed: `61.png`'),
  );
});
