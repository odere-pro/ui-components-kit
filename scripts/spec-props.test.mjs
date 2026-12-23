import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { checkProps, contractsOf, specFixtures, specProps } from './spec-props.mjs';

const field = (type, extra = {}) => ({ type, optional: false, ...extra });
const badgeContract = (props, fixtures) =>
  [
    'const string = () => ({ type: "string", optional: false }) as const;',
    `export const badge = { name: 'Badge', group: 'component', props: ${JSON.stringify(props)}, fixtures: ${JSON.stringify(fixtures)} } as const;`,
    'export const all: readonly unknown[] = [badge, string];',
  ].join('\n');
const goodProps = {
  label: field('string'),
  tone: field('enum', { values: ['pass', 'fail'], fallback: 'pass', optional: true }),
  items: field('list', { of: field('string') }),
};
const goodFixtures = { default: { label: 'a' }, pass: { label: 'b', tone: 'pass' } };
const specRows = [
  '| `label` | `string`, required | None | The text |',
  '| `tone` | `pass` or `fail` | `pass` | The tone |',
  '| `items` | A list of `string`, required | None | The items |',
];
const spec = (rows = specRows, fixtures = ['default', 'pass']) =>
  [
    '# Badge',
    '## Props',
    '| Prop | Values | Default | Definition |',
    '|---|---|---|---|',
    ...rows,
    '',
    '| Event | Payload | When |',
    '|---|---|---|',
    '| `go` | None | Never |',
    '## Fixtures',
    '| Fixture | Props | Shows |',
    '|---|---|---|',
    ...fixtures.map((name) => `| \`${name}\` | x | y |`),
    '',
    '| Tile | `name` |',
    '|---|---|',
    '| 1 | "x" |',
    '## Next',
  ].join('\n');

function repo(specText, contract) {
  const root = mkdtempSync(join(tmpdir(), 'props-'));
  const files = { 'specs/Badge.md': specText };
  if (contract !== undefined) files['packages/core/src/contracts/index.ts'] = contract;
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), text);
  }
  return root;
}

test('S3-8 props pass when names, kinds, required marks, values and fixtures match', () => {
  const root = repo(spec(), badgeContract(goodProps, goodFixtures));
  assert.deepEqual(checkProps(root, ['specs/Badge.md']), []);
  assert.deepEqual(checkProps(relative(process.cwd(), root), ['specs/Badge.md']), []);
});

test('S3-8 props pass with no contract index', () => {
  assert.deepEqual(checkProps(repo(spec('| `x` | y |')), ['specs/Badge.md']), []);
});

test('S3-8 props fail on an extra prop and on a missing prop', () => {
  const rows = [specRows[0], specRows[2], '| `size` | `string` | None | x |'];
  const problems = checkProps(repo(spec(rows), badgeContract(goodProps, goodFixtures)), [
    'specs/Badge.md',
  ]).join('\n');
  assert.match(problems, /the prop "size" is not in the contract/);
  assert.match(problems, /the contract prop "tone" is missing from the spec/);
});

test('S3-8 props fail on a kind, a required mark, an enum value and a default', () => {
  const rows = [
    '| `label` | `number` | None | x |',
    '| `tone` | `pass` or `bad`, required | `fail` | x |',
    specRows[2],
  ];
  const problems = checkProps(repo(spec(rows), badgeContract(goodProps, goodFixtures)), [
    'specs/Badge.md',
  ]).join('\n');
  assert.match(problems, /the prop "label" is string in the contract/);
  assert.match(problems, /the prop "label" is required in the contract/);
  assert.match(problems, /the prop "tone" is optional in the contract/);
  assert.match(problems, /the prop "tone" does not list the value "fail"/);
  assert.match(problems, /the prop "tone" has the default "pass" in the contract/);
});

test('S3-8 an enum value can be in quotes, and a missing value still fails', () => {
  const root = (values) =>
    repo(
      spec([specRows[0], `| \`tone\` | ${values} | \`pass\` | The tone |`, specRows[2]]),
      badgeContract(goodProps, goodFixtures),
    );
  assert.deepEqual(checkProps(root('`pass` or `"fail"`'), ['specs/Badge.md']), []);
  for (const values of ['`pass`', '`pass` or fail', '`pass` or `"failed"`'])
    assert.deepEqual(checkProps(root(values), ['specs/Badge.md']), [
      'specs/Badge.md: the prop "tone" does not list the value "fail"',
    ]);
});

test('S3-8 a prop row that cites an owner question skips the name and value checks', () => {
  const rows = [
    '| `label` | `number`: see Q-2 | None | x |',
    specRows[1],
    specRows[2],
    '| `extra` | `string`. The name waits on SQ-7 | None | x |',
  ];
  const root = repo(spec(rows), badgeContract(goodProps, goodFixtures));
  assert.deepEqual(checkProps(root, ['specs/Badge.md']), []);
});

test('S3-8 props fail when the fixture names differ', () => {
  const root = repo(spec(specRows, ['default', 'warn']), badgeContract(goodProps, goodFixtures));
  const problems = checkProps(root, ['specs/Badge.md']).join('\n');
  assert.match(problems, /the fixture "warn" is not in the contract/);
  assert.match(problems, /the contract fixture "pass" is missing from the spec/);
});

test('S3-8 a contract module that does not load gives 1 problem', () => {
  const problems = checkProps(repo(spec(), 'export const = ;'), ['specs/Badge.md']);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /packages\/core\/src\/contracts\/index\.ts: does not load/);
});

test('S3-8 the readers take only the Prop and Fixture tables', () => {
  assert.deepEqual([...specProps(spec()).keys()], ['label', 'tone', 'items']);
  assert.deepEqual(specFixtures(spec()), ['default', 'pass']);
  const found = contractsOf({ a: [{ name: 'X', props: {}, fixtures: {} }, 3], b: null });
  assert.deepEqual([...found.keys()], ['X']);
});
