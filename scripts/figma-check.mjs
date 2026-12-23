import { existsSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const TOKEN_FILE = 'packages/tokens/tokens.json';
const ALIAS = /\{([^{}]+)\}/g;
const STATUS = new Set(['source', 'enabled', 'disabled']);
const ACTIVE = new Set(['source', 'enabled']);

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export const setNames = (doc) => Object.keys(doc).filter((key) => !key.startsWith('$'));

const hasChild = (node) => Object.keys(node).some((key) => !key.startsWith('$'));

export function walkSet(group, visit, path = [], type = group.$type) {
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$')) continue;
    const at = [...path, key];
    if (!isObject(node)) visit({ path: at, bad: true });
    else if ('$value' in node || !hasChild(node))
      visit({ path: at, token: node, type: node.$type ?? type });
    else walkSet(node, visit, at, node.$type ?? type);
  }
}

export function aliasesOf(value) {
  if (typeof value === 'string') return [...value.matchAll(ALIAS)].map((match) => match[1].trim());
  if (Array.isArray(value)) return value.flatMap(aliasesOf);
  if (isObject(value)) return Object.values(value).flatMap(aliasesOf);
  return [];
}

function setTokens(set, setName, findings) {
  const tokens = new Map();
  walkSet(set, ({ path, token, type, bad }) => {
    const name = path.join('.');
    if (bad) return findings.push(`${setName}: ${name}: not a token or a group`);
    if (token.$value === null || token.$value === undefined || token.$value === '')
      findings.push(`${setName}: ${name}: no $value`);
    if (typeof type !== 'string' || type === '') findings.push(`${setName}: ${name}: no $type`);
    tokens.set(name, token.$value);
  });
  return tokens;
}

function loops(start, values) {
  const seen = new Set();
  const todo = [start];
  while (todo.length) {
    for (const next of aliasesOf(values.get(todo.pop()))) {
      if (next === start) return true;
      if (values.has(next) && !seen.has(next)) {
        seen.add(next);
        todo.push(next);
      }
    }
  }
  return false;
}

function checkOrder(doc, sets, findings) {
  const order = isObject(doc.$metadata) ? doc.$metadata.tokenSetOrder : undefined;
  if (!Array.isArray(order)) {
    findings.push('$metadata.tokenSetOrder is missing');
    return sets;
  }
  for (const set of sets)
    if (!order.includes(set)) findings.push(`set ${set} is not in $metadata.tokenSetOrder`);
  for (const set of order)
    if (!sets.includes(set)) findings.push(`$metadata.tokenSetOrder names ${set}, which is no set`);
  return order.filter((set) => sets.includes(set));
}

function activeSets(selected, label, sets, findings) {
  const active = [];
  for (const [set, status] of Object.entries(selected)) {
    if (!sets.includes(set)) findings.push(`theme ${label}: names ${set}, which is no set`);
    else if (!STATUS.has(status)) findings.push(`theme ${label}: set ${set} has status ${status}`);
    else if (ACTIVE.has(status)) active.push(set);
  }
  return active;
}

function themeLabel(theme, index) {
  return isObject(theme) && typeof theme.name === 'string' && theme.name ? theme.name : `#${index}`;
}

function checkThemes(doc, sets, findings) {
  if (!Array.isArray(doc.$themes) || doc.$themes.length === 0) {
    findings.push('$themes is missing or empty');
    return [];
  }
  const themes = [];
  doc.$themes.forEach((theme, index) => {
    const label = themeLabel(theme, index);
    if (label === `#${index}`) findings.push(`theme ${label}: no name`);
    if (!isObject(theme) || !isObject(theme.selectedTokenSets)) {
      findings.push(`theme ${label}: no selectedTokenSets`);
      return;
    }
    themes.push({ label, active: activeSets(theme.selectedTokenSets, label, sets, findings) });
  });
  for (const set of sets)
    if (!themes.some((theme) => theme.active.includes(set)))
      findings.push(`set ${set} is in no theme`);
  return themes;
}

function checkAliases(themes, order, tokensBySet, findings) {
  for (const { label, active } of themes) {
    const sets = order.filter((set) => active.includes(set));
    for (const set of active) if (!sets.includes(set)) sets.push(set);
    const values = new Map();
    for (const set of sets)
      for (const [name, value] of tokensBySet.get(set)) values.set(name, value);
    for (const set of sets)
      for (const [name, value] of tokensBySet.get(set)) {
        for (const alias of aliasesOf(value))
          if (!values.has(alias))
            findings.push(`theme ${label}: ${set}: ${name}: {${alias}} does not resolve`);
        if (loops(name, values)) findings.push(`theme ${label}: ${set}: ${name}: alias loop`);
      }
  }
}

export function checkTokens(doc) {
  if (!isObject(doc)) return ['the token file is not a JSON object'];
  const findings = [];
  const sets = setNames(doc);
  if (sets.length === 0) findings.push('the token file has no token set');
  const tokensBySet = new Map();
  for (const set of sets) {
    if (!isObject(doc[set])) findings.push(`set ${set} is not an object`);
    tokensBySet.set(set, isObject(doc[set]) ? setTokens(doc[set], set, findings) : new Map());
  }
  const order = checkOrder(doc, sets, findings);
  const themes = checkThemes(doc, sets, findings);
  checkAliases(themes, order, tokensBySet, findings);
  return [...new Set(findings)];
}

export function parseArgs(argv) {
  const args = { root: null, file: null };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--root') args.root = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`unknown option ${arg}`);
    else if (args.file) throw new Error('give one token file');
    else args.file = arg;
  }
  if (args.root === undefined) throw new Error('--root needs a folder');
  return args;
}

export function main(argv, root = process.cwd()) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`figma-check: ${error.message}\n`);
    return 2;
  }
  const base = args.root || root;
  const file = args.file || TOKEN_FILE;
  const path = isAbsolute(file) ? file : join(base, file);
  if (!existsSync(path)) {
    if (args.file) {
      process.stderr.write(`figma-check: cannot read ${file}\n`);
      return 2;
    }
    process.stdout.write(`figma-check: ${TOKEN_FILE} is missing, nothing to check\n`);
    return 0;
  }
  let doc;
  try {
    doc = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    process.stdout.write(`${file}: not valid JSON: ${error.message}\n`);
    return 1;
  }
  const findings = checkTokens(doc);
  if (findings.length)
    process.stdout.write(`${findings.map((item) => `${file}: ${item}`).join('\n')}\n`);
  process.stderr.write(`figma-check: ${file}, ${findings.length} findings\n`);
  return findings.length ? 1 : 0;
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && pathToFileURL(process.argv[1]).href === pathToFileURL(self).href)
  process.exitCode = main(process.argv.slice(2), join(dirname(self), '..'));
