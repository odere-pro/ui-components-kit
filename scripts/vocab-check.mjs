import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadGroups, loadVocab, keepList, readKeep, writeKeep } from './vocab-data.mjs';
import { changedLines, defaultBase } from './vocab-diff.mjs';

export const VOCAB_PATH = 'docs/standard/vocabulary.csv';
export const GROUPS_PATH = 'docs/standard/vocabulary-groups.csv';
const MARKDOWN = /\.(md|mdx)$/;
const CODE = /\.(ts|tsx|js|jsx|mjs|cjs|svelte|astro|vue|css|scss|json)$/;
export const SCOPE = ['.claude/agents/', '.claude/skills/', 'docs/', 'packages/', 'specs/'];
const BAD_EXAMPLE = /^\.claude\/skills\/[^/]+\/examples\/bad-[^/]*$/;
const CHANGELOG = /^packages\/[^/]+\/CHANGELOG\.md$/;

export const inScope = (file) =>
  SCOPE.some((prefix) => file.startsWith(prefix)) &&
  !BAD_EXAMPLE.test(file) &&
  !CHANGELOG.test(file);
const PROP_HEADER = /^(props?|prop names?|names?)$/i;
const TOKEN_PATH = /^[A-Za-z][A-Za-z0-9-]*(\.[A-Za-z0-9-]+)+$/;
const SEPARATOR = /^[\s|:-]+$/;
const CUSTOM_PROPERTY = /--[A-Za-z][\w-]*/g;
const STRING = /(['"`])((?:\\.|(?!\1)[^\\])*)\1(\s*:)?/g;
const IDENTIFIER = /[A-Za-z_$][\w$-]*/g;
const PLATFORM_MEMBER =
  /(?<![\w$.])(globalThis|window|document|navigator|location)(?:\??\.[A-Za-z_$][\w$]*)+/g;
const FORCED_COLOURS = /(?<![\w$])forcedColors: 'active'/g;
const NATIVE_OPTION = /(<option\b[^<>]*\s)selected(?=[\s=>])/g;
const REACT_STROKE =
  /(?<![\w$.])(?:stroke: '(?:var\( \)|none|currentColor)'|strokeWidth: \d+(?:\.\d+)?)(?=\s*[,}])/g;
const CLASS_NAME = /\.([A-Za-z_][\w-]*)/g;
const STYLESHEET = /\.(css|scss)$/;

const squash = (text) => text.replace(/[\s_-]/g, '');
const keyOf = (word) =>
  /[A-Z]/.test(word) ? `C:${squash(word)}` : `l:${squash(word).toLowerCase()}`;
const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const cellsOf = (line) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());

function indexOf(vocab) {
  if (vocab.index) return vocab.index;
  const maps = { name: new Map(), value: new Map(), path: new Map() };
  for (const entry of vocab.deny) {
    for (const check of entry.checks) if (maps[check]) maps[check].set(keyOf(entry.word), entry);
  }
  const prose = vocab.deny.filter(
    (entry) => entry.checks.has('prose') && (entry.word.match(/[A-Z]/g) || []).length >= 2,
  );
  const proseRe =
    prose.length === 0
      ? null
      : new RegExp(
          `(?<![A-Za-z0-9])(?:${prose.map((entry) => escape(entry.word)).join('|')})(?![A-Za-z0-9])`,
          'g',
        );
  vocab.index = { maps, prose: new Map(prose.map((entry) => [entry.word, entry])), proseRe };
  return vocab.index;
}

function lookup(map, candidate) {
  return map.get(`C:${squash(candidate)}`) || map.get(`l:${squash(candidate).toLowerCase()}`);
}

function pathHits(candidate, map) {
  const parts = candidate.replace(/^--/, '').split(/[.-]/).filter(Boolean);
  const hits = [];
  for (let start = 0; start < parts.length; start += 1) {
    for (let end = start; end < parts.length; end += 1) {
      const entry = lookup(map, parts.slice(start, end + 1).join(''));
      if (entry) hits.push(entry);
    }
  }
  return hits;
}

function collector() {
  const seen = new Set();
  const findings = [];
  const add = (line, check, entry) => {
    const id = `${line}|${check}|${entry.word}`;
    if (seen.has(id)) return;
    seen.add(id);
    findings.push({ line, check, word: entry.word, term: entry.term });
  };
  return { add, findings };
}

function nameOrValue(add, number, candidate, maps) {
  const name = lookup(maps.name, candidate);
  if (name) return add(number, 'name', name);
  const value = lookup(maps.value, candidate);
  if (value) add(number, 'value', value);
}

function bodyLines(text) {
  const lines = text.split('\n');
  const out = [];
  let fenced = false;
  let front = lines[0] === '---';
  lines.forEach((line, index) => {
    if (front) {
      front = index === 0 || line !== '---';
      return;
    }
    if (line.trim().startsWith('```')) {
      fenced = !fenced;
      return;
    }
    if (!fenced) out.push({ line, number: index + 1 });
  });
  return out;
}

export function checkMarkdown(text, vocab) {
  const { maps, prose, proseRe } = indexOf(vocab);
  const { add, findings } = collector();
  let propColumn = -1;
  let inTable = false;
  for (const { line, number } of bodyLines(text)) {
    if (line.trim().startsWith('|')) {
      const cells = cellsOf(line);
      if (!inTable) propColumn = cells.findIndex((cell) => PROP_HEADER.test(cell));
      else if (propColumn >= 0 && !SEPARATOR.test(line)) {
        const entry = lookup(maps.name, (cells[propColumn] || '').replace(/`/g, '').trim());
        if (entry) add(number, 'name', entry);
      }
      inTable = true;
    } else {
      inTable = false;
    }
    for (const match of line.matchAll(/`([^`]+)`/g)) {
      const span = match[1].trim();
      if (TOKEN_PATH.test(span))
        pathHits(span, maps.path).forEach((entry) => add(number, 'path', entry));
      else nameOrValue(add, number, span, maps);
    }
    if (!proseRe) continue;
    for (const match of line.replace(/`[^`]*`/g, ' ').matchAll(proseRe))
      add(number, 'prose', prose.get(match[0]));
  }
  return findings;
}

export function checkCode(text, vocab, file = '') {
  const { maps } = indexOf(vocab);
  const { add, findings } = collector();
  let css = STYLESHEET.test(file);
  text.split('\n').forEach((raw, index) => {
    const number = index + 1;
    const opens = !STYLESHEET.test(file) && /<style[\s>]/.test(raw);
    if (opens) css = true;
    const inCss = css;
    if (/<\/style>/.test(raw) && !STYLESHEET.test(file)) css = false;
    if (opens) return;
    let line = raw.replace(CUSTOM_PROPERTY, (property) => {
      pathHits(property, maps.path).forEach((entry) => add(number, 'path', entry));
      return ' ';
    });
    if (!inCss)
      line = line
        .replace(PLATFORM_MEMBER, '$1')
        .replace(FORCED_COLOURS, '')
        .replace(NATIVE_OPTION, '$1');
    if (file.endsWith('.tsx')) line = line.replace(REACT_STROKE, '');
    line = line.replace(STRING, (whole, quote, content, colon) => {
      if (colon) {
        const entry = lookup(maps.name, content);
        if (entry) add(number, 'name', entry);
      } else if (TOKEN_PATH.test(content)) {
        pathHits(content, maps.path).forEach((entry) => add(number, 'path', entry));
      } else {
        const entry = lookup(maps.value, content);
        if (entry) add(number, 'value', entry);
      }
      return ' ';
    });
    for (const match of line.matchAll(inCss ? CLASS_NAME : IDENTIFIER)) {
      const entry = lookup(maps.name, (match[1] || match[0]).replace(/-+$/, ''));
      if (entry) add(number, 'name', entry);
    }
  });
  return findings;
}

export function checkFile(file, text, vocab) {
  if (MARKDOWN.test(file)) return checkMarkdown(text, vocab);
  if (CODE.test(file)) return checkCode(text, vocab, file);
  return [];
}

function option(argv, name) {
  const at = argv.indexOf(name);
  return at >= 0 ? argv[at + 1] : undefined;
}

function readText(path) {
  try {
    const text = readFileSync(path, 'utf8');
    return text.includes('\0') ? null : text;
  } catch {
    return null;
  }
}

function keepCheck(root, vocab) {
  const toml = readText(join(root, 'devkit.toml')) || '';
  const keep = readKeep(toml);
  const want = keepList(vocab);
  if (keep && keep.join('\n') === want.join('\n')) return [];
  return ['devkit.toml [lints] ste_keep is out of date: run make docs vocab-keep'];
}

export function readVocab(root) {
  const missing = [GROUPS_PATH, VOCAB_PATH].filter((path) => !existsSync(join(root, path)));
  if (missing.length > 0)
    return { vocab: null, errors: [`vocab-check: ${missing.join(' and ')} missing`] };
  const groups = loadGroups(readFileSync(join(root, GROUPS_PATH), 'utf8'));
  const vocab = loadVocab(readFileSync(join(root, VOCAB_PATH), 'utf8'), groups);
  const errors = [
    ...groups.errors.map((error) => `${GROUPS_PATH}: ${error}`),
    ...vocab.errors.map((error) => `${VOCAB_PATH}: ${error}`),
  ];
  return { vocab: errors.length === 0 ? vocab : null, errors };
}

export function main(argv) {
  const root = option(argv, '--root') || join(dirname(fileURLToPath(import.meta.url)), '..');
  const { vocab, errors: dataErrors } = readVocab(root);
  if (vocab === null) {
    dataErrors.forEach((error) => console.error(error));
    return 2;
  }
  if (argv.includes('--write-keep')) {
    const tomlPath = join(root, 'devkit.toml');
    writeFileSync(tomlPath, writeKeep(readText(tomlPath) || '', keepList(vocab)));
    console.log(`vocab-keep: ${keepList(vocab).length} terms in devkit.toml [lints] ste_keep`);
    return 0;
  }
  const mode = argv.includes('--all') ? 'all' : argv.includes('--staged') ? 'staged' : 'base';
  const base = option(argv, '--base') || process.env.VOCAB_BASE || defaultBase(root);
  const { files, note } = changedLines(root, { mode, base, triggers: [VOCAB_PATH, GROUPS_PATH] });
  if (note) console.log(`vocab-check: ${note}`);
  const errors = keepCheck(root, vocab);
  let read = 0;
  for (const file of [...files.keys()].sort()) {
    if (!inScope(file)) continue;
    if (!MARKDOWN.test(file) && !CODE.test(file)) continue;
    const text = readText(join(root, file));
    if (text === null) continue;
    read += 1;
    const lines = files.get(file);
    for (const finding of checkFile(file, text, vocab)) {
      if (lines !== 'all' && !lines.has(finding.line)) continue;
      errors.push(
        `${file}:${finding.line}: DS-4 do-not-use '${finding.word}': use '${finding.term}' (${finding.check})`,
      );
    }
  }
  errors.forEach((error) => console.error(error));
  const scope =
    mode === 'base' && !note
      ? `changed lines since ${base}`
      : mode === 'staged'
        ? 'staged lines'
        : 'all lines';
  console.log(
    `vocab-check: ${vocab.rows.length} terms, ${vocab.deny.length} deny words, ${read} files, ${scope}, ${errors.length === 0 ? 'ok' : `${errors.length} findings`}`,
  );
  return errors.length === 0 ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  process.exit(main(process.argv.slice(2)));
