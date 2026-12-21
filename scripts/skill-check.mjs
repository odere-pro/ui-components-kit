import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { repoFiles } from './eval-scaffold.mjs';

export const SKILLS = '.claude/skills';
export const AGENTS = '.claude/agents';
export const EVALS = '.claude/evals';
export const FOLDERS = ['references', 'templates', 'examples'];
const GRADER_TYPES = new Set([
  'regex',
  'tool_used',
  'tool_order',
  'file_exists',
  'llm',
  'baseline',
]);
const MATCH = /^(not_contains|count:\d+)$/;
const MAKE = /`make ([a-z][a-z0-9-]*)/g;
const MAX_DESCRIPTION = 1024;

const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');
const list = (path) => (existsSync(path) ? readdirSync(path).sort() : []);
const isDir = (path) => existsSync(path) && statSync(path).isDirectory();

function unquote(value) {
  const text = value.trim();
  if (text.length >= 2 && text.startsWith("'") && text.endsWith("'"))
    return text.slice(1, -1).replaceAll("''", "'");
  if (text.length >= 2 && text.startsWith('"') && text.endsWith('"')) return text.slice(1, -1);
  return text;
}

const frontBlock = (text) => /^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? '';

function frontMatter(text) {
  const fields = {};
  for (const line of frontBlock(text).split('\n')) {
    const pair = /^([a-z_-]+):\s*(.*)$/.exec(line);
    if (pair) fields[pair[1]] = pair[2];
  }
  return fields;
}

function tagsOf(text) {
  const match = /^tags:\s*\[([^\]]*)\]/m.exec(text);
  return match
    ? match[1]
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];
}

function graderOf(text) {
  const grader = {};
  for (const line of text.split('\n')) {
    const pair = /^\s*(?:- )?(type|tool|input_match|pattern|match|min|max|flags):\s*(.*)$/.exec(
      line,
    );
    if (pair && !(pair[1] in grader)) grader[pair[1]] = unquote(pair[2]);
  }
  return grader;
}

function yamlGraders(text) {
  const start = text.search(/^graders:\s*$/m);
  if (start < 0) return [];
  return text
    .slice(start)
    .split(/^\s*- name:/m)
    .slice(1)
    .map(graderOf);
}

export function readCases(root) {
  const base = join(root, EVALS);
  return list(base)
    .filter((name) => name !== 'results' && isDir(join(base, name)))
    .map((name) => {
      const dir = join(base, name);
      const yaml = read(join(dir, 'case.yaml'));
      const prompt = read(join(dir, 'prompt.md'));
      const text = yaml || prompt;
      const graders = yaml
        ? yamlGraders(yaml)
        : list(join(dir, 'graders'))
            .filter((file) => file.endsWith('.md'))
            .map((file) => graderOf(frontBlock(read(join(dir, 'graders', file)))));
      const scaffold = /^\s*scaffold_script:\s*(.+)$/m.exec(text);
      const tools = /^\s*allowed_tools:\s*\[([^\]]*)\]/m.exec(text);
      return {
        name,
        dir,
        form: yaml ? 'yaml' : prompt ? 'prompt' : 'none',
        tags: tagsOf(text),
        tools: tools ? tools[1].split(',').map((tool) => tool.trim()) : [],
        graders,
        scaffold: scaffold ? unquote(scaffold[1]) : null,
      };
    });
}

function compiles(pattern, flags) {
  try {
    new RegExp(pattern, flags || '');
    return true;
  } catch {
    return false;
  }
}

const forbids = (grader) => grader.max === '0';

function caseProblems(root, item) {
  const where = `${item.name}: SK-6`;
  if (item.form === 'none') return [`${where} no case.yaml and no prompt.md`];
  const problems = [];
  if (item.tags.length === 0) problems.push(`${where} no tags`);
  if (item.graders.length === 0) problems.push(`${where} no grader`);
  for (const grader of item.graders) {
    if (!GRADER_TYPES.has(grader.type))
      problems.push(`${where} grader type ${grader.type} is not known`);
    for (const key of ['pattern', 'input_match'])
      if (key in grader && !compiles(grader[key], grader.flags))
        problems.push(`${where} ${key === 'pattern' ? 'pattern' : 'input_match'} does not compile`);
    if (grader.type === 'tool_used' && forbids(grader) && !item.tools.includes(grader.tool))
      problems.push(`${where} grader forbids ${grader.tool}, which the case does not allow`);
    if ('match' in grader && !MATCH.test(grader.match))
      problems.push(`${where} match must be not_contains or count:N`);
  }
  for (const file of repoFiles(item.dir))
    if (!existsSync(join(root, file)))
      problems.push(`${where} repo-files names ${file}, which does not exist`);
  if (item.scaffold) {
    const path = join(item.dir, item.scaffold);
    if (!existsSync(path) || (statSync(path).mode & 0o111) === 0)
      problems.push(`${where} scaffold ${item.scaffold} is missing or cannot run`);
  }
  return problems;
}

const names = (grader, tool, name) =>
  grader.tool === tool &&
  typeof grader.input_match === 'string' &&
  grader.input_match.includes(`${name}"`);
const casesFor = (cases, tool, name, test) =>
  cases.filter(
    (item) =>
      test(item) && item.graders.some((grader) => names(grader, tool, name) && !forbids(grader)),
  );

function makeTargets(root) {
  const files = [
    join(root, 'Makefile'),
    ...list(join(root, 'mk'))
      .filter((file) => file.endsWith('.mk'))
      .map((file) => join(root, 'mk', file)),
  ];
  const targets = new Set();
  for (const file of files)
    for (const line of read(file).split('\n')) {
      const match = /^([a-zA-Z0-9_ -]+?)\s*:(?!=)/.exec(line);
      if (match) match[1].split(/\s+/).forEach((target) => targets.add(target));
    }
  return targets;
}

function makeProblems(where, text, targets) {
  return [...text.matchAll(MAKE)]
    .map((match) => match[1])
    .filter((target) => !targets.has(target))
    .map((target) => `${where}: SK-7 make ${target} is not a target`);
}

function skillProblems(root, name, cases, targets) {
  const dir = join(root, SKILLS, name);
  const text = read(join(dir, 'SKILL.md'));
  const fields = frontMatter(text);
  const where = name;
  const problems = [];
  if (fields.name !== name)
    problems.push(`${where}: SK-1 name ${fields.name} is not the folder name`);
  const description = fields.description || '';
  if (
    !/^".+"$/.test(description) ||
    !description.includes('Use when') ||
    description.length > MAX_DESCRIPTION + 2
  )
    problems.push(`${where}: SK-1 description needs double quotes and the words "Use when"`);
  for (const folder of FOLDERS) {
    const files = list(join(dir, folder)).filter((file) => file.endsWith('.md'));
    if (files.length === 0) problems.push(`${where}: SK-2 ${folder}/ has no Markdown file`);
    for (const file of files)
      if (!text.includes(`](${folder}/${file})`))
        problems.push(`${where}: SK-3 SKILL.md does not link ${folder}/${file}`);
  }
  const examples = list(join(dir, 'examples'));
  for (const kind of ['good', 'bad'])
    if (!examples.some((file) => file.startsWith(`${kind}-`) && file.endsWith('.md')))
      problems.push(`${where}: SK-2 examples/ has no ${kind}-*.md file`);
  if (casesFor(cases, 'Skill', name, (item) => item.tags.includes('trigger')).length === 0)
    problems.push(`${where}: SK-4 no trigger case`);
  if (
    !cases.some((item) =>
      item.graders.some((grader) => names(grader, 'Skill', name) && forbids(grader)),
    )
  )
    problems.push(`${where}: SK-4 no no-trigger case`);
  if (casesFor(cases, 'Skill', name, (item) => item.tags.includes('behaviour')).length === 0)
    problems.push(`${where}: SK-4 no behaviour case`);
  return [...problems, ...makeProblems(where, text, targets)];
}

function agentProblems(root, file, cases, targets) {
  const text = read(join(root, AGENTS, file));
  const fields = frontMatter(text);
  const name = basename(file, '.md');
  const problems = [];
  if (fields.name !== name) problems.push(`${name}: SK-5 name ${fields.name} is not the file name`);
  const description = fields.description || '';
  if (!/^".+"$/.test(description)) problems.push(`${name}: SK-5 description needs double quotes`);
  if (!description.includes('Use '))
    problems.push(`${name}: SK-5 description needs the word "Use"`);
  if (!fields.tools) problems.push(`${name}: SK-5 no tools`);
  if (casesFor(cases, 'Agent', name, (item) => item.tags.includes('trigger')).length === 0)
    problems.push(`${name}: SK-5 no trigger case`);
  if (casesFor(cases, 'Agent', name, (item) => item.tags.includes('behaviour')).length === 0)
    problems.push(`${name}: SK-5 no behaviour case`);
  return [...problems, ...makeProblems(name, text, targets)];
}

export function check(root) {
  const cases = readCases(root);
  const targets = makeTargets(root);
  const skills = list(join(root, SKILLS)).filter((name) =>
    existsSync(join(root, SKILLS, name, 'SKILL.md')),
  );
  const agents = list(join(root, AGENTS)).filter((file) => file.endsWith('.md'));
  const problems = [
    ...skills.flatMap((name) => skillProblems(root, name, cases, targets)),
    ...agents.flatMap((file) => agentProblems(root, file, cases, targets)),
    ...cases.flatMap((item) => caseProblems(root, item)),
  ];
  return { skills: skills.length, agents: agents.length, cases: cases.length, problems };
}

export function main(argv) {
  const at = argv.indexOf('--root');
  const root = at >= 0 ? argv[at + 1] : join(dirname(fileURLToPath(import.meta.url)), '..');
  const result = check(root);
  result.problems.forEach((problem) => console.log(problem));
  const state = result.problems.length === 0 ? 'ok' : `${result.problems.length} problems`;
  console.log(
    `skill-check: ${result.skills} skills, ${result.agents} agents, ${result.cases} cases, ${state}`,
  );
  return result.problems.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
