import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'release-tag.mjs');
const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const env = clearGitEnv({ ...process.env });
const git = (root, ...args) =>
  execFileSync(
    'git',
    [
      ...['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@t.t', '-c', 'commit.gpgsign=false'],
      ...args,
    ],
    { env, stdio: 'ignore' },
  );

const repo = (packages, files = {}) => {
  const root = mkdtempSync(join(tmpdir(), 'release-tag-'));
  temps.push(root);
  const all = {
    '.changeset/README.md': 'About changesets.\n',
    ...Object.fromEntries(
      Object.entries(packages).map(([name, manifest]) => [
        `packages/${name}/package.json`,
        JSON.stringify({ name: `kit-${name}`, ...manifest }),
      ]),
    ),
    ...files,
  };
  for (const [path, text] of Object.entries(all)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '.');
  git(root, 'commit', '-q', '-m', 'Start');
  git(root, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  return root;
};

const check = (root, ...args) =>
  spawnSync(process.execPath, [SCRIPT, ...args], { cwd: root, env, encoding: 'utf8' });

const same = { a: { version: '1.2.3' }, b: { version: '1.2.3' } };

test('T-1 a tag with the version of each public package passes', () => {
  const root = repo({ ...same, c: { version: '0.0.0', private: true } });
  const result = check(root, 'v1.2.3');
  assert.equal(result.status, 0, result.stderr);
});

test('T-1 a tag fails when 1 package has another version, and the message names it', () => {
  const result = check(repo({ ...same, b: { version: '1.2.2' } }), 'v1.2.3');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /kit-b has the version 1\.2\.2, and the tag is v1\.2\.3/);
  assert.doesNotMatch(result.stderr, /kit-a/);
});

test('T-1 a tag of another shape fails', () => {
  const root = repo(same);
  for (const tag of ['1.2.3', 'v1.2', 'v1.2.3-beta.1', 'kit-a@1.2.3', 'v1.2.3\nv1.2.3'])
    assert.equal(check(root, tag).status, 1, tag);
  assert.equal(check(root).status, 2);
});

test('T-1 a tag fails when a changeset still waits for its version', () => {
  const result = check(repo(same, { '.changeset/new-icon.md': 'x' }), 'v1.2.3');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /1 changesets wait for a version: new-icon\.md/);
});

test('T-1 a tag of an older commit of main passes after a merge, and a commit outside main fails', () => {
  const root = repo(same);
  git(root, 'commit', '-q', '--allow-empty', '-m', 'Merge something');
  git(root, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  git(root, 'checkout', '-q', '--detach', 'HEAD~1');
  assert.equal(check(root, 'v1.2.3').status, 0);
  git(root, 'commit', '-q', '--allow-empty', '-m', 'Outside');
  const outside = check(root, 'v1.2.3');
  assert.equal(outside.status, 1);
  assert.match(outside.stderr, /not on main/);
});

test('T-1 a repo with no public package fails', () => {
  assert.equal(check(repo({}), 'v1.2.3').status, 1);
});
