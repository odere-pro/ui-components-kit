import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { loadGroups, loadVocab } from './vocab-data.mjs';
import { checkMarkdown, checkCode, inScope } from './vocab-check.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const script = join(here, 'vocab-check.mjs');
const env = Object.fromEntries(
  Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')),
);

const csvText =
  [
    'term,group,definition,do_not_use',
    'Badge,component,A state label,Tag; Status; ThemeToggle',
    'chip,variant,A look,pill; pill button',
    'focus ring,anatomy,The ring,glow; outline halo',
    'filters,behaviour,The logic that filters rows,search',
    'label,anatomy,The text of a control,caption (for a control)',
  ].join('\n') + '\n';
const groupsText =
  [
    'group,holds,checks',
    'component,A component,prose; name',
    'anatomy,A part,name; path',
    'variant,A look,name; value',
    'behaviour,Logic,name',
  ].join('\n') + '\n';
const vocab = loadVocab(csvText, loadGroups(groupsText));
const words = (findings) =>
  findings.map((finding) => `${finding.line}:${finding.check}:${finding.word}`);

test('VC-1 Markdown prose fails a deny word with 2 capitals and passes one with 1 capital', () => {
  const text = 'Use the ThemeToggle here.\nStatus of the run is fine.\n';
  assert.deepEqual(words(checkMarkdown(text, vocab)), ['1:prose:ThemeToggle']);
});

test('VC-1 a Markdown code span fails a deny name or value, a token path fails a segment', () => {
  const text = 'Set `pill` and `pillButton`.\nThe token `color.glow.1` and `focus.outline-halo`.\n';
  assert.deepEqual(words(checkMarkdown(text, vocab)), [
    '1:name:pill',
    '1:name:pill button',
    '2:path:glow',
    '2:path:outline halo',
  ]);
});

test('VC-1 a prop cell fails a deny name, and a qualified or lower-case prose word passes', () => {
  const text =
    '| Prop | Type |\n|---|---|\n| `glow` | string |\n\nA caption for a control, a search and a pill.\n';
  assert.deepEqual(words(checkMarkdown(text, vocab)), ['3:name:glow']);
});

test('VC-1 front matter and fenced blocks are not read', () => {
  const text = '---\ndescription: ThemeToggle\n---\n```js\nconst pill = 1;\n```\n';
  assert.deepEqual(checkMarkdown(text, vocab), []);
});

test('VC-2 code fails a component name, a joined name, a value, a custom property and an object key', () => {
  const lines = [
    'export function ThemeToggle() {}',
    'const pillButton = 1;',
    "const look = 'pill';",
    'a { color: var(--ui-glow-strong); }',
    '{ "glow": 1 }',
  ];
  assert.deepEqual(words(checkCode(lines.join('\n'), vocab)), [
    '1:name:ThemeToggle',
    '2:name:pill button',
    '3:value:pill',
    '4:path:glow',
    '5:name:glow',
  ]);
});

test('VC-2 code passes a variable with the lower-case form of a PascalCase deny word, an aria name and a value of a name-only row', () => {
  const lines = [
    'const status = 1;',
    '<li aria-selected="true">',
    '<input type="search">',
    'const tags = [];',
  ];
  assert.deepEqual(checkCode(lines.join('\n'), vocab), []);
});

test('VC-2 code passes a member of a platform global, and still fails a member of a library object', () => {
  const lines = [
    'const writer = navigator.glow;',
    'const query = window.location.search;',
    'copy.glow(root);',
    'const a = copy.document.glow;',
  ];
  assert.deepEqual(words(checkCode(lines.join('\n'), vocab)), ['3:name:glow', '4:name:glow']);
});

test('VC-2 code passes the value of the forced colours setting of the browser, and no other use of the word', () => {
  const active = { deny: [{ word: 'active', term: 'pressed', checks: new Set(['value']) }] };
  const lines = [
    "newPage({ forcedColors: 'active' });",
    "const state = 'active';",
    "const look = { colors: 'active' };",
  ];
  assert.deepEqual(words(checkCode(lines.join('\n'), active)), [
    '2:value:active',
    '3:value:active',
  ]);
});

test('VC-2 code passes the native attribute selected of an option, and fails the word in each other place', () => {
  const rows = [
    'term,group,definition,do_not_use',
    'pressed,state,A Button that is turned on,selected',
  ];
  const own = loadVocab(rows.join('\n'), loadGroups(`${groupsText}state,A state,name\n`));
  const lines = [
    '<option value="a" selected>A</option>',
    '<option value={a} selected={a === b}>A</option>',
    '<option>{selected}</option>',
    '<Button selected />',
    'const selected = 1;',
  ];
  assert.deepEqual(words(checkCode(lines.join('\n'), own)), [
    '3:name:selected',
    '4:name:selected',
    '5:name:selected',
  ]);
});

test('VC-2 in CSS the check reads only custom properties and class names, not the property names of CSS', () => {
  const css = '.glow { padding: 0; }\n.card { glow: 1; color: var(--ui-glow); }\n';
  assert.deepEqual(words(checkCode(css, vocab, 'a.css')), ['1:name:glow', '2:path:glow']);
  const astro = '<div class="x">\n<style>\n  .ok { glow: 1; }\n</style>\n<p>{glow}</p>\n';
  assert.deepEqual(words(checkCode(astro, vocab, 'A.astro')), ['5:name:glow']);
});

function repo() {
  const root = mkdtempSync(join(tmpdir(), 'vocab-'));
  const git = (...args) =>
    spawnSync(
      'git',
      [
        '-C',
        root,
        '-c',
        'user.name=t',
        '-c',
        'user.email=t@t.t',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      { env, encoding: 'utf8' },
    );
  git('init', '-q', '-b', 'main');
  mkdirSync(join(root, 'docs', 'standard'), { recursive: true });
  mkdirSync(join(root, 'packages'));
  mkdirSync(join(root, 'scripts'));
  writeFileSync(join(root, 'docs', 'standard', 'vocabulary.csv'), csvText);
  writeFileSync(join(root, 'docs', 'standard', 'vocabulary-groups.csv'), groupsText);
  writeFileSync(join(root, 'devkit.toml'), '[project]\napps = ["."]\n');
  writeFileSync(join(root, 'docs', 'old.md'), 'line one\nThe ThemeToggle is old.\n');
  spawnSync(process.execPath, [script, '--root', root, '--write-keep'], { env });
  git('add', '.');
  git('commit', '-q', '-m', 'base');
  git('checkout', '-q', '-b', 'work');
  return { root, git };
}

const run = (root, ...args) =>
  spawnSync(process.execPath, [script, '--root', root, ...args], { env, encoding: 'utf8' });

test('VC-4 the check reads only the lines that the branch adds, and gives the approved term', () => {
  const { root, git } = repo();
  writeFileSync(join(root, 'docs', 'old.md'), 'line one\nThe ThemeToggle is old.\nA clean line.\n');
  assert.equal(run(root, '--base', 'main').status, 0);
  writeFileSync(
    join(root, 'docs', 'old.md'),
    'line one\nThe ThemeToggle is old.\nA clean line.\nSet `pill` here.\n',
  );
  const result = run(root, '--base', 'main');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /docs\/old\.md:4: DS-4 do-not-use 'pill': use 'chip' \(name\)/);
  assert.doesNotMatch(result.stderr, /docs\/old\.md:2/);
  git('add', 'docs/old.md');
  git('commit', '-q', '-m', 'add');
  assert.equal(run(root, '--base', 'main').status, 1);
});

test('VC-4 an untracked file counts as added, and --staged reads only the staged lines', () => {
  const { root, git } = repo();
  writeFileSync(join(root, 'packages', 'new.ts'), "const look = 'pill';\n");
  assert.match(run(root, '--base', 'main').stderr, /packages\/new\.ts:1: DS-4 do-not-use 'pill'/);
  assert.equal(run(root, '--staged').status, 0);
  git('add', 'packages/new.ts');
  assert.equal(run(root, '--staged').status, 1);
});

test('VC-4 --all reads each tracked file, and a change of vocabulary.csv makes the check read all files', () => {
  const { root } = repo();
  assert.match(
    run(root, '--all').stderr,
    /docs\/old\.md:2: DS-4 do-not-use 'ThemeToggle': use 'Badge'/,
  );
  writeFileSync(
    join(root, 'docs', 'standard', 'vocabulary.csv'),
    csvText.replace('The ring', 'The focus ring'),
  );
  const result = run(root, '--base', 'main');
  assert.match(result.stdout + result.stderr, /vocabulary\.csv changed: check all files/);
  assert.match(result.stderr, /docs\/old\.md:2:/);
});

test('VC-4 a change of vocabulary-groups.csv makes the check read all files', () => {
  const { root } = repo();
  writeFileSync(
    join(root, 'docs', 'standard', 'vocabulary-groups.csv'),
    groupsText.replace('A part', 'A part of a page'),
  );
  const result = run(root, '--base', 'main');
  assert.match(result.stdout, /vocabulary-groups\.csv changed: check all files/);
  assert.match(result.stderr, /docs\/old\.md:2:/);
});

test('VC-4 a file outside the scope of the vocabulary is not read', () => {
  const { root } = repo();
  writeFileSync(join(root, 'scripts', 'tool.mjs'), "const look = 'pill';\n");
  writeFileSync(join(root, 'notes.md'), 'The ThemeToggle.\n');
  assert.equal(run(root, '--base', 'main').status, 0);
});

test('VC-4 without a base ref the check reads all files and says so', () => {
  const { root } = repo();
  const result = run(root, '--base', 'no-such-ref');
  assert.match(result.stdout + result.stderr, /no merge base with no-such-ref: check all files/);
  assert.equal(result.status, 1);
});

test('VC-5 the check fails when devkit.toml does not keep each term, and --write-keep fixes it', () => {
  const { root } = repo();
  writeFileSync(
    join(root, 'docs', 'standard', 'vocabulary.csv'),
    csvText + 'tone,variant,A colour,kind\n',
  );
  const result = run(root, '--base', 'main');
  assert.equal(result.status, 1);
  assert.match(
    result.stderr,
    /devkit\.toml \[lints\] ste_keep is out of date: run make docs vocab-keep/,
  );
  assert.equal(run(root, '--write-keep').status, 0);
  assert.match(readFileSync(join(root, 'devkit.toml'), 'utf8'), /"tone",/);
});

test('VC-5 a vocabulary that breaks the schema stops the check with exit 2', () => {
  const { root } = repo();
  writeFileSync(join(root, 'docs', 'standard', 'vocabulary.csv'), csvText + 'x,widget,d,\n');
  const result = run(root, '--all');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /group "widget"/);
});

test('VC-2 a style of a .tsx file passes a CSS stroke, and each other stroke fails', () => {
  const rows = 'border,anatomy,A width,stroke width\nline,anatomy,A colour,stroke\n';
  const lines = [
    "const line = { fill: 'none', strokeWidth: 1.5 };",
    "<path style={{ ...line, stroke: 'var(--ui-color-series-1)' }} />",
    'type Props = { stroke: string; strokeWidth: number };',
    "const look = { stroke: 'thick' };",
    '<Chart stroke="none" />',
    "<path style={{ stroke: 'var(--ui-glow)' }} />",
  ];
  const strokes = loadVocab(csvText + rows, loadGroups(groupsText));
  const found = (file) => words(checkCode(lines.join('\n'), strokes, file));
  const refused = ['3:name:stroke', '3:name:stroke width', '4:name:stroke', '5:name:stroke'];
  assert.deepEqual(found('a.tsx'), [...refused, '6:path:glow']);
  assert.deepEqual(found('a.ts').slice(0, 2), ['1:name:stroke width', '2:name:stroke']);
});

test('VC-6 the repo passes the full check', () => {
  const result = run(join(here, '..'), '--all');
  assert.equal(result.status, 0, result.stderr);
});

test('VC-7 inScope reads the 5 folders and skips the bad examples of a skill and the changelogs', () => {
  assert.equal(inScope('docs/a.md'), true);
  assert.equal(inScope('.claude/skills/ds-x/SKILL.md'), true);
  assert.equal(inScope('.claude/skills/ds-x/examples/good-name.md'), true);
  assert.equal(inScope('.claude/skills/ds-x/examples/bad-name.md'), false);
  assert.equal(inScope('packages/astro/README.md'), true);
  assert.equal(inScope('packages/astro/CHANGELOG.md'), false);
  assert.equal(inScope('scripts/a.mjs'), false);
  assert.equal(inScope('.claude/evals/x/prompt.md'), false);
});
