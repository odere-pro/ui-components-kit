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
const commandsOf = (...parameters) => [
  ...makeCommands(ROOT, ['test', 'affected', 'TASKS=test', ...parameters]),
];
const LIBRARIES = ['astro', 'react', 'svelte'];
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

test('each library has a fixture app, and runs it alone or with the others', () => {
  const apps = { astro: 'astro', react: 'react', svelte: 'sveltekit' };
  const forms = {
    fixture: (app) => `node scripts/fixture-check.mjs --app ${app}`,
    'fixture-changed': (app) => `node scripts/fixture-check.mjs --app ${app} --if-changed`,
    'fixture-webkit': (app) =>
      `FIXTURE_BROWSERS=webkit node scripts/fixture-check.mjs --app ${app}`,
  };
  for (const [command, form] of Object.entries(forms)) {
    const run = (...parameters) => [...makeCommands(ROOT, ['pkg', command, ...parameters])];
    assert.deepEqual(run(), Object.values(apps).map(form), command);
    for (const [library, app] of Object.entries(apps))
      assert.deepEqual(run(`LIBRARY=${library}`), [form(app)], command);
  }
});

test('pages-parity builds the 2 Storybooks, then compares their pages', () => {
  assert.deepEqual(
    [...makeCommands(ROOT, ['test', 'pages-parity'])],
    [
      `pnpm exec turbo run build-storybook${only(['astro', 'react'])}`,
      'pnpm --filter=@odere-pro/ui-components-kit-parity exec node src/pages/run.ts',
    ],
  );
});

test('walk-parity builds the 3 Storybooks, then walks the stories', () => {
  assert.deepEqual(
    [...makeCommands(ROOT, ['test', 'walk-parity', 'STORY=components-link'])],
    [
      `pnpm exec turbo run build-storybook${only(['astro', 'svelte', 'react'])}`,
      'pnpm --filter=@odere-pro/ui-components-kit-parity exec node src/walk/run.ts components-link',
    ],
  );
});

test('a library that CI splits has no coverage limit, because 1 part never reaches it', () => {
  for (const name of LIBRARIES)
    assert.doesNotMatch(
      JSON.parse(read(`packages/${name}/package.json`)).scripts.test,
      /--coverage/,
      name,
    );
});

const packRows = (workflow) =>
  [
    ...workflow.matchAll(
      /- task: pack-check\n +library: (\w+)\n +part: (\d+)\n(?: +browser: (\w+)\n)?/g,
    ),
  ].map(([, library, part, browser]) => ({ library, part, browser }));

test('CI tests the app of each library in Chromium and in WebKit, each in its own job', () => {
  const workflow = read('.github/workflows/ci.yml');
  const rows = packRows(workflow).filter(({ browser }) => browser !== undefined);
  assert.deepEqual(
    rows.map(({ library, browser }) => `${browser} ${library}`).sort(),
    ['chromium', 'webkit'].flatMap((browser) => LIBRARIES.map((name) => `${browser} ${name}`)),
  );
  assert.equal(new Set(rows.map(({ library, part }) => `${library}${part}`)).size, rows.length);
  assert.match(
    workflow,
    /- if: matrix\.task == 'pack-check' && matrix\.browser\n +run: make pkg fixture-changed\n +env:\n +LIBRARY: \$\{\{ matrix\.library \}\}\n +FIXTURE_BROWSERS: \$\{\{ matrix\.browser \}\}\n/,
  );
});

test('CI checks the packed packages and the size budget in 1 job that runs no fixture app', () => {
  const workflow = read('.github/workflows/ci.yml');
  const rows = packRows(workflow);
  const whole = rows.filter(({ browser }) => browser === undefined);
  assert.deepEqual(whole, [{ library: 'all', part: '1', browser: undefined }]);
  assert.deepEqual(
    rows.filter(({ part }) => part === '1'),
    whole,
  );
  assert.doesNotMatch(/ {8}task: \[(.+)\]/.exec(workflow)[1], /pack-check/);
  assert.match(workflow, /- if: \$\{\{ !matrix\.browser \}\}\n +run: make test affected TASKS=/);
  assert.match(
    workflow,
    /- if: matrix\.task == 'pack-check' && matrix\.part == 1\n +run: make pkg size\n/,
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
    assert.match(visual, /library: \[astro, svelte, react\]/, file);
    assert.match(visual, /name: visual-differences-\$\{\{ matrix\.library \}\}/, file);
  }
});

test('the nightly run checks each known fault in 1 job, and no job runs 2 groups at once', () => {
  const workflow = read('.github/workflows/nightly.yml');
  const job = workflow.slice(workflow.indexOf('  faults:'), workflow.indexOf('  visual:'));
  const parts = /matrix:\n +faults:\n((?: +- \S+\n)+)/.exec(job)?.[1].match(/[^\s-]\S*/g) ?? [];
  assert.match(job, /make test faults FAULTS=\$\{\{ matrix\.faults \}\}/);
  assert.match(workflow, /make test faults FAULTS=image/);
  const jobs = [...parts, 'image'].map((part) => select(faults, part));
  for (const list of jobs) assert.equal(groups(list).length, 1);
  assert.deepEqual(
    jobs.flatMap((list) => list.map(({ id }) => id)).sort(),
    faults.map(({ id }) => id).sort(),
  );
});

test('the nightly run gives each fault of the measures a job of its own', () => {
  const workflow = read('.github/workflows/nightly.yml');
  const slow = select(faults, 'measure').map(({ id }) => id);
  assert.ok(slow.length > 1);
  for (const id of slow) assert.match(workflow, new RegExp(`^ +- ${id}$`, 'm'));
});

test('the nightly run and the release split make check-all, and together the parts run all of it', () => {
  const all = [...makeCommands(ROOT, ['check-all'])].sort();
  for (const file of ['nightly.yml', 'release.yml']) {
    const workflow = read(`.github/workflows/${file}`);
    assert.doesNotMatch(workflow, /run: make check-all/, file);
    assert.match(workflow, /run: make test all$/m, file);
    const job = /^ {2}fixtures:\n(?: {4}.*\n|\n)+/m.exec(workflow)?.[0] ?? '';
    assert.match(job, /run: make pkg fixture LIBRARY=\$\{\{ matrix\.library \}\}$/m, file);
    const libraries = /library: \[(.+)\]/.exec(job)[1].split(', ');
    const apps = libraries.map((name) => makeCommands(ROOT, ['pkg', 'fixture', `LIBRARY=${name}`]));
    const rest = [...makeCommands(ROOT, ['test', 'all'])];
    assert.ok(
      apps.every((app) => app.size === 1 && !rest.includes([...app][0])),
      file,
    );
    assert.deepEqual([...rest, ...apps.flatMap((app) => [...app])].sort(), all, file);
  }
});
