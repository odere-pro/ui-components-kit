import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readText } from './repo.mjs';

const cells = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());
const isRow = (line) => line.trim().startsWith('|');
const isDivider = (line) => /^\|?[\s:|-]+\|?$/.test(line.trim());

export function checkRules(text) {
  const problems = [];
  const lines = text.split('\n');
  let checkColumn = -1;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!isRow(line)) {
      checkColumn = -1;
      continue;
    }
    if (checkColumn === -1 && lines[i + 1] !== undefined && isDivider(lines[i + 1])) {
      checkColumn = cells(line).findIndex((name) => name.toLowerCase() === 'check');
      continue;
    }
    if (checkColumn < 0 || isDivider(line)) continue;
    const row = cells(line);
    if (!/`[^`]+`/.test(row[checkColumn] ?? '')) {
      problems.push(`docs/standards.md:${i + 1}: rule row "${row[0]}" names no command or check`);
    }
  }
  return problems;
}

function liveCheckProblem(command, env) {
  const make = /^make (\S+)$/.exec(command);
  if (make)
    return env.targets.has(make[1])
      ? null
      : `make target "${make[1]}" is not in Makefile or mk/*.mk`;
  const node = /^node --test (\S+)$/.exec(command);
  if (node) return env.fileExists(node[1]) ? null : `test file "${node[1]}" does not exist`;
  return `check "${command}" is not a make target or a node --test file`;
}

export function checkLiveRows(text, env) {
  const problems = [];
  const lines = text.split('\n');
  let columns = null;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!isRow(line)) {
      columns = null;
      continue;
    }
    if (columns === null && lines[i + 1] !== undefined && isDivider(lines[i + 1])) {
      const names = cells(line).map((name) => name.toLowerCase());
      columns = { check: names.indexOf('check'), state: names.indexOf('state') };
      continue;
    }
    if (columns === null || columns.check < 0 || columns.state < 0 || isDivider(line)) continue;
    const row = cells(line);
    if (row[columns.state] !== 'live') continue;
    const command = /`([^`]+)`/.exec(row[columns.check] ?? '');
    const problem = command ? liveCheckProblem(command[1], env) : 'live row names no command';
    if (problem) problems.push(`docs/standards.md:${i + 1}: live row "${row[0]}": ${problem}`);
  }
  return problems;
}

function makeTargets(root) {
  const files = ['Makefile'];
  try {
    for (const name of readdirSync(join(root, 'mk')))
      if (name.endsWith('.mk')) files.push(`mk/${name}`);
  } catch {
    return new Set();
  }
  const targets = new Set();
  for (const file of files) {
    for (const match of (readText(root, file) ?? '').matchAll(/^([A-Za-z0-9_.-]+)\s*:(?!=)/gm))
      targets.add(match[1]);
  }
  return targets;
}

function indexRows(readme) {
  const rows = [];
  const lines = readme.split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    if (!isRow(lines[i]) || isDivider(lines[i])) continue;
    const row = cells(lines[i]);
    const link = /\[[^\]]*\]\(([^)#\s]+)[^)]*\)/.exec(row[0]);
    const code = /`([^`]+)`/.exec(row[0]);
    if (!link && !code) continue;
    const target = (link ? link[1] : code[1]).replace(/^\.\//, '').replace(/\/$/, '');
    rows.push({ line: i + 1, target, isLink: Boolean(link), state: row[row.length - 1] });
  }
  return rows;
}

export function checkIndex(readme, entries) {
  const problems = [];
  const rows = indexRows(readme);
  const files = entries.filter((entry) => !entry.endsWith('/'));
  for (const row of rows) {
    if (!files.includes(row.target)) continue;
    if (!row.isLink)
      problems.push(`docs/README.md:${row.line}: row of "${row.target}" is not a link`);
    else if (/planned/i.test(row.state))
      problems.push(`docs/README.md:${row.line}: "${row.target}" exists but says planned`);
  }
  for (const entry of entries) {
    const name = entry.replace(/\/$/, '');
    if (name === 'README.md') continue;
    const isMarkdown = name.endsWith('.md') && !entry.endsWith('/');
    const folderIndex = name.includes('/')
      ? `${name.slice(0, name.lastIndexOf('/'))}/README.md`
      : null;
    const linked = (target) => rows.some((row) => row.isLink && row.target === target);
    if (isMarkdown && !linked(name) && !(folderIndex && linked(folderIndex))) {
      problems.push(`docs/README.md: "${name}" has no link row`);
    } else if (
      !isMarkdown &&
      !name.includes('/') &&
      !rows.some((row) => row.target === name || row.target.startsWith(`${name}/`))
    ) {
      problems.push(`docs/README.md: "${name}" is not in the index`);
    }
  }
  return problems;
}

function walkDocs(root, dir = '') {
  const entries = [];
  for (const item of readdirSync(join(root, 'docs', dir), { withFileTypes: true })) {
    const path = `${dir}${item.name}`;
    if (item.isDirectory()) entries.push(`${path}/`, ...walkDocs(root, `${path}/`));
    else entries.push(path);
  }
  return entries;
}

export function checkRepo(root) {
  const problems = [];
  const readme = readText(root, 'docs/README.md');
  if (readme === null) return ['docs/README.md: missing'];
  problems.push(...checkIndex(readme, walkDocs(root)));
  const standards = readText(root, 'docs/standards.md');
  if (standards !== null) {
    problems.push(...checkRules(standards));
    const env = { targets: makeTargets(root), fileExists: (file) => existsSync(join(root, file)) };
    problems.push(...checkLiveRows(standards, env));
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const problems = checkRepo(process.cwd());
  for (const problem of problems) console.error(problem);
  if (problems.length > 0) process.exit(1);
  console.log('standards-check: ok');
}
