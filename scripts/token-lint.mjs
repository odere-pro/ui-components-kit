import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readText } from './repo.mjs';
import { setNames, TOKEN_FILE, walkSet } from './figma-check.mjs';
import { changedLines, defaultBase } from './vocab-diff.mjs';

export const SCOPE = ['packages/'];
const CODE_FILE = /\.(css|scss|astro|svelte|vue|html|ts|tsx|js|jsx|mjs|mdx)$/;
const IGNORED = /(^|\/)(node_modules|dist|storybook-static)\//;
const USE = /var\(\s*(--ui-[A-Za-z0-9_-]*[A-Za-z0-9_])(?![\w$-])/g;

export const cssName = (path) => `--ui-${path.join('-')}`;

export function tokenNames(doc) {
  const names = new Set();
  for (const set of setNames(doc)) {
    const group = doc[set];
    if (group === null || typeof group !== 'object' || Array.isArray(group)) continue;
    walkSet(group, ({ path, bad }) => {
      if (!bad) names.add(cssName(path));
    });
  }
  return names;
}

export function lintText(file, text, lines, names) {
  const findings = [];
  text.split('\n').forEach((source, index) => {
    const line = index + 1;
    if (lines !== 'all' && !lines.has(line)) return;
    for (const match of source.matchAll(USE))
      if (!names.has(match[1])) findings.push({ file, line, name: match[1] });
  });
  return findings;
}

export function lintFiles(root, files, names) {
  const findings = [];
  for (const [file, lines] of files) {
    if (!CODE_FILE.test(file) || IGNORED.test(file)) continue;
    const text = readText(root, file);
    if (text !== null) findings.push(...lintText(file, text, lines, names));
  }
  return findings;
}

export function parseArgs(argv) {
  const args = { mode: 'changed', base: null, root: null };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--all') args.mode = 'all';
    else if (arg === '--base') args.base = argv[++index];
    else if (arg === '--root') args.root = argv[++index];
    else throw new Error(`unknown option ${arg}`);
  }
  if (args.base === undefined) throw new Error('--base needs a ref');
  if (args.root === undefined) throw new Error('--root needs a folder');
  return args;
}

export function scope(root, args) {
  const { files, note } = changedLines(root, {
    mode: args.mode,
    base: args.base || defaultBase(root),
  });
  const inScope = new Map(
    [...files].filter(([file]) => SCOPE.some((prefix) => file.startsWith(prefix))),
  );
  return { files: inScope, note };
}

export function main(argv, root = process.cwd()) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`token-lint: ${error.message}\n`);
    return 2;
  }
  const base = args.root || root;
  const path = join(base, TOKEN_FILE);
  if (!existsSync(path)) {
    process.stdout.write(`token-lint: ${TOKEN_FILE} is missing, nothing to check\n`);
    return 0;
  }
  let names;
  try {
    names = tokenNames(JSON.parse(readFileSync(path, 'utf8')));
  } catch (error) {
    process.stderr.write(`token-lint: cannot read ${TOKEN_FILE}: ${error.message}\n`);
    return 2;
  }
  const { files, note } = scope(base, args);
  if (note) process.stderr.write(`token-lint: ${note}\n`);
  const findings = lintFiles(base, files, names);
  if (findings.length)
    process.stdout.write(
      `${findings.map((item) => `${item.file}:${item.line}: ${item.name} is not a token of ${TOKEN_FILE}`).join('\n')}\n`,
    );
  process.stderr.write(`token-lint: ${files.size} files, ${findings.length} findings\n`);
  return findings.length ? 1 : 0;
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && pathToFileURL(process.argv[1]).href === pathToFileURL(self).href)
  process.exitCode = main(process.argv.slice(2), join(dirname(self), '..'));
