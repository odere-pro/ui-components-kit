import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tableRows } from './design-rules.mjs';

export const TOKEN_SOURCE = 'packages/tokens/tokens.json';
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

function enabledSets(source) {
  const themes = Array.isArray(source.$themes) ? source.$themes : [];
  const sets = themes.flatMap((theme) =>
    Object.entries(theme.selectedTokenSets ?? {})
      .filter(([, status]) => status === 'enabled')
      .map(([name]) => name),
  );
  return [...new Set(sets)].filter((name) => name in source);
}

export function exportedTokens(source) {
  const sets = enabledSets(source);
  if (sets.length === 0) return new Set(flattenTokens(source));
  return new Set(sets.flatMap((name) => flattenTokens(source[name])));
}

export function exportedPaths(root) {
  try {
    return exportedTokens(JSON.parse(readFileSync(join(root, TOKEN_SOURCE), 'utf8')));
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
  if (!path.includes('*'))
    return exported.has(path) || [...exported].some((item) => item.startsWith(`${path}.`));
  const pattern = new RegExp(`^${escapeRegExp(path).replace(/\\\*/g, '[^.]+')}$`);
  return [...exported].some((item) => pattern.test(item));
}

export function checkTokens(readme, exported) {
  return [
    ...oversizedRanges(readme),
    ...exportedProblems(readme, exported),
    ...unmarkedProblems(readme, exported),
  ];
}

const tokenCells = (text) =>
  tableRows(text.split('\n'))
    .filter((row) => 'Token path' in row)
    .map((row) => row['Token path']);

function unmarkedProblems(readme, exported) {
  const marked = new Set(proposalCells(readme));
  return tokenCells(readme)
    .filter((cell) => !marked.has(cell))
    .flatMap(pathsOfCell)
    .filter((path) => !isExported(path, exported))
    .map(
      (path) =>
        `specs/README.md: the path "${path}" is not exported by packages/tokens and not marked proposal`,
    );
}

export function checkSpecTokens(file, text, readme, exported) {
  const listed = new Set(tokenCells(readme).flatMap(pathsOfCell));
  return tokenCells(text)
    .flatMap(pathsOfCell)
    .filter((path) => !isExported(path, exported) && !listed.has(path))
    .map(
      (path) =>
        `${file}: the path "${path}" is not exported by packages/tokens and not in the token table of specs/README.md`,
    );
}

function exportedProblems(readme, exported) {
  return proposalPaths(readme)
    .filter((path) => isExported(path, exported))
    .map(
      (path) =>
        `specs/README.md: the path "${path}" is exported by packages/tokens and still marked proposal`,
    );
}
