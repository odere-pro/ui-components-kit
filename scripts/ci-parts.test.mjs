import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { makeCommands } from './ci-checks.mjs';
import { faults } from './faults-data.mjs';
import { groups, select } from './faults.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const commandsOf = (shard) => [
  ...makeCommands(ROOT, ['test', 'affected', 'TASKS=test', `SHARD=${shard}`]),
];
const ASTRO = 'pnpm exec turbo run test --affected --filter=@odere-pro/astro -- --shard=';
const OTHERS = "pnpm exec turbo run test --affected --filter='!@odere-pro/astro'";

test('a part splits only the Astro tests, and part 1 runs each other package whole', () => {
  assert.deepEqual(commandsOf('1/2'), [`${ASTRO}1/2`, OTHERS]);
  assert.deepEqual(commandsOf('2/2'), [`${ASTRO}2/2`]);
});

test('the package that CI splits has no coverage limit, because 1 part never reaches it', () => {
  assert.doesNotMatch(JSON.parse(read('packages/astro/package.json')).scripts.test, /--coverage/);
});

test('CI runs each part of the tests and of the measures', () => {
  const workflow = read('.github/workflows/ci.yml');
  for (const task of ['test', 'measure']) {
    const count = Number(
      new RegExp(`matrix\\.task == '${task}' && format\\('\\{0\\}/(\\d+)'`).exec(workflow)?.[1],
    );
    const added = [...workflow.matchAll(new RegExp(`- task: ${task}\\n +part: (\\d+)`, 'g'))];
    const parts = [1, ...added.map(([, part]) => Number(part))];
    assert.ok(count > 1);
    assert.deepEqual(
      parts,
      [...Array(count).keys()].map((index) => index + 1),
    );
  }
});

test('the nightly run tries each known fault 1 time, and no job runs 2 groups at once', () => {
  const [, before] = read('.github/workflows/nightly.yml').split(/^ +faults:\n(?= +- )/m);
  const listed = [...before.split(/^ +steps:/m)[0].matchAll(/^ +- (\S+)$/gm)];
  const jobs = [...listed.map(([, names]) => names), 'image'].map((names) => select(faults, names));
  assert.ok(listed.length > 1);
  for (const job of jobs) assert.equal(groups(job).length, 1);
  assert.deepEqual(
    jobs.flatMap((job) => job.map(({ id }) => id)).sort(),
    faults.map(({ id }) => id).sort(),
  );
});
