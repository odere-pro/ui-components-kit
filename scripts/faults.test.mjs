import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { faults } from './faults-data.mjs';
import {
  LAYERS,
  brokenStories,
  countNode,
  countVitest,
  namesOfFailed,
  testPage,
  withFault,
} from './faults-layers.mjs';
import { checkFaults, groups, judge, judgeImages, select, stale } from './faults.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const root = mkdtempSync(join(tmpdir(), 'faults-test-'));
after(() => rmSync(root, { recursive: true, force: true }));

const fault = (id, layer, more = {}) => ({ id, layer, fault: id, ...more });
const list = [fault('a', 'core'), fault('b', 'page'), fault('c', 'image')];
const ids = (found) => found.map(({ id }) => id);

test('each fault of the list still fits its file', () => {
  assert.deepEqual(stale(ROOT, faults), []);
});

test('each layer has a fault, and each id is used 1 time', () => {
  assert.deepEqual([...new Set(faults.map(({ layer }) => layer))].sort(), [...LAYERS].sort());
  assert.equal(new Set(ids(faults)).size, faults.length);
});

test('2 image faults never share a component, because 1 run tests them together', () => {
  const names = faults.filter(({ layer }) => layer === 'image').map(({ on }) => on);
  assert.equal(new Set(names).size, names.length);
});

test('a call with no name runs each fault that needs no Docker', () => {
  assert.deepEqual(ids(select(list, undefined)), ['a', 'b']);
  assert.deepEqual(ids(select(list, '')), ['a', 'b']);
});

test('a name selects a fault or a layer, and an unknown name stops', () => {
  assert.deepEqual(ids(select(list, 'a, image')), ['a', 'c']);
  assert.throws(() => select(list, 'a,nothing'), /no fault or layer "nothing"/);
  const env = { ...process.env, FAULTS: 'nothing' };
  const result = spawnSync(process.execPath, [join(ROOT, 'scripts/faults.mjs')], {
    cwd: ROOT,
    encoding: 'utf8',
    env,
  });
  assert.equal(result.status, 2);
  assert.match(
    result.stderr,
    /Layers: core, tokens, css, render, story, svelte-render, svelte-story, measure, page, image/,
  );
});

test('each test filter of a fault names files that exist', () => {
  const folders = {
    render: 'packages/astro/src',
    story: 'packages/astro/src',
    measure: 'packages/astro',
    'svelte-render': 'packages/svelte/src',
    'svelte-story': 'packages/svelte/src',
  };
  for (const { id, layer, on } of faults.filter((item) => item.on && item.layer !== 'image'))
    assert.ok(existsSync(join(ROOT, folders[layer] ?? 'fixtures/astro-app', on)), id);
});

test('the page faults, the image faults, the Svelte faults and the others run at the same time', () => {
  const more = [fault('d', 'story'), fault('e', 'svelte-render'), fault('f', 'svelte-story')];
  const found = groups([...list, ...more]).map(ids);
  assert.deepEqual(found, [['a', 'd'], ['b'], ['c'], ['e', 'f']]);
});

test('a text that is missing or there 2 times makes a fault stale', () => {
  writeFileSync(join(root, 'a.css'), 'one two two');
  const at = (find) => fault(find, 'css', { file: 'a.css', find });
  assert.equal(stale(root, [at('one')]).length, 0);
  assert.match(stale(root, [at('two')])[0], /two: its text is not in a\.css exactly 1 time/);
  assert.equal(stale(root, [at('three')]).length, 1);
});

test('a fault goes in as plain text and comes out again, also after an error', async () => {
  const path = join(root, 'b.css');
  writeFileSync(path, 'color: red;');
  const change = { file: 'b.css', find: 'red', replace: "$& $'" };
  await withFault(root, change, () => assert.equal(readFileSync(path, 'utf8'), "color: $& $';"));
  await assert.rejects(
    withFault(root, change, () => {
      throw new Error('stop');
    }),
  );
  assert.equal(readFileSync(path, 'utf8'), 'color: red;');
});

test('a failed test catches a fault, and a run with no test proves nothing', () => {
  assert.equal(judge({ total: 5, failed: 1 }), 'caught');
  assert.equal(judge({ total: 5, failed: 0 }), 'missed');
  assert.equal(judge({ total: 0, failed: 0 }), 'broken');
});

test('the counts come from the report of Vitest and the output of node', () => {
  assert.deepEqual(countVitest({ numTotalTests: 4, numFailedTests: 1 }), { total: 4, failed: 1 });
  assert.deepEqual(countNode('# tests 12\n# pass 10\n# fail 2\n'), { total: 12, failed: 2 });
  assert.deepEqual(countNode('no report'), { total: 0, failed: 0 });
});

test('a run of Vitest names each failed test and its message', () => {
  const passed = { status: 'passed', fullName: 'one', failureMessages: [] };
  const failed = { status: 'failed', fullName: 'two', failureMessages: ['Error: too wide'] };
  const testResults = [{ assertionResults: [passed, failed] }, { assertionResults: [] }];
  assert.equal(namesOfFailed({ testResults }), 'failed: two\n  Error: too wide');
  assert.equal(namesOfFailed({ testResults: [] }), '');
});

const APP_TESTS = `
import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
test('the app gives its settings', () => assert.equal(process.env.FROM_APP, 'yes'));
test('a wide page', () => assert.fail('too wide'));
test('a known gap', { todo: true }, () => assert.fail('known'));
describe('a slow page', () => {
  before(() => { throw new Error('Timeout 3000ms exceeded'); });
  test('waits', () => {});
});
describe('a group', () => test('inside', () => { throw new Error('no ring'); }));
`;

test('a page run uses the test command of the app, and names each failed test and its message', async (t) => {
  const context = process.env.NODE_TEST_CONTEXT;
  delete process.env.NODE_TEST_CONTEXT;
  t.after(() => context !== undefined && (process.env.NODE_TEST_CONTEXT = context));
  const app = join(root, 'app');
  mkdirSync(app);
  const scripts = { build: 'node --version', test: 'FROM_APP=yes node --test' };
  writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'app', scripts }));
  writeFileSync(join(app, 'one.test.mjs'), APP_TESTS);
  writeFileSync(join(app, 'other.test.mjs'), "throw new Error('the filter is lost');");
  const { total, failed, output } = await testPage(app, ['one.test.mjs']);
  assert.deepEqual({ total, failed }, { total: 5, failed: 2 });
  assert.deepEqual(output.slice(output.indexOf('failed: ')).split('\n'), [
    'failed: a wide page (one.test.mjs:5:1)',
    '  too wide',
    'failed: a slow page (one.test.mjs:7:1)',
    '  Timeout 3000ms exceeded',
    'failed: inside (one.test.mjs:11:27)',
    '  no ring',
  ]);
});

const lab = (clean, broken) => ({
  test: () => ({ output: '', ...clean }),
  inject: () => ({ output: '', ...broken }),
});
const one = [fault('a', 'core')];

test('a missed fault and a broken fault are problems, a caught fault is not', async () => {
  const clean = { total: 5, failed: 0 };
  assert.equal(await checkFaults(lab(clean, { total: 5, failed: 2 }), one), 0);
  assert.equal(await checkFaults(lab(clean, { total: 5, failed: 0 }), one), 1);
  assert.equal(await checkFaults(lab(clean, { total: 0, failed: 0 }), one), 1);
});

test('tests that fail with no fault stop the check, so they never count as a catch', async () => {
  const caught = { total: 5, failed: 2 };
  assert.equal(await checkFaults(lab({ total: 5, failed: 1 }, caught), one), 1);
  assert.equal(await checkFaults(lab({ total: 0, failed: 0 }, caught), one), 1);
});

test('a page of the guide shows many components, so it can change with any of them', () => {
  const images = [fault('names', 'image', { on: 'chart' })];
  const found = judgeImages(images, ['guide-05-component-rules__page-actual.png']);
  assert.deepEqual(found.other, []);
  assert.equal(found.results[0].verdict, 'missed');
});

test('an image fault needs a changed image of its component, and no other component can change', () => {
  const images = [
    fault('ring', 'image', { on: 'panel' }),
    fault('names', 'image', { on: 'chart' }),
  ];
  const { results, other } = judgeImages(images, ['x-panel__done-actual.png', 'x-link-actual.png']);
  assert.deepEqual(
    results.map(({ verdict }) => verdict),
    ['caught', 'missed'],
  );
  assert.deepEqual(other, ['x-link-actual.png']);
});

test('an example that uses the component can change too, but it is no catch and it cannot break', () => {
  const names = [fault('names', 'image', { on: 'barchart', also: ['live-docs'] })];
  const image = 'examples-live-docs__default-actual.png';
  const { results, other } = judgeImages(names, [image, 'x-link-actual.png']);
  assert.equal(results[0].verdict, 'missed');
  assert.deepEqual(other, ['x-link-actual.png']);
  const story = 'visual-dark (chromium)  src/screens/live-docs/live-docs.stories.ts > Default';
  assert.deepEqual(judgeImages(names, [], [story]).other, [story]);
});

test('a story that fails before its image proves nothing, also when another image changed', () => {
  const story = 'visual-dark (chromium)  src/components/BarChart/BarChart.stories.ts > Default';
  const names = [fault('names', 'image', { on: 'barchart' })];
  const { results, other } = judgeImages(names, ['x-barchart__one-actual.png'], [story]);
  assert.equal(results[0].verdict, 'broken');
  assert.deepEqual(other, []);
  const link = 'visual-dark (chromium)  src/components/Link/Link.stories.ts > Default';
  assert.deepEqual(judgeImages(names, [], [link]).other, [link]);
});

test('a story is broken when it fails with another error than a changed image', () => {
  const heading = (name) => `\u001b[41m FAIL \u001b[49m visual-dark (chromium)  ${name}`;
  const output = [
    'Failed Tests 4',
    heading('a.stories.ts > One'),
    heading('a.stories.ts > Two'),
    'Error: Legend: items[0].label: the text is empty',
    heading('b.stories.ts > Page'),
    'Error: expect(element).toMatchScreenshot()',
    '',
  ].join('\n');
  assert.deepEqual(brokenStories(output), [
    'visual-dark (chromium)  a.stories.ts > One',
    'visual-dark (chromium)  a.stories.ts > Two',
  ]);
  assert.deepEqual(brokenStories('Test Files  266 passed'), []);
});
