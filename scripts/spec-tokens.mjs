import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tableRows } from './design-rules.mjs';

export const TOKEN_SOURCE = 'packages/tokens/src/tokens.json';
const LEAF_KEYS = ['$value', 'value'];
export const MAX_RANGE = 100;
const BACKTICK = /`([^`]+)`/g;

export function flattenTokens(node, prefix = []) {
  const isNode = node !== null && typeof node === 'object' && !Array.isArray(node);
  if (!isNode || LEAF_KEYS.some((key) => key in node))
    return prefix.length ? [prefix.join('.')] : [];
  return Object.entries(node).flatMap(([key, child]) =>
    key.startsWith('$') ? [] : flattenTokens(child, [...prefix, key]),
  );
}

export function exportedPaths(root) {
  try {
    return new Set(flattenTokens(JSON.parse(readFileSync(join(root, TOKEN_SOURCE), 'utf8'))));
  } catch {
    return null;
  }
}

function expandRange(first, last) {
  const a = /^(.*?)(\d+)$/.exec(first);
  const b = /^(.*?)(\d+)$/.exec(last);
  if (!a || !b || a[1] !== b[1]) return [first, last];
  if (Number(b[2]) - Number(a[2]) >= MAX_RANGE) return [];
  const paths = [];
  for (let n = Number(a[2]); n <= Number(b[2]); n += 1) paths.push(`${a[1]}${n}`);
  return paths;
}

export function pathsOfCell(cell) {
  const names = [...cell.matchAll(BACKTICK)].map((match) => match[1]);
  if (/`\s+to\s+`/.test(cell) && names.length === 2) return expandRange(names[0], names[1]);
  return names;
}

function proposalCells(readme) {
  return tableRows(readme.split('\n'))
    .filter((row) => 'Token path' in row)
    .filter((row) => /proposal/i.test(Object.values(row).join(' ')))
    .map((row) => row['Token path']);
}

export function proposalPaths(readme) {
  return proposalCells(readme).flatMap(pathsOfCell);
}

function oversizedRanges(readme) {
  return proposalCells(readme)
    .filter((cell) => /`\s+to\s+`/.test(cell) && pathsOfCell(cell).length === 0)
    .map((cell) => `specs/README.md: the range ${cell} has more than ${MAX_RANGE} items`);
}

export function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\/-]/g, '\\$&');
}

function isExported(path, exported) {
  if (!path.includes('*')) return exported.has(path);
  const pattern = new RegExp(`^${escapeRegExp(path).replace(/\\\*/g, '[^.]+')}$`);
  return [...exported].some((item) => pattern.test(item));
}

export function checkTokens(readme, exported) {
  return [...oversizedRanges(readme), ...exportedProblems(readme, exported)];
}

function exportedProblems(readme, exported) {
  return proposalPaths(readme)
    .filter((path) => isExported(path, exported))
    .map(
      (path) =>
        `specs/README.md: the path "${path}" is exported by packages/tokens and still marked proposal`,
    );
}
