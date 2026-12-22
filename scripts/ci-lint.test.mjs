import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lintWorkflow, workflowFiles } from './ci-lint.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const broken = ['on: push', 'jobs:', '  build:', '    steps:', '      - run: echo hi', ''].join(
  '\n',
);

test('F-7 ci-lint finds a fault in a broken workflow', async () => {
  const findings = await lintWorkflow(broken, 'broken.yml');
  assert.ok(findings.length >= 1);
});

const jobOn = (runner) =>
  [
    'on: push',
    'jobs:',
    '  build:',
    `    runs-on: ${runner}`,
    '    steps:',
    '      - run: echo hi',
    '',
  ].join('\n');

test('VR-9 ci-lint knows the Arm runner and still finds an unknown runner', async () => {
  assert.deepEqual(await lintWorkflow(jobOn('ubuntu-24.04-arm'), 'arm.yml'), []);
  for (const runner of ['ubuntu-24.04-armx', 'no-such-runner']) {
    const [finding] = await lintWorkflow(jobOn(runner), 'unknown.yml');
    assert.equal(finding?.kind, 'runner-label', runner);
  }
});

test('F-7 the 4 workflows exist and have no lint finding', async () => {
  const files = workflowFiles();
  assert.deepEqual(files.map((file) => file.split('/').pop()).sort(), [
    'ci.yml',
    'nightly.yml',
    'pages.yml',
    'release.yml',
  ]);
  for (const file of files) {
    assert.deepEqual(await lintWorkflow(read(file), file), [], file);
  }
});

test('F-7 ci.yml runs the affected checks with a turbo cache in parallel jobs', () => {
  const ci = read('.github/workflows/ci.yml');
  assert.match(ci, /--affected/);
  assert.match(ci, /TURBO_SCM_BASE/);
  assert.match(ci, /actions\/cache@/);
  assert.match(ci, /matrix:/);
  assert.match(ci, /make docs\.all redline\.all/);
});

test('R5-4 the packages job runs the fixture check of the affected packages', () => {
  const ci = read('.github/workflows/ci.yml');
  const packages = ci.slice(ci.indexOf('  packages:'));
  const step = packages.indexOf('run: make pkg fixture-changed');
  assert.ok(step >= 0);
  assert.ok(
    packages.lastIndexOf("if: matrix.task == 'pack-check'", step) >
      packages.indexOf('make dev install'),
  );
});

test('F-7 nightly.yml runs make check-all on a schedule', () => {
  const nightly = read('.github/workflows/nightly.yml');
  assert.match(nightly, /schedule:/);
  assert.match(nightly, /make check-all/);
});

test('F-7 pages.yml builds the Storybook of a library and deploys it', () => {
  const pages = read('.github/workflows/pages.yml');
  assert.match(pages, /build-storybook/);
  assert.match(pages, /deploy-pages@/);
});

test('F-7 each action is pinned to a full commit', () => {
  for (const file of workflowFiles()) {
    for (const [, ref] of read(file).matchAll(/uses: [\w./-]+@(\S+)/g)) {
      assert.match(ref, /^[0-9a-f]{40}$/, `${file}: ${ref}`);
    }
  }
});

test('F-7 the gates job installs the workspace before the script tests', () => {
  const ci = read('.github/workflows/ci.yml');
  const gates = ci.slice(ci.indexOf('  gates:'), ci.indexOf('  packages:'));
  const install = gates.indexOf('make dev install');
  assert.ok(gates.includes('pnpm/action-setup@'));
  assert.ok(install >= 0);
  assert.ok(install < gates.indexOf("node --test 'scripts/*.test.mjs'"));
});

test('VR-9 the visual jobs run on Arm, upload the images of a failure and get no write permission', () => {
  for (const [name, command] of [
    ['ci.yml', 'turbo run visual --affected'],
    ['nightly.yml', 'make test visual'],
  ]) {
    const workflow = read(`.github/workflows/${name}`);
    const visual = workflow.slice(workflow.indexOf('  visual:'));
    assert.match(visual, /runs-on: ubuntu-24\.04-arm/, name);
    assert.ok(visual.includes(command), name);
    assert.match(visual, /if: failure\(\)[\s\S]*actions\/upload-artifact@/, name);
    assert.match(visual, /path: packages\/\*\/visual\/out/, name);
    assert.doesNotMatch(workflow, /: write/, name);
  }
});
