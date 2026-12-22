import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type Node = { [key: string]: Node } & { $value?: unknown };

const packageDir = join(import.meta.dirname, '..');
const file = JSON.parse(readFileSync(join(packageDir, 'tokens.json'), 'utf8')) as Record<
  string,
  Node
>;
const guide = readFileSync(join(packageDir, 'AGENTS.md'), 'utf8');
const table = readFileSync(join(packageDir, 'names.md'), 'utf8');

const paths = (node: Node, prefix = ''): string[] =>
  Object.entries(node).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return '$value' in child ? [path] : paths(child, path);
  });

const semanticPaths = (): string[] => {
  const order = (file.$metadata as unknown as { tokenSetOrder: string[] }).tokenSetOrder;
  return [
    ...new Set(order.filter((set) => set !== 'primitive').flatMap((set) => paths(file[set]))),
  ].sort();
};

const tablePaths = (): string[] => {
  const start = table.indexOf('## Names');
  assert.ok(start >= 0, 'names.md has no section Names');
  const end = table.indexOf('\n## ', start + 1);
  return table
    .slice(start, end < 0 ? undefined : end)
    .split('\n')
    .map((line) => /^\| `([^`]+)` \|/.exec(line)?.[1])
    .filter((path): path is string => path !== undefined)
    .sort();
};

test('T-7a the names table of names.md equals the semantic paths of tokens.json', () => {
  const table = tablePaths();
  assert.ok(table.length > 0);
  assert.deepEqual(table, semanticPaths());
});

test('T-7a AGENTS.md names tokens.json as the token source (S3-5d)', () => {
  assert.match(guide, /The token source is `packages\/tokens\/tokens\.json`/);
});
