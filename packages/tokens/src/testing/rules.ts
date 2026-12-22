import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Token = { $type: string; $value: unknown };
type Tree = { [key: string]: Tree | Token };

export const root = join(import.meta.dirname, '..', '..', '..', '..');
export const read = (path: string): string => readFileSync(join(root, path), 'utf8');

const file = JSON.parse(read('packages/tokens/tokens.json')) as Record<string, Tree>;

const isToken = (node: Tree | Token): node is Token => '$value' in node;

export const flatten = (tree: Tree, prefix = ''): Map<string, Token> => {
  const out = new Map<string, Token>();
  for (const [key, node] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isToken(node)) out.set(path, node);
    else for (const [p, t] of flatten(node, path)) out.set(p, t);
  }
  return out;
};

export const flattenSet = (name: string): Map<string, Token> => flatten(file[name] ?? {});

const primitives = flatten(file.primitive);
export const semantic = flatten(file.semantic);

export const resolve = (path: string): Token => {
  const token = semantic.get(path);
  assert.ok(token, `${path} is missing`);
  const match = /^\{([^}]+)\}$/.exec(String(token.$value));
  assert.ok(match, `${path} is not an alias`);
  const primitive = primitives.get(match[1]);
  assert.ok(primitive, `${path} points to ${match[1]}, which is not a primitive`);
  assert.equal(primitive.$type, token.$type, `${path} type`);
  return primitive;
};

export const group = (name: string): string[] =>
  [...semantic.keys()].filter((path) => path.startsWith(`${name}.`));

export const tableRows = (markdown: string, heading: string): string[][] => {
  const start = markdown.indexOf(heading);
  assert.ok(start >= 0, `missing section ${heading}`);
  const end = markdown.indexOf('\n## ', start + heading.length);
  return markdown
    .slice(start, end < 0 ? undefined : end)
    .split('\n')
    .filter((line) => line.startsWith('|') && !/^\|[\s|:-]+$/.test(line))
    .slice(1)
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim()),
    );
};

export const section = (markdown: string, heading: string): string => {
  const start = markdown.indexOf(heading);
  assert.ok(start >= 0, `missing section ${heading}`);
  const end = markdown.indexOf('\n## ', start + heading.length);
  return markdown.slice(start, end < 0 ? undefined : end);
};
