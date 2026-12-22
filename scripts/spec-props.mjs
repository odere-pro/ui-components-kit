import { existsSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { tableRows } from './design-rules.mjs';
import { escapeRegExp } from './spec-tokens.mjs';

export const CONTRACT_DIR = 'packages/core/src/contracts';
const OPEN = new Set(['{', '(', '[']);
const CLOSE = new Set(['}', ')', ']']);
const MEMBER = /(?:^|[;,\n{])\s*(?:readonly\s+)?([A-Za-z_$][\w$]*)\??\s*:/g;

function bodyOf(source, name) {
  const head = new RegExp(
    `(?:interface\\s+${escapeRegExp(name)}Props\\b[^{]*|type\\s+${escapeRegExp(name)}Props\\s*=\\s*)\\{`,
  ).exec(source);
  if (!head) return null;
  let depth = 0;
  let top = '';
  for (let i = head.index + head[0].length - 1; i < source.length; i += 1) {
    const char = source[i];
    if (CLOSE.has(char)) depth -= 1;
    if (depth === 0 && char !== '{') break;
    if (depth === 1) top += char;
    if (OPEN.has(char)) depth += 1;
  }
  return top;
}

export function contractProps(source, name) {
  const body = bodyOf(source, name);
  if (body === null) return null;
  return new Set([...body.matchAll(MEMBER)].map((match) => match[1]));
}

export function specProps(text) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => /^## Props\s*$/.test(line));
  if (start < 0) return new Set();
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  const rows = tableRows(end < 0 ? rest : rest.slice(0, end)).filter((row) => 'Prop' in row);
  return new Set(
    rows
      .map((row) => row.Prop.replace(/`/g, '').trim())
      .filter((name) => /^[A-Za-z_$][\w$-]*$/.test(name)),
  );
}

export function compareProps(file, spec, contract) {
  const extra = [...spec].filter((name) => !contract.has(name));
  const missing = [...contract].filter((name) => !spec.has(name));
  return [
    ...extra.map((name) => `${file}: the prop "${name}" is not in the contract`),
    ...missing.map((name) => `${file}: the contract prop "${name}" is missing from the spec`),
  ];
}

export function checkProps(root, files) {
  return files.flatMap((file) => {
    const name = basename(file, '.md');
    const path = join(root, CONTRACT_DIR, `${name}.ts`);
    if (!existsSync(path)) return [];
    const contract = contractProps(readFileSync(path, 'utf8'), name);
    if (contract === null) return [`${CONTRACT_DIR}/${name}.ts: no type ${name}Props`];
    return compareProps(file, specProps(readFileSync(join(root, file), 'utf8')), contract);
  });
}
