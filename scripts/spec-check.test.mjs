import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSections, templateSections, specNames, run } from './spec-check.mjs';
import { contractProps, specProps } from './spec-props.mjs';
import { checkTokens, flattenTokens, pathsOfCell } from './spec-tokens.mjs';

const script = join(dirname(fileURLToPath(import.meta.url)), 'spec-check.mjs');
const template = ['# Name', '', '## Purpose', '', '## Props', '', '## Tokens', ''].join('\n');
const vocab = [
  'term,group,definition,do_not_use',
  'Badge,component,A label,Tag',
  'Frame,layout,The columns,Shell',
  'slot,anatomy,A place,hole',
].join('\n');
const dsRows = [1, 2, 3, 4, 5, 6, 7].map((n) => `| DS-${n} | Text for rule ${n} |`);
const specText = (extra = {}) =>
  [
    '# Badge',
    '## Purpose',
    'x',
    '## Props',
    '| Prop | Values | Definition |',
    '|---|---|---|',
    '| `tone` | text | x |',
    '| `label` | text | x |',
    '## Tokens',
    '| Token path | Rule | Use |',
    '|---|---|---|',
    `| \`color.text\` | ${extra.rule ?? 'C-1'} | x |`,
    '## Design rules',
    '| ID | How |',
    '|---|---|',
    ...(extra.ds ?? dsRows),
  ].join('\n');
const index = (rows) =>
  ['| Spec | Kind | Batch | State |', '|---|---|---|---|', ...rows].join('\n');
const goodIndex = index(['| [Badge](Badge.md) | component | 1 | open |']);

function repo(files, readme = goodIndex, extra = {}) {
  const root = mkdtempSync(join(tmpdir(), 'spec-'));
  for (const dir of ['specs', 'docs/standard', 'docs/design/principles']) {
    mkdirSync(join(root, dir), { recursive: true });
  }
  writeFileSync(join(root, 'specs', '_template.md'), template);
  writeFileSync(join(root, 'specs', 'README.md'), readme);
  writeFileSync(join(root, 'docs/standard/vocabulary.csv'), vocab);
  writeFileSync(join(root, 'docs/design/colour.md'), '## Colour roles (C-1)\n\nx\n');
  writeFileSync(
    join(root, 'docs/design/principles/README.md'),
    '| ID | Principle | Rule |\n|---|---|---|\n',
  );
  for (const [name, text] of Object.entries(files)) writeFileSync(join(root, name), text);
  for (const [name, text] of Object.entries(extra)) {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), text);
  }
  return root;
}

const badge = { 'specs/Badge.md': specText() };

test('S3-5 the sections of the template are its level 2 headings', () => {
  assert.deepEqual(templateSections(template), ['Purpose', 'Props', 'Tokens']);
  assert.deepEqual(specNames(vocab), ['Badge', 'Frame']);
});

test('S3-5 a spec with a missing or misordered section fails', () => {
  const sections = ['Purpose', 'Props'];
  assert.deepEqual(checkSections('a.md', '## Purpose\n## Props', sections), []);
  assert.match(checkSections('a.md', '## Purpose', sections)[0], /section "Props" is missing/);
  assert.match(checkSections('a.md', '## Props\n## Purpose', sections)[0], /not in the order/);
});

test('S3-5 check 1 passes when each value row cites a known rule', () => {
  assert.deepEqual(run(repo(badge), ['specs/Badge.md']).problems, []);
});

test('S3-5 check 1 accepts a row that points to a question', () => {
  const text = specText({ rule: 'No rule, see Q-1' });
  assert.deepEqual(run(repo({ 'specs/Badge.md': text }), ['specs/Badge.md']).problems, []);
});

test('S3-5 check 1 fails on a row with no rule and on an unknown rule', () => {
  const none = run(repo({ 'specs/Badge.md': specText({ rule: 'No rule' }) }), ['specs/Badge.md']);
  assert.match(none.problems.join('\n'), /the row "`color.text`" cites no rule ID/);
  const unknown = run(repo({ 'specs/Badge.md': specText({ rule: 'C-1, C-99' }) }), [
    'specs/Badge.md',
  ]);
  assert.match(unknown.problems.join('\n'), /cites C-99, which docs\/design does not give/);
});

test('S3-5 check 2 passes with 1 index row for each spec', () => {
  assert.deepEqual(run(repo(badge), ['specs/Badge.md']).problems, []);
});

test('S3-5 check 2 fails on no row and on a double row', () => {
  const none = run(repo(badge, index([])), ['specs/Badge.md']);
  assert.match(none.problems.join('\n'), /0 index rows for Badge, expected 1/);
  const twice = index([
    '| [Badge](Badge.md) | component | 1 | open |',
    '| [Badge](Badge.md) | component | 1 | open |',
  ]);
  assert.match(
    run(repo(badge, twice), ['specs/Badge.md']).problems.join('\n'),
    /2 index rows for Badge/,
  );
});

test('S3-5 check 3 passes when each term has a spec or a cut row', () => {
  const files = { 'specs/Badge.md': specText(), 'specs/Frame.md': specText() };
  const rows = index([
    '| [Badge](Badge.md) | component | 1 | open |',
    '| [Frame](Frame.md) | layout | 3 | open |',
  ]);
  assert.deepEqual(run(repo(files, rows), ['--all']).problems, []);
  const cut = index([
    '| [Badge](Badge.md) | component | 1 | open |',
    '| [Frame](Frame.md) | layout | 3 | cut |',
  ]);
  assert.deepEqual(run(repo(badge, cut), ['--all']).problems, []);
});

test('S3-5 check 3 fails when a term has no spec and its row is not cut', () => {
  const rows = index([
    '| [Badge](Badge.md) | component | 1 | open |',
    '| [Frame](Frame.md) | layout | 3 | open |',
  ]);
  const problems = run(repo(badge, rows), ['--all']).problems.join('\n');
  assert.match(problems, /specs\/Frame\.md: missing, the vocabulary term "Frame" has no spec/);
  assert.match(problems, /the index row Frame has no spec file/);
});

test('S3-5 check 4 passes when the props equal the contract props', () => {
  const contract =
    'export interface BadgeProps {\n  tone?: Tone;\n  readonly label: string;\n  onGo?: (a: number) => void;\n}\n';
  const root = repo(badge, goodIndex, {
    'packages/core/src/contracts/Badge.ts': contract.replace(/ {2}onGo.*\n/, ''),
  });
  assert.deepEqual(run(root, ['--props', 'specs/Badge.md']).problems, []);
});

test('S3-5 check 4 fails on an extra prop and on a missing prop', () => {
  const contract =
    'export interface BadgeProps {\n  tone?: { a: string; b: number };\n  size?: string;\n}\n';
  const root = repo(badge, goodIndex, { 'packages/core/src/contracts/Badge.ts': contract });
  const problems = run(root, ['--props', 'specs/Badge.md']).problems.join('\n');
  assert.match(problems, /the prop "label" is not in the contract/);
  assert.match(problems, /the contract prop "size" is missing from the spec/);
  assert.doesNotMatch(problems, /"a"|"b"/);
});

test('S3-5 check 4 reads nested members and type aliases correctly', () => {
  const source =
    'type XProps = {\n  a: { b: string };\n  c?: (e: number) => void;\n  d: "x" | "y";\n}';
  assert.deepEqual([...contractProps(source, 'X')], ['a', 'c', 'd']);
  assert.equal(contractProps(source, 'Y'), null);
  assert.deepEqual(
    [...specProps('## Props\n| Prop | V |\n|---|---|\n| `a` | x |\n| no prop | x |\n## Next')],
    ['a'],
  );
});

test('S3-5 check 5 passes with 1 text row for each of DS-1 to DS-7', () => {
  assert.deepEqual(run(repo(badge), ['specs/Badge.md']).problems, []);
});

test('S3-5 check 5 fails on a missing, a double and an empty DS row', () => {
  const missing = run(repo({ 'specs/Badge.md': specText({ ds: dsRows.slice(1) }) }), [
    'specs/Badge.md',
  ]);
  assert.match(missing.problems.join('\n'), /no row DS-1/);
  const double = run(repo({ 'specs/Badge.md': specText({ ds: [...dsRows, dsRows[2]] }) }), [
    'specs/Badge.md',
  ]);
  assert.match(double.problems.join('\n'), /2 rows DS-3/);
  const empty = run(
    repo({ 'specs/Badge.md': specText({ ds: [...dsRows.slice(0, 6), '| DS-7 | None. |'] }) }),
    ['specs/Badge.md'],
  );
  assert.match(empty.problems.join('\n'), /the row DS-7 has no text/);
});

test('S3-5 check 6 passes when an exported path is not marked proposal', () => {
  const readme = `${goodIndex}\n\n| Token path | Rule | Role |\n|---|---|---|\n| \`color.text\` | C-1 | Text |\n| \`color.focus\` | L-4 | Proposal: component layer |\n`;
  const tokens = JSON.stringify({ color: { text: { value: 'x' } } });
  const root = repo({}, readme, { 'packages/tokens/src/tokens.json': tokens });
  assert.deepEqual(run(root, ['--tokens']).problems, []);
});

test('S3-5 check 6 fails when an exported path is still marked proposal', () => {
  const readme = `${goodIndex}\n\n| Token path | Rule | Role |\n|---|---|---|\n| \`color.focus\` | L-4 | Proposal: component layer |\n| \`space.1\` to \`space.3\` | L-1 | Proposal |\n`;
  const tokens = JSON.stringify({ color: { focus: { $value: 'x' } }, space: { 2: { value: 1 } } });
  const root = repo({}, readme, { 'packages/tokens/src/tokens.json': tokens });
  const problems = run(root, ['--tokens']).problems;
  assert.equal(problems.length, 2);
  assert.match(
    problems.join('\n'),
    /"color.focus" is exported by packages\/tokens and still marked proposal/,
  );
  assert.match(problems.join('\n'), /"space.2"/);
});

test('S3-5 check 6 fails when the token source file is missing', () => {
  const problems = run(repo({}), ['--tokens']).problems;
  assert.equal(problems.length, 1);
  assert.match(problems[0], /packages\/tokens\/src\/tokens\.json: missing or not JSON/);
});

test('S3-5 token helpers flatten leaves and expand ranges', () => {
  assert.deepEqual(flattenTokens({ a: { b: { value: 1 }, c: 2 }, $schema: 'x' }), ['a.b', 'a.c']);
  assert.deepEqual(pathsOfCell('`space.1` to `space.3`'), ['space.1', 'space.2', 'space.3']);
});

test('S3-15 a range of more than 100 items gives 1 problem and no items', () => {
  const cell = '`space.1` to `space.101`';
  assert.deepEqual(pathsOfCell(cell), []);
  assert.equal(pathsOfCell('`space.1` to `space.100`').length, 100);
  const readme = `${goodIndex}\n\n| Token path | Rule | Role |\n|---|---|---|\n| ${cell} | L-1 | Proposal |\n`;
  const tokens = JSON.stringify({ space: { 2: { value: 1 } } });
  const root = repo({}, readme, { 'packages/tokens/src/tokens.json': tokens });
  const problems = run(root, ['--tokens']).problems;
  assert.equal(problems.length, 1);
  assert.match(problems[0], /more than 100 items/);
});

test('S3-9 a name with regex characters is matched as plain text', () => {
  assert.equal(contractProps('interface XYProps {\n  a: string;\n}', 'X.'), null);
  assert.deepEqual([...contractProps('type X.Props = {\n  a: string;\n}', 'X.')], ['a']);
  const readme = '| Token path | Rule | Role |\n|---|---|---|\n| `a+.*` | L-1 | Proposal |\n';
  assert.deepEqual(checkTokens(readme, new Set(['aa.x'])), []);
  assert.equal(checkTokens(readme, new Set(['a+.x'])).length, 1);
});

test('S3-5 the command exits 0 on a good repo and 1 on a bad spec', () => {
  const good = repo(badge);
  const out = execFileSync('node', [script, 'specs/Badge.md'], { cwd: good, encoding: 'utf8' });
  assert.match(out, /spec-check: ok, 1 specs/);
  const bad = repo({ 'specs/Badge.md': specText({ rule: 'none' }) });
  assert.throws(
    () => execFileSync('node', [script, 'specs/Badge.md'], { cwd: bad, stdio: 'pipe' }),
    {
      status: 1,
    },
  );
});
