import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { environmentProblems, repositoryProblems } from './release-check.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'release-check.mjs');
const REPO = 'odere-pro/ui-components-kit';
const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const temp = () => {
  const dir = mkdtempSync(join(tmpdir(), 'release-check-'));
  temps.push(dir);
  return dir;
};

const good = {
  name: '@odere-pro/ui-components-kit-x',
  repository: {
    type: 'git',
    url: 'git+https://github.com/odere-pro/ui-components-kit.git',
    directory: 'packages/x',
  },
};

const repo = (manifest) => {
  const root = temp();
  mkdirSync(join(root, 'packages/x'), { recursive: true });
  writeFileSync(join(root, 'packages/x/package.json'), JSON.stringify(manifest));
  return root;
};

const fake = (command) => (code, body) => {
  const dir = temp();
  writeFileSync(join(dir, 'answer.json'), body);
  writeFileSync(join(dir, command), `#!/bin/sh\ncat "${dir}/answer.json"\nexit ${code}\n`);
  chmodSync(join(dir, command), 0o755);
  return dir;
};
const fakeGh = fake('gh');
const fakeNpm = fake('npm');

const check = (root, args = [], env = {}) =>
  spawnSync(process.execPath, [SCRIPT, ...args], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, GITHUB_REPOSITORY: REPO, ...env },
  });

const reviewed = {
  protection_rules: [{ type: 'required_reviewers', reviewers: [{ type: 'User' }] }],
};

test('H-5 a package with the repository of this repo passes', () => {
  const result = check(repo(good));
  assert.equal(result.status, 0, result.stderr);
});

test('H-5 a package with no repository, another address or another folder fails', () => {
  const bad = [
    { name: good.name },
    { ...good, repository: good.repository.url },
    { ...good, repository: { ...good.repository, url: 'git+https://github.com/other/repo.git' } },
    { ...good, repository: { ...good.repository, directory: 'packages/y' } },
  ];
  for (const manifest of bad) {
    const result = check(repo(manifest));
    assert.equal(result.status, 1, JSON.stringify(manifest));
    assert.match(result.stderr, /release-check: @odere-pro\/ui-components-kit-x: /);
  }
});

test('H-5 a repo with no package fails', () => {
  assert.equal(repositoryProblems([], REPO).length, 1);
});

test('H-5 the address must match in upper and lower case', () => {
  assert.equal(
    repositoryProblems([{ path: 'packages/x', manifest: good }], 'Odere-Pro/ui-components-kit')
      .length,
    1,
  );
});

test('H-5 the environment needs a rule with a reviewer', () => {
  assert.deepEqual(environmentProblems(reviewed, 'npm'), []);
  for (const answer of [
    {},
    { protection_rules: [] },
    { protection_rules: [{ type: 'branch_policy' }] },
    { protection_rules: [{ type: 'required_reviewers', reviewers: [] }] },
  ])
    assert.equal(environmentProblems(answer, 'npm').length, 1, JSON.stringify(answer));
});

test('H-5 --environment passes with a reviewer and fails when GitHub has no such environment', () => {
  const root = repo(good);
  const run = (dir) =>
    check(root, ['--environment', 'npm'], { PATH: `${dir}${delimiter}${process.env.PATH}` });
  const pass = run(fakeGh(0, JSON.stringify(reviewed)));
  assert.equal(pass.status, 0, pass.stderr);
  const missing = run(fakeGh(1, '{"status":"404"}'));
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /environment npm/);
  const text = run(fakeGh(0, 'not json'));
  assert.equal(text.status, 1);
});

test('H-5 --environment needs a name', () => {
  assert.equal(check(repo(good), ['--environment']).status, 2);
});

const names = (root, npm) =>
  check(root, ['--names'], { PATH: `${npm}${delimiter}${process.env.PATH}` });

test('R-7 the release goes on when npm has the name of each public package', () => {
  const result = names(repo(good), fakeNpm(0, JSON.stringify(good.name)));
  assert.equal(result.status, 0, result.stderr);
});

test('R-7 the release stops when npm does not have the name of a package', () => {
  const result = names(repo(good), fakeNpm(1, '{ "error": { "code": "E404" } }'));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /ui-components-kit-x is not on npm/);
});

test('R-7 the release stops when npm gives another error or no answer', () => {
  const broken = names(repo(good), fakeNpm(1, '{ "error": { "code": "E503" } }'));
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /E503/);
  assert.equal(names(repo(good), fakeNpm(0, '')).status, 1);
});

test('R-7 a repo with only private packages has no name to check', () => {
  const result = names(repo({ ...good, private: true }), fakeNpm(0, '""'));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no public package/);
});
