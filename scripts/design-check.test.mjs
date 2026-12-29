import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { allowedValues, loadSections, nearest } from './design-rules.mjs';
import { declarations, scanStyle, styleText } from './design-drift.mjs';
import { checkFiles, isTheme, main, parseArgs } from './design-check.mjs';
import { REFS_PATH, renderRefs } from './design-refs.mjs';
import { lintText, tokenNames } from './token-lint.mjs';
import { TOKEN_FILE } from './figma-check.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const EXAMPLES = '.claude/skills/ds-design-drift/examples';
const rules = allowedValues(ROOT);

function expected(name) {
  const text = readFileSync(join(ROOT, EXAMPLES, 'README.md'), 'utf8');
  const part = text.split(`## ${name}`)[1].split('\n## ')[0];
  return part
    .split('\n')
    .map((line) => line.split('|').map((cell) => cell.trim()))
    .filter((cells) => /^\d+$/.test(cells[1] || ''))
    .map((cells) => `${cells[1]} ${cells[2]}`)
    .sort();
}

function idsOf(cell) {
  return cell
    .split(', ')
    .filter(Boolean)
    .flatMap((part) => {
      const [first, last = first] = part.split(' to ');
      const [letter, from] = first.split('-');
      const count = Number(last.split('-')[1]) - Number(from) + 1;
      return Array.from({ length: count }, (_, index) => `${letter}-${Number(from) + index}`);
    });
}

function homesIn(file, idColumn, fileOf) {
  return readFileSync(join(ROOT, file), 'utf8')
    .split('\n')
    .map((line) => line.split('|').map((cell) => cell.trim()))
    .filter((cells) => /^[A-Z]-\d+( to |, |$)/.test(cells[idColumn] || ''))
    .flatMap((cells) => idsOf(cells[idColumn]).map((id) => [id, fileOf(cells[2])]));
}

const found = (name) =>
  checkFiles(ROOT, new Map([[`${EXAMPLES}/${name}`, 'all']]), rules)
    .map((item) => `${item.line} ${item.id}`)
    .sort();

test('DC-1 the rules come from docs/design: spacing, radius, type, colour and motion', () => {
  assert.deepEqual([...rules.spacing.keys()], [3, 5, 8, 13, 21, 34, 55, 89, 144]);
  assert.deepEqual(
    [...rules.radii].sort((a, b) => a - b),
    [0, 3, 5, 8, 13, 21],
  );
  assert.equal(rules.border, 1);
  assert.equal(rules.ring, 2);
  assert.ok(rules.sizes.has(110) && rules.sizes.has(13));
  assert.equal(rules.palette.get('#BD4D00'), 'light seal');
  assert.equal(rules.palette.get('#D96629'), 'dark seal');
  assert.ok(rules.durations.has(150) && rules.durations.has(5000));
  assert.ok(rules.easings.has('cubic-bezier(0.4,0,0.2,1)'));
});

test('DC-2 each rule section of docs/design has a unique ID', () => {
  const ids = loadSections(ROOT).map((section) => section.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes('P-7') && ids.includes('S-5'));
});

test('DC-3 the good example has no finding', () => {
  assert.deepEqual(found('good-button.css'), []);
});

test('DC-4 the bad examples give each finding of the examples README', () => {
  assert.deepEqual(found('bad-button.css'), expected('bad-button.css'));
  assert.deepEqual(found('bad-migrated-card.css'), expected('bad-migrated-card.css'));
});

test('DC-5 a style block of a component file keeps its line numbers', () => {
  const text =
    '---\nconst a = 1;\n---\n<button />\n<style>\n  .ui-x {\n    padding: 10px;\n  }\n</style>\n';
  const [item] = scanStyle(styleText('X.astro', text), rules, { theme: false });
  assert.equal(item.line, 7);
  assert.equal(item.id, 'L-1');
});

test('DC-6 a theme file may hold raw colours of the palette, and not others', () => {
  const css = ':root {\n  --ui-color-accent: #BD4D00;\n  --ui-color-text: #123456;\n}\n';
  const ids = scanStyle(css, rules, { theme: true }).map((item) => `${item.line} ${item.id}`);
  assert.deepEqual(ids, ['3 C-1']);
  assert.ok(isTheme('packages/astro/.storybook/preview.css'));
  assert.ok(!isTheme('packages/astro/src/components/Button/Button.astro'));
});

test('DC-7 a value between 2 steps names both steps', () => {
  assert.deepEqual(nearest(4, rules.spacing.keys()), [3, 5]);
  const [item] = scanStyle('.ui-x {\n  gap: var(--ui-space-2, 4px);\n}\n', rules);
  assert.match(item.fix, /3 px .* or 5 px .*component kind decides/);
});

test('DC-8 a declaration over 2 lines and 2 declarations on 1 line are both read', () => {
  const decls = declarations(
    '.a { color: red; gap: 3px }\n.b {\n  transition:\n    opacity 150ms linear;\n}\n',
  );
  assert.deepEqual(
    decls.map((item) => `${item.line} ${item.prop}`),
    ['1 color', '1 gap', '3 transition'],
  );
});

test('DC-9 the changed-line scope reports only the lines that changed', () => {
  const root = mkdtempSync(join(tmpdir(), 'design-check-'));
  mkdirSync(join(root, 'docs'), { recursive: true });
  cpSync(join(ROOT, 'docs/design'), join(root, 'docs/design'), { recursive: true });
  const file = 'packages/x/a.css';
  mkdirSync(join(root, 'packages/x'), { recursive: true });
  writeFileSync(join(root, file), '.ui-a {\n  gap: 4px;\n  padding: 10px;\n}\n');
  const findings = checkFiles(root, new Map([[file, new Set([3])]]));
  assert.deepEqual(
    findings.map((item) => `${item.line} ${item.id}`),
    ['3 L-1', '3 DS-3'],
  );
});

test('DC-10 the command exits 2 on a bad option and 1 on a finding', () => {
  assert.throws(() => parseArgs(['--nope']));
  assert.throws(() => parseArgs(['--all', 'a.css']));
  const write = process.stderr.write;
  const out = process.stdout.write;
  process.stderr.write = () => true;
  process.stdout.write = () => true;
  try {
    assert.equal(main(['--nope'], ROOT), 2);
    assert.equal(main([`${EXAMPLES}/bad-button.css`], ROOT), 1);
    assert.equal(main([`${EXAMPLES}/good-button.css`], ROOT), 0);
  } finally {
    process.stderr.write = write;
    process.stdout.write = out;
  }
});

test('DC-11 the rule book of the skill is the current copy of docs/design', () => {
  assert.equal(readFileSync(join(ROOT, REFS_PATH), 'utf8'), renderRefs(ROOT));
});

test('DC-12 a changed rule changes what the check allows', () => {
  const root = mkdtempSync(join(tmpdir(), 'design-rules-'));
  mkdirSync(join(root, 'docs'), { recursive: true });
  cpSync(join(ROOT, 'docs/design'), join(root, 'docs/design'), { recursive: true });
  const path = join(root, 'docs/design/component-rules.md');
  writeFileSync(
    path,
    readFileSync(path, 'utf8').replace('Every border is 1 px', 'Every border is 2 px'),
  );
  assert.equal(allowedValues(root).border, 2);
  writeFileSync(path, readFileSync(path, 'utf8').replace('Every border is 2 px', 'Borders vary'));
  assert.throws(() => allowedValues(root), /L-4: the text changed/);
});

test('DC-13 a named file outside the repo is read, and a missing or non-style path exits 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'design-outside-'));
  const file = join(dir, 'select.css');
  writeFileSync(file, '.ui-select {\n  border-radius: 999px;\n}\n');
  const err = process.stderr.write;
  const out = process.stdout.write;
  let printed = '';
  process.stderr.write = () => true;
  process.stdout.write = (text) => {
    printed += text;
    return true;
  };
  try {
    assert.equal(main([file], ROOT), 1);
    assert.match(printed, /select\.css:2: L-5/);
    assert.equal(main([join(dir, 'none.css')], ROOT), 2);
    assert.equal(main([join(dir, 'notes.md')], ROOT), 2);
  } finally {
    process.stderr.write = err;
    process.stdout.write = out;
  }
});

test('DC-14 a removed outline passes only when a focus-visible ring replaces it', () => {
  const ids = (css) => scanStyle(css, rules).map((item) => `${item.line} ${item.id}`);
  assert.deepEqual(ids('.ui-a:focus {\n  outline: 0;\n}\n'), ['2 DS-5']);
  assert.deepEqual(
    ids(
      '.ui-a {\n  outline: none;\n}\n.ui-a:focus-visible {\n  outline: 2px solid var(--ui-color-accent);\n}\n',
    ),
    [],
  );
  assert.deepEqual(
    ids(
      '.ui-a:focus:not(:focus-visible) {\n  outline: none;\n}\n.ui-a:focus-visible {\n  outline: 2px solid var(--ui-color-accent);\n}\n',
    ),
    [],
  );
});

test('DC-15 a control height off the spacing steps is a finding', () => {
  const ids = scanStyle('.ui-a {\n  height: var(--ui-size-control, 40px);\n}\n', rules).map(
    (item) => item.id,
  );
  assert.deepEqual(ids, ['L-1']);
});

test('DC-16 the skill examples and the colour principles use only exported token names', () => {
  const names = tokenNames(JSON.parse(readFileSync(join(ROOT, TOKEN_FILE), 'utf8')));
  const files = [
    `${EXAMPLES}/good-button.css`,
    `${EXAMPLES}/bad-button.css`,
    `${EXAMPLES}/README.md`,
    `${EXAMPLES}/good-report.md`,
    '.claude/skills/ds-design-drift/references/migration.md',
    'docs/design/principles/colour-and-contrast.md',
  ];
  for (const file of files) {
    const text = readFileSync(join(ROOT, file), 'utf8');
    assert.deepEqual(lintText(file, text, 'all', names), []);
    const cited = [...text.matchAll(/`(--ui-[a-z0-9-]*[a-z0-9])`/g)].map((match) => match[1]);
    assert.deepEqual(
      cited.filter((name) => !names.has(name)),
      [],
      file,
    );
  }
});

test('DC-17 the clip box of visually-hidden.css may hold 1 px, and no other raw value', () => {
  const root = mkdtempSync(join(tmpdir(), 'design-check-'));
  mkdirSync(join(root, 'docs'), { recursive: true });
  cpSync(join(ROOT, 'docs/design'), join(root, 'docs/design'), { recursive: true });
  const body = '.ui-a {\n  block-size: 1px;\n  margin: -1px;\n  gap: 4px;\n  color: #ff0000;\n}\n';
  mkdirSync(join(root, 'packages/css/styles/components'), { recursive: true });
  const hidden = 'packages/css/styles/components/visually-hidden.css';
  const other = 'packages/css/styles/components/other.css';
  writeFileSync(join(root, hidden), body);
  writeFileSync(join(root, other), body);
  const lines = (file) =>
    checkFiles(root, new Map([[file, 'all']])).map((item) => `${item.line} ${item.id}`);
  assert.ok(lines(other).includes('2 L-1'));
  assert.ok(lines(other).includes('3 DS-3'));
  assert.ok(lines(other).some((item) => item.startsWith('5 ')));
  assert.deepEqual(
    lines(hidden),
    lines(other).filter((item) => !/^[23] /.test(item)),
  );
});

test('DC-19 only the top bar of the Frame can be glass, with the values of S-3', () => {
  const bar = ".ui-frame > :is([data-slot='top'], [data-slot='left'])";
  const glass = 'blur(var(--ui-space-3)) saturate(160%)';
  const found = (selector, value) =>
    scanStyle(`${selector} { backdrop-filter: ${value}; }`, rules).map(({ id }) => id);
  assert.deepEqual(found(bar, glass), []);
  assert.deepEqual(found('.ui-card', glass), ['S-3']);
  assert.deepEqual(found(bar, 'blur(12px)'), ['S-3']);
});

test('DC-18 the README and the skill name the file of each rule ID, and each ID 1 time', () => {
  const actual = loadSections(ROOT).map((section) => [section.id, section.file]);
  const readme = homesIn('docs/design/README.md', 4, (cell) =>
    join('docs/design', cell.match(/\]\(([^)]+)\)/)[1]),
  );
  const skill = homesIn('.claude/skills/ds-design-rule/references/homes.md', 3, (cell) =>
    cell.replaceAll('`', ''),
  );
  assert.deepEqual(readme.sort(), actual.sort());
  assert.deepEqual(skill.sort(), actual.sort());
});
