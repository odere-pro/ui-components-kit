import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type Token = { $type: string; $value: unknown };
type Tree = { [key: string]: Tree | Token };
type Theme = { id: string; selectedTokenSets: Record<string, string> };

const root = join(import.meta.dirname, '..', '..', '..');
const read = (path: string): string => readFileSync(join(root, path), 'utf8');
const file = JSON.parse(read('packages/tokens/tokens.json')) as Record<string, unknown>;
const themes = file.$themes as Theme[];
const order = (file.$metadata as { tokenSetOrder: string[] }).tokenSetOrder;
const sets = Object.fromEntries(order.map((name) => [name, file[name] as Tree]));
const semanticSets = order.filter((name) => name !== 'primitive');

const isToken = (node: Tree | Token): node is Token => '$value' in node;

const flatten = (tree: Tree, prefix = ''): Map<string, Token> => {
  const out = new Map<string, Token>();
  for (const [key, node] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isToken(node)) out.set(path, node);
    else for (const [p, t] of flatten(node, path)) out.set(p, t);
  }
  return out;
};

const primitives = flatten(sets.primitive);
const alias = (value: unknown): string | null => {
  const match = typeof value === 'string' ? /^\{([^}]+)\}$/.exec(value) : null;
  return match ? match[1] : null;
};

const mix = (value: unknown): { target: string; alpha: number } | null => {
  const match =
    typeof value === 'string' ? /^rgba\(\{([^}]+)\}, (0(?:\.\d+)?|1)\)$/.exec(value) : null;
  return match ? { target: match[1], alpha: Number(match[2]) } : null;
};

const themeTokens = (theme: Theme): Map<string, Token> => {
  const out = new Map<string, Token>();
  for (const name of order) {
    if (theme.selectedTokenSets[name] !== 'enabled' || name === 'component') continue;
    for (const [path, token] of flatten(sets[name])) out.set(path, token);
  }
  return out;
};

const tableCells = (markdown: string, heading: string): string[][] => {
  const start = markdown.indexOf(heading);
  assert.ok(start >= 0, `missing section ${heading}`);
  const end = markdown.indexOf('\n## ', start + heading.length);
  return markdown
    .slice(start, end < 0 ? undefined : end)
    .split('\n')
    .filter((line) => line.startsWith('|') && !/^\|[\s|:-]+$/.test(line))
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim()),
    );
};

const hexes = (text: string): string[] =>
  (text.match(/#[0-9A-Fa-f]{6}\b/g) ?? []).map((h) => h.toUpperCase());

const ruleColours = (): Set<string> => {
  const colour = read('docs/design/colour.md');
  const sections = [
    '## Light mode (C-1)',
    '## Dark mode (C-2)',
    '## Agent states (C-4)',
    '## Chart series (C-7)',
    '## Print mode (C-8)',
    '## Classic theme (C-9)',
  ];
  return new Set(
    sections.flatMap((s) => tableCells(colour, s).flatMap((row) => hexes(row.join(' ')))),
  );
};

const csvRows = (text: string): string[][] =>
  text
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const cells: string[] = [];
      let cell = '';
      let quoted = false;
      for (const ch of line) {
        if (ch === '"') quoted = !quoted;
        else if (ch === ',' && !quoted) {
          cells.push(cell);
          cell = '';
        } else cell += ch;
      }
      cells.push(cell);
      return cells;
    });

const vocabulary = csvRows(read('docs/standard/vocabulary.csv'));
const stateSegments = vocabulary
  .filter((r) => r[1] === 'agent-state')
  .map((r) => r[0].replace(/ /g, '-'));

const typeRoles = tableCells(read('docs/design/type.md'), '## Roles (T-2)')
  .slice(1)
  .map(([role]) => role.toLowerCase());

const rowPaths = (definition: string): Set<string> => {
  const out = new Set<string>();
  for (const [, path] of definition.matchAll(/`([a-z][\w.<>-]*)`/g)) {
    if (path.includes('<state>'))
      for (const s of stateSegments) out.add(path.replace('<state>', s));
    else if (path.includes('<role>'))
      for (const role of typeRoles) out.add(path.replace('<role>', role));
    else out.add(path);
  }
  const range = /`([\w.]+)\.1` to `\1\.(\d+)`/.exec(definition);
  if (range) for (let i = 1; i <= Number(range[2]); i += 1) out.add(`${range[1]}.${i}`);
  return out;
};

const namingRows = (path: string): string[] =>
  vocabulary
    .filter(([, group]) => ['token-role', 'size', 'anatomy'].includes(group))
    .filter(([, , definition]) => rowPaths(definition).has(path))
    .map(([term]) => term);

test('T-2a each set is in the set order and each theme uses the primitive set as its source', () => {
  for (const name of Object.keys(file).filter((k) => !k.startsWith('$')))
    assert.ok(order.includes(name), name);
  assert.deepEqual(
    themes.map((t) => t.id),
    ['light', 'dark', 'print', 'classic-light', 'classic-dark', 'classic-print'],
  );
  for (const theme of themes) assert.equal(theme.selectedTokenSets.primitive, 'source', theme.id);
});

test('T-2a each semantic token resolves to a primitive in each mode', () => {
  for (const theme of themes) {
    const tokens = themeTokens(theme);
    assert.ok(tokens.size > 0, theme.id);
    for (const [path, token] of tokens) {
      const target = alias(token.$value) ?? mix(token.$value)?.target;
      assert.ok(target, `${theme.id}: ${path} is not an alias`);
      const primitive = primitives.get(target);
      assert.ok(primitive, `${theme.id}: ${path} points to ${target}, which is not a primitive`);
      assert.equal(primitive.$type, token.$type, `${theme.id}: ${path} type`);
      assert.equal(alias(primitive.$value), null, `${theme.id}: ${target} is not a raw value`);
    }
  }
});

test('T-2a each mode defines the same semantic paths as light mode', () => {
  for (const mode of ['dark', 'print'])
    assert.deepEqual(
      [...flatten(sets.light).keys()].sort(),
      [...flatten(sets[mode]).keys()].sort(),
    );
});

test('T-2a each semantic path is named by exactly 1 vocabulary row (DS-4)', () => {
  for (const name of semanticSets) {
    for (const path of flatten(sets[name]).keys()) {
      const terms = namingRows(path);
      assert.equal(
        terms.length,
        1,
        `${path} is named by ${terms.length} rows: ${terms.join(', ')}`,
      );
    }
  }
});

test('T-1b the space row names space.1 to space.9', () => {
  for (let i = 1; i <= 9; i += 1) assert.deepEqual(namingRows(`space.${i}`), ['space']);
});

test('T-1b each of the 4 agent states maps to 1 path segment in each mode', () => {
  assert.equal(stateSegments.length, 4);
  assert.equal(new Set(stateSegments).size, 4);
  for (const mode of ['light', 'dark', 'print']) {
    const agent = flatten(sets[mode]);
    for (const segment of stateSegments) {
      assert.ok(agent.has(`color.agent.${segment}`), `${mode}: ${segment}`);
      assert.ok(agent.has(`color.agent.${segment}-wash`), `${mode}: ${segment}-wash`);
    }
    const used = [...agent.keys()]
      .filter((p) => p.startsWith('color.agent.'))
      .map((p) => p.slice('color.agent.'.length).replace(/-wash$/, ''));
    assert.deepEqual([...new Set(used)].sort(), [...stateSegments].sort(), mode);
  }
});

test('T-2a each primitive colour is a value of C-1, C-2, C-4 or C-7 to C-9', () => {
  const allowed = ruleColours();
  for (const [path, token] of primitives) {
    if (token.$type !== 'color') continue;
    assert.ok(
      allowed.has(String(token.$value).toUpperCase()),
      `${path} ${String(token.$value)} is not a rule value`,
    );
  }
});

test('T-2a each space step is the value of L-1', () => {
  const rows = tableCells(read('docs/design/layout.md'), '## Spacing (L-1)').slice(1);
  const steps = new Map(
    rows.map(([name, px]) => [name.replace(/`/g, '').replace('space-', 'space.'), `${px}px`]),
  );
  const space = flatten(sets.semantic);
  assert.equal(steps.size, 9);
  for (const [path, px] of steps) {
    const token = space.get(path);
    assert.ok(token, `${path} is missing`);
    const target = alias(token.$value);
    assert.equal(target && primitives.get(target)?.$value, px, path);
  }
});

test('T-2a the light side column has the confirmed surface value', () => {
  const light = flatten(sets.light);
  const value = (path: string): unknown =>
    primitives.get(alias(light.get(path)?.$value) ?? '')?.$value;
  assert.equal(value('color.side'), '#ECEBE7');
  assert.equal(value('color.side'), value('color.surface'));
});

test('T-2a each theme turns on its own mode set, the semantic set and the component set', () => {
  for (const theme of themes) {
    const on = Object.entries(theme.selectedTokenSets)
      .filter(([, state]) => state === 'enabled')
      .map(([name]) => name)
      .sort();
    const own = theme.id.startsWith('classic')
      ? ['classic', theme.id.replace(/^classic-print$/, 'print')]
      : [theme.id];
    assert.deepEqual(on, ['component', 'semantic', ...own].sort(), theme.id);
  }
});

const resolved = (mode: string, path: string): string =>
  String(primitives.get(alias(flatten(sets[mode]).get(path)?.$value) ?? '')?.$value);

const roleRows = (heading: string): [string, string][] =>
  tableCells(read('docs/design/colour.md'), heading)
    .slice(1)
    .map(([role, value]) => [role.replace(/ /g, '-'), hexes(value)[0]]);

test('T-2a each colour role has the value of its row in C-1 and C-2', () => {
  for (const [mode, heading] of [
    ['light', '## Light mode (C-1)'],
    ['dark', '## Dark mode (C-2)'],
  ]) {
    const rows = roleRows(heading);
    assert.equal(rows.length, 11, heading);
    for (const [role, hex] of rows)
      assert.equal(resolved(mode, `color.${role}`), hex, `${mode} ${role}`);
  }
});

test('T-2a each agent state has the colour and the washes of C-4', () => {
  const rows = tableCells(read('docs/design/colour.md'), '## Agent states (C-4)').slice(1);
  assert.equal(rows.length, 4);
  for (const [state, colour, lightWash, , darkWash] of rows) {
    const segment = state.replace(/ /g, '-');
    for (const mode of ['light', 'dark'])
      assert.equal(resolved(mode, `color.agent.${segment}`), hexes(colour)[0], `${mode} ${state}`);
    assert.equal(
      resolved('light', `color.agent.${segment}-wash`),
      hexes(lightWash)[0],
      `light ${state} wash`,
    );
    assert.equal(
      resolved('dark', `color.agent.${segment}-wash`),
      hexes(darkWash)[0],
      `dark ${state} wash`,
    );
  }
});

test('T-2a the chart context grey is the K-9 share of the text colour in each mode', () => {
  const rule = /context are grey ink: (\d+)% of the text colour/.exec(
    read('docs/design/components.md'),
  );
  assert.ok(rule, 'K-9 gives no share');
  for (const mode of ['light', 'dark', 'print']) {
    const tokens = flatten(sets[mode]);
    const grey = mix(tokens.get('color.chart-context')?.$value);
    assert.ok(grey, `${mode}: color.chart-context is not an rgba() mix`);
    assert.equal(grey.target, alias(tokens.get('color.text')?.$value), mode);
    assert.equal(grey.alpha, Number(rule[1]) / 100, mode);
  }
});
