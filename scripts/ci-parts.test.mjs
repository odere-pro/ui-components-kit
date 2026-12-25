import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { makeCommands } from './ci-checks.mjs';
import { LAYERS } from './faults-layers.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const commandsOf = (...parameters) => [
  ...makeCommands(ROOT, ['test', 'affected', 'TASKS=test', ...parameters]),
];
const LIBRARIES = ['astro', 'svelte'];
const START = 'pnpm exec turbo run test --affected';
const only = (names) =>
  names.map((name) => ` --filter=@odere-pro/ui-components-kit-${name}`).join('');
const OTHERS = `${START}${LIBRARIES.map((name) => ` --filter='!@odere-pro/ui-components-kit-${name}'`).join('')}`;

test('a part splits only the tests of the libraries, and part 1 runs each other package whole', () => {
  const both = `${START}${only(LIBRARIES)} -- --shard=`;
  assert.deepEqual(commandsOf('SHARD=1/2'), [`${both}1/2`, OTHERS]);
  assert.deepEqual(commandsOf('SHARD=2/2'), [`${both}2/2`]);
});

test('each library runs alone, and none runs the packages that are no library', () => {
  for (const name of LIBRARIES) {
    assert.deepEqual(commandsOf(`LIBRARY=${name}`), [`${START}${only([name])}`]);
    assert.deepEqual(commandsOf(`LIBRARY=${name}`, 'SHARD=1/2'), [
      `${START}${only([name])} -- --shard=1/2`,
    ]);
  }
  assert.deepEqual(commandsOf('LIBRARY=none'), [OTHERS]);
  assert.throws(() => commandsOf('LIBRARY=vue'), /LIBRARY is vue/);
});

test('a library that CI splits has no coverage limit, because 1 part never reaches it', () => {
  for (const name of LIBRARIES)
    assert.doesNotMatch(
      JSON.parse(read(`packages/${name}/package.json`)).scripts.test,
      /--coverage/,
      name,
    );
});

test('CI runs each part of the tests and of the measures of each library', () => {
  const workflow = read('.github/workflows/ci.yml');
  for (const task of ['test', 'measure']) {
    const count = Number(
      new RegExp(`matrix\\.task == '${task}' && format\\('\\{0\\}/(\\d+)'`).exec(workflow)?.[1],
    );
    assert.ok(count > 1);
    for (const name of LIBRARIES) {
      const row = new RegExp(`- task: ${task}\\n +library: ${name}\\n +part: (\\d+)`, 'g');
      assert.deepEqual(
        [...workflow.matchAll(row)].map(([, part]) => Number(part)),
        [...Array(count).keys()].map((index) => index + 1),
        `${task} ${name}`,
      );
    }
  }
  assert.match(workflow, /LIBRARY: .*matrix\.task == 'test' && 'none'/);
});

test('CI and the nightly run compare the images of each library in a job of its own', () => {
  for (const file of ['ci.yml', 'nightly.yml']) {
    const workflow = read(`.github/workflows/${file}`);
    const visual = workflow.slice(workflow.indexOf('  visual:'));
    assert.match(visual, /library: \[astro, svelte\]/, file);
    assert.match(visual, /name: visual-differences-\$\{\{ matrix\.library \}\}/, file);
  }
});

test('the nightly run checks the known faults of each layer in 1 job', () => {
  const workflow = read('.github/workflows/nightly.yml');
  const faults = workflow.slice(workflow.indexOf('  faults:'), workflow.indexOf('  visual:'));
  const parts = /layers:\n((?: +- \S+\n)+)/.exec(faults)?.[1].match(/[\w-]+(?=[,\n])/g);
  assert.match(faults, /make test faults FAULTS=\$\{\{ matrix\.layers \}\}/);
  assert.match(workflow, /make test faults FAULTS=image/);
  assert.deepEqual([...(parts ?? []), 'image'].sort(), [...LAYERS].sort());
});
