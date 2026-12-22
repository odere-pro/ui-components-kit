import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const TARGET = /^([A-Za-z0-9_.][A-Za-z0-9_. -]*?)\s*:(?![:=]?=)/;
const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');

function makeFiles(root) {
  const dir = join(root, 'mk');
  const parts = existsSync(dir)
    ? readdirSync(dir)
        .filter((name) => name.endsWith('.mk'))
        .sort()
    : [];
  return [join(root, 'Makefile'), ...parts.map((name) => join(dir, name))];
}

function variable(text, name) {
  const match = new RegExp(`^${name.replace(/[.]/g, '\\.')}\\s*:?=\\s*(.*)$`, 'm').exec(text);
  return match ? match[1].trim().split(/\s+/).filter(Boolean) : [];
}

export function readGroups(text) {
  const groups = new Map();
  for (const name of variable(text, 'GROUPS'))
    groups.set(name, {
      commands: new Set(variable(text, `CMDS_${name}`)),
      fallback: variable(text, `DEFAULT_${name}`)[0] ?? null,
    });
  return groups;
}

export function makeModel(root) {
  const targets = new Set();
  for (const file of makeFiles(root))
    for (const line of read(file).split('\n')) {
      const match = TARGET.exec(line);
      if (match) match[1].split(/\s+/).forEach((target) => targets.add(target));
    }
  return { targets, groups: readGroups(read(join(root, 'mk', 'help.mk'))) };
}

const goals = (command) =>
  command
    .trim()
    .split(/\s+/)
    .filter((word) => word && !word.startsWith('-') && !word.includes('='));

export function resolveMake(command, model) {
  const words = goals(command);
  const group = model.groups.get(words[0]);
  if (!group) return words.map((word) => ({ word, target: model.targets.has(word) ? word : null }));
  const [name, first, second] = words;
  const fits = words.length <= 3 && (second === undefined || second === 'help');
  let target = null;
  if (first === undefined) target = group.fallback ? `${name}.${group.fallback}` : null;
  else if (first === 'help' && second === undefined) target = `${name}.help`;
  else if (fits && group.commands.has(first)) target = `${name}.${first}`;
  return [{ word: words.join(' '), target }];
}

export function makeProblems(command, model) {
  return resolveMake(command, model)
    .filter((goal) => goal.target === null)
    .map((goal) => goal.word);
}
