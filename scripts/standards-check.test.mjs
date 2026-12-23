import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkRules, checkIndex, checkRepo, checkLiveRows } from './standards-check.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const liveTable = (check, state = 'live') =>
  ['| Rule | Check | State |', '|---|---|---|', `| R | ${check} | ${state} |`].join('\n');
const env = {
  make: {
    targets: new Set(['check', 'docs.vocab']),
    groups: new Map([['docs', { commands: new Set(['vocab']), fallback: 'vocab' }]]),
  },
  fileExists: (file) => file === 'scripts/a.test.mjs',
};

test('S-3b a live row with a make target of the Makefile passes', () => {
  assert.deepEqual(checkLiveRows(liveTable('`make check`'), env), []);
});

test('S-3b a live row with a group and a command passes', () => {
  assert.deepEqual(checkLiveRows(liveTable('`make docs vocab`'), env), []);
  assert.equal(checkLiveRows(liveTable('`make docs nope`'), env).length, 1);
});

test('S-3b a live row with a node --test file that exists passes', () => {
  assert.deepEqual(checkLiveRows(liveTable('`node --test scripts/a.test.mjs`'), env), []);
});

test('S-3b a manual or planned row with any check passes', () => {
  assert.deepEqual(checkLiveRows(liveTable('`git status`', 'manual'), env), []);
  assert.deepEqual(checkLiveRows(liveTable('`some agent`', 'planned, phase 3'), env), []);
});

test('S-3b a live row with a skill as check fails', () => {
  assert.equal(checkLiveRows(liveTable('`house-rules:ste` skill'), env).length, 1);
});

test('S-3b a live row with an agent as check fails', () => {
  assert.equal(checkLiveRows(liveTable('`ds-a11y-reviewer` agent'), env).length, 1);
});

test('S-3b a live row with git status as check fails', () => {
  assert.equal(checkLiveRows(liveTable('`git status`'), env).length, 1);
});

test('S-3b a live row with a make target that is not defined fails', () => {
  assert.equal(checkLiveRows(liveTable('`make nothing`'), env).length, 1);
});

test('S-3b a live row with a node --test file that does not exist fails', () => {
  assert.equal(checkLiveRows(liveTable('`node --test scripts/none.test.mjs`'), env).length, 1);
});

test('S-3b checkRepo fails on a live row with a bad check', () => {
  const root = mkdtempSync(join(tmpdir(), 'std-'));
  mkdirSync(join(root, 'docs'));
  writeFileSync(
    join(root, 'docs', 'README.md'),
    '| [`standards.md`](standards.md) | x | written |',
  );
  writeFileSync(join(root, 'docs', 'standards.md'), liveTable('`git status`'));
  assert.equal(checkRepo(root).length, 1);
});

const scriptFiles = readdirSync(here).filter((name) => name.endsWith('.mjs'));

test('S-3b each script has 300 lines or less', () => {
  for (const name of scriptFiles) {
    assert.ok(readFileSync(join(here, name), 'utf8').split('\n').length <= 301, name);
  }
});

test('S-3b a hook or red-line script imports node modules only, and another script also a pinned dev tool', () => {
  const pkg = JSON.parse(readFileSync(join(here, '..', 'package.json'), 'utf8'));
  const tools = new Set(Object.keys(pkg.devDependencies || {}));
  for (const name of scriptFiles) {
    const strict = /^(hook|redline)-/.test(name) || name === 'repo.mjs';
    const specs = [
      ...readFileSync(join(here, name), 'utf8').matchAll(/^import .* from '([^']+)'/gm),
    ].map((m) => m[1]);
    for (const spec of specs) {
      const own = spec.startsWith('node:') || spec.startsWith('./');
      assert.ok(own || (!strict && tools.has(spec.split('/')[0])), `${name}: ${spec}`);
    }
  }
});

const table = (rows) => ['| Rule | Why | Check |', '|---|---|---|', ...rows].join('\n');

test('S-2 a rule row with a command passes', () => {
  assert.deepEqual(checkRules(table(['| R1 | why | `make redline all` |'])), []);
});

test('S-2 a rule row with an empty check fails', () => {
  assert.equal(checkRules(table(['| R1 | why |  |'])).length, 1);
});

test('S-2 a rule row with a check but no code span fails', () => {
  assert.equal(checkRules(table(['| R1 | why | by hand |'])).length, 1);
});

test('S-2 a table without a Check column is ignored', () => {
  assert.deepEqual(checkRules('| A | B |\n|---|---|\n| x | y |'), []);
});

const link = (path, state = 'written') => `| [\`${path}\`](${path}) | x | ${state} |`;
const folder = (name, state) => `| \`${name}\` | x | ${state} |`;

test('S-9 each guide must be in the index', () => {
  const readme = [link('a.md'), folder('dir/', 'written')].join('\n');
  assert.deepEqual(checkIndex(readme, ['README.md', 'a.md', 'dir/']), []);
  assert.equal(checkIndex(readme, ['README.md', 'a.md', 'dir/', 'b.md']).length, 1);
});

test('S-9 a row of an existing file that is not a link fails', () => {
  const problems = checkIndex('| `a.md` | x | written |', ['a.md']);
  assert.ok(problems.some((problem) => problem.includes('is not a link')));
});

test('S-9 a written file that says planned fails', () => {
  assert.equal(checkIndex(link('a.md', 'planned, phase 2'), ['a.md']).length, 1);
});

test('S-9 a Markdown file in a subfolder with no link row fails', () => {
  assert.equal(checkIndex(folder('guides/', 'written'), ['guides/', 'guides/a.md']).length, 1);
});

test('S-9 a subfolder file that a planned folder row covers but no link row lists fails', () => {
  const readme = folder('guides/', 'planned, phases 1 to 5');
  assert.equal(checkIndex(readme, ['guides/', 'guides/a.md']).length, 1);
});

test('S-9 a planned guides/ row passes when each file of docs/guides/ has a link row', () => {
  const readme = [
    folder('guides/', 'planned, phases 1 to 5'),
    link('guides/a.md'),
    link('guides/b.md'),
  ].join('\n');
  assert.deepEqual(checkIndex(readme, ['guides/', 'guides/a.md', 'guides/b.md']), []);
});

test('S-9 a link row to the README.md of a subfolder covers each file of that subfolder', () => {
  const entries = [
    'references/',
    'references/README.md',
    'references/a.md',
    'references/deep/',
    'references/deep/b.md',
  ];
  assert.deepEqual(checkIndex(link('references/README.md'), entries.slice(0, 3)), []);
  assert.equal(checkIndex(link('references/README.md'), entries).length, 1);
  assert.equal(checkIndex(folder('references/', 'written'), entries.slice(0, 3)).length, 2);
});

test('S-9 a planned folder row with no folder passes', () => {
  assert.deepEqual(checkIndex(folder('references/', 'planned, phase 2'), []), []);
});

test('S-9 checkRepo walks subfolders for link rows', () => {
  const root = mkdtempSync(join(tmpdir(), 'std-'));
  mkdirSync(join(root, 'docs', 'guides'), { recursive: true });
  writeFileSync(join(root, 'docs', 'README.md'), folder('guides/', 'planned, phase 2'));
  writeFileSync(join(root, 'docs', 'guides', 'a.md'), 'x');
  assert.equal(checkRepo(root).length, 1);
  writeFileSync(
    join(root, 'docs', 'README.md'),
    [folder('guides/', 'planned, phase 2'), link('guides/a.md')].join('\n'),
  );
  assert.deepEqual(checkRepo(root), []);
});

test('S-2 checkRepo reads a root and skips a missing register', () => {
  const root = mkdtempSync(join(tmpdir(), 'std-'));
  mkdirSync(join(root, 'docs'));
  writeFileSync(join(root, 'docs', 'README.md'), '| [`a.md`](a.md) | x | written |');
  writeFileSync(join(root, 'docs', 'a.md'), 'x');
  assert.deepEqual(checkRepo(root), []);
  writeFileSync(join(root, 'docs', 'standards.md'), table(['| R | w | |']));
  assert.equal(checkRepo(root).length, 2);
});
