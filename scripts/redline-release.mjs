import { fileURLToPath } from 'node:url';
import { readText, trackedFiles } from './repo.mjs';
import { logicalLines, shellSegments, splitOptions } from './shell-words.mjs';

const PROGRAM =
  /(?:^|[^\w/.-]|^-|[^/]\/)(npm|pnpm|yarn|bun|lerna|changeset|git|gh)(?:@\S*)?(?:\.(?:cmd|exe))?$/i;
const CHANGESETS = /@changesets\/cli(?:@\S*)?$/;
const CANDIDATE = /\b(?:p?npm|yarn|bun|lerna|changesets?|git|gh)\b/i;
const PUBLISH = /^(?:publ?|publis?|publish(?![\w-]).*)$/;
const GROUP_WORDS = new Set(['recursive', 'multi', 'm', 'workspaces', 'foreach']);
const GIT_VALUED = new Set([
  ...['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--config-env', '--attr-source'],
  ...['-o', '--push-option', '--repo', '--receive-pack', '--exec'],
]);
const GH_VALUED = new Set([
  ...['-R', '--repo', '-r', '--ref', '-f', '--raw-field', '-F', '--field', '-X', '--method'],
  ...['-H', '--header', '--input', '-q', '--jq', '-t', '--template', '-p', '--preview'],
  ...['--hostname', '--cache'],
]);
const TAG_OPTION = /^--(?:ta|fol|mi)/;
const FOLLOW_TAGS = /^push\.followtags(?:$|=(?!false|no|off|0))/i;
const TAG_NAMES = [
  /^(?:refs\/)?tags\//,
  /^refs\/\*/,
  /^v\d+$/i,
  /^v[$*]/,
  /^(?:.*@)?v?\d+\.\d+(?:\.\d+)?(?:[-+.][\w.+-]*)?$/i,
  /^@[\w-]+\/[\w.-]+@/,
  /^\$\{?(?:\w*_)?tag/i,
];
const WRITE_FIELDS = new Set(['-f', '--raw-field', '-F', '--field', '--input']);
const WORKFLOWS = '.github/workflows/';

function publishes(args) {
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    const next = args[index + 1] ?? '-';
    if (PUBLISH.test(arg)) return true;
    if (GROUP_WORDS.has(arg)) continue;
    const isOption = arg.startsWith('-');
    if (!isOption && arg !== 'workspace') return false;
    if (!arg.includes('=') && !next.startsWith('-') && !PUBLISH.test(next)) index += 1;
  }
  return false;
}

const namesTag = (ref) =>
  ref
    .replace(/^\+/, '')
    .split(':')
    .some((side) => TAG_NAMES.some((pattern) => pattern.test(side)));

function pushesTag(args) {
  const { words, options } = splitOptions(args, GIT_VALUED);
  if (words[0] !== 'push') return false;
  if (options.some(([name, value]) => name === '-c' && FOLLOW_TAGS.test(value))) return true;
  if (options.some(([name]) => TAG_OPTION.test(name))) return true;
  const refs = words.slice(2);
  return refs.some(namesTag) || (refs.includes('tag') && refs.at(-1) !== 'tag');
}

const isRelease = (name) => /^(?:.*\/)?release(?:\.ya?ml)?$|^\d+$/i.test(name);

function apiReleases(endpoint, options) {
  const method = options.find(([name]) => name === '-X' || name === '--method')?.[1];
  const writes = method
    ? !/^(?:get|head)$/i.test(method)
    : options.some(([name]) => WRITE_FIELDS.has(name));
  if (!writes) return false;
  const path = endpoint.replace(/\?.*$/, '');
  const text = [path, ...options.map(([, value]) => value)].join('\n');
  if (/(?:^|\/)(?:git\/tags|releases(?:\/\d+)?)$/.test(path)) return true;
  if (/(?:^|\/)git\/refs(?:\/|$)/.test(path))
    return /refs\/tags\//.test(text) || !/refs\/heads\//.test(text);
  if (path === 'graphql')
    return /createRelease/.test(text) || (/Ref/.test(text) && /refs\/tags\//.test(text));
  const workflow = path.match(/actions\/workflows\/([^/]+)\/dispatches$/);
  return workflow !== null && isRelease(workflow[1]);
}

function ghReleases(args) {
  const { words, options } = splitOptions(args, GH_VALUED);
  const [group, action = '', target = ''] = words;
  if (group === 'release') return action === 'create' || action === 'new';
  if (group === 'workflow') return action === 'run' && isRelease(target);
  return group === 'api' && apiReleases(action, options);
}

function segmentReleases(words) {
  return words.some((word, index) => {
    if (/\s/.test(word)) return false;
    const name = CHANGESETS.test(word) ? 'changeset' : word.match(PROGRAM)?.[1].toLowerCase();
    if (!name) return false;
    const args = words.slice(index + 1).filter((arg) => !arg.startsWith('>'));
    if (name === 'git') return pushesTag(args);
    return name === 'gh' ? ghReleases(args) : publishes(args);
  });
}

export function findCommands(text) {
  return logicalLines(text)
    .filter((item) => CANDIDATE.test(item.text) && shellSegments(item.text).some(segmentReleases))
    .map((item) => item.line);
}

function triggerNames(text) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => /^["']?on["']?\s*:/.test(line));
  if (start === -1) return null;
  const inline = lines[start]
    .replace(/^["']?on["']?\s*:/, '')
    .replace(/#.*$/, '')
    .trim();
  if (inline !== '')
    return inline
      .replace(/[[\]{}]/g, '')
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
  const names = [];
  let indent = -1;
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    const width = line.length - line.trimStart().length;
    if (width === 0) break;
    if (indent === -1) indent = width;
    if (width !== indent) continue;
    const match = line.trim().match(/^(?:-\s*)?([A-Za-z_]+)/);
    if (match) names.push(match[1]);
  }
  return names;
}

export function isManualOnly(text) {
  const names = triggerNames(text);
  return names !== null && names.length > 0 && names.every((name) => name === 'workflow_dispatch');
}

export function scanRepo(root) {
  const report = [];
  for (const file of trackedFiles(root)) {
    if (file.endsWith('.md')) continue;
    const text = readText(root, file);
    if (text === null) continue;
    const lines = findCommands(text);
    if (lines.length === 0) continue;
    const isWorkflow = file.startsWith(WORKFLOWS) && /\.ya?ml$/.test(file);
    if (isWorkflow && isManualOnly(text)) continue;
    for (const line of lines) report.push(`${file}:${line}`);
  }
  return report;
}

function main() {
  const report = scanRepo(process.cwd());
  for (const line of report)
    console.error(`${line}: publish, tag push or release start outside a manual workflow`);
  return report.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
