import { existsSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readText } from './repo.mjs';
import { allowedValues } from './design-rules.mjs';
import { scanStyle, styleText } from './design-drift.mjs';
import { changedLines, defaultBase } from './vocab-diff.mjs';

export const SCOPE = ['packages/'];
const STYLE_FILE = /\.(css|scss|astro|svelte|vue|html)$/;
const THEME_FILE = /(^|\/)(\.storybook|themes?)\/|^packages\/tokens\//;
const IGNORED = /(^|\/)(node_modules|dist|storybook-static)\//;
const CLIP_BOX = /(^|\/)packages\/css\/styles\/components\/visually-hidden\.css$/;
const ONE_PIXEL = /^[\w-]+: -?1px /;

export const isTheme = (file) => THEME_FILE.test(file);

export function checkFiles(root, files, rules = allowedValues(root)) {
  const findings = [];
  for (const [file, lines] of files) {
    if (!STYLE_FILE.test(file) || IGNORED.test(file)) continue;
    const text = isAbsolute(file) ? readFileSync(file, 'utf8') : readText(root, file);
    if (text === null) continue;
    for (const item of scanStyle(styleText(file, text), rules, { theme: isTheme(file) })) {
      if (CLIP_BOX.test(file) && ONE_PIXEL.test(item.message)) continue;
      if (lines === 'all' || lines.has(item.line)) findings.push({ file, ...item });
    }
  }
  return findings;
}

export function parseArgs(argv) {
  const args = { mode: 'changed', base: null, json: false, paths: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--all') args.mode = 'all';
    else if (arg === '--json') args.json = true;
    else if (arg === '--base') args.base = argv[++index];
    else if (arg.startsWith('--')) throw new Error(`unknown option ${arg}`);
    else args.paths.push(arg);
  }
  if (args.mode === 'all' && args.paths.length) throw new Error('give paths or --all, not both');
  for (const file of args.paths)
    if (!STYLE_FILE.test(file)) throw new Error(`${file} is not a style file`);
  return args;
}

export function scope(root, args) {
  if (args.paths.length)
    return { files: new Map(args.paths.map((file) => [file, 'all'])), note: null };
  const { files, note } = changedLines(root, {
    mode: args.mode,
    base: args.base || defaultBase(root),
  });
  const inScope = new Map(
    [...files].filter(([file]) => SCOPE.some((prefix) => file.startsWith(prefix))),
  );
  return { files: inScope, note };
}

export function format(findings) {
  return findings
    .map((item) => `${item.file}:${item.line}: ${item.id} ${item.message} -> ${item.fix}`)
    .join('\n');
}

export function main(argv, root = process.cwd()) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`design-check: ${error.message}\n`);
    return 2;
  }
  let rules;
  try {
    rules = allowedValues(root);
  } catch (error) {
    process.stderr.write(`design-check: ${error.message}\n`);
    return 2;
  }
  const missing = args.paths.filter(
    (file) => !existsSync(isAbsolute(file) ? file : join(root, file)),
  );
  if (missing.length) {
    process.stderr.write(`design-check: cannot read ${missing.join(', ')}\n`);
    return 2;
  }
  const { files, note } = scope(root, args);
  if (note) process.stderr.write(`design-check: ${note}\n`);
  const findings = checkFiles(root, files, rules);
  if (args.json) process.stdout.write(`${JSON.stringify(findings, null, 2)}\n`);
  else if (findings.length) process.stdout.write(`${format(findings)}\n`);
  process.stderr.write(`design-check: ${files.size} files, ${findings.length} findings\n`);
  return findings.length ? 1 : 0;
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && pathToFileURL(process.argv[1]).href === pathToFileURL(self).href)
  process.exitCode = main(process.argv.slice(2), join(dirname(self), '..'));
