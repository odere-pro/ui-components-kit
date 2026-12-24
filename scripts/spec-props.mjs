import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join, resolve } from 'node:path';
import { tableRows } from './design-rules.mjs';

export const CONTRACT_INDEX = 'packages/core/src/contracts/index.ts';
const NAME = /^[A-Za-z_$][\w$]*$/;
const QUESTION = /\bS?Q-\d+\b/;
const KIND = {
  string: /\bstring\b/i,
  number: /\bnumber\b/i,
  boolean: /\bboolean\b/i,
  list: /\blist\b|\barray\b|\[\]/i,
  shape: /\{/,
  map: /\brecord\b|\bobject\b|\bmap\b/i,
};

const isContract = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.name === 'string' &&
  typeof value.props === 'object' &&
  typeof value.fixtures === 'object';

export function contractsOf(module) {
  const found = new Map();
  for (const value of Object.values(module)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (isContract(item)) found.set(item.name, item);
    }
  }
  return found;
}

function loadContracts(root) {
  const path = resolve(root, CONTRACT_INDEX);
  if (!existsSync(path)) return { contracts: new Map() };
  try {
    return { contracts: contractsOf(createRequire(path)(path)) };
  } catch (error) {
    return { error: `${CONTRACT_INDEX}: does not load: ${error.message.split('\n')[0]}` };
  }
}

function sectionRows(text, heading, column) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line.trim() === `## ${heading}`);
  if (start < 0) return [];
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  return tableRows(end < 0 ? rest : rest.slice(0, end)).filter((row) => column in row);
}

const codeName = (cell) => cell.replace(/`/g, '').trim();

export function specProps(text) {
  return new Map(
    sectionRows(text, 'Props', 'Prop')
      .map((row) => [codeName(row.Prop), row])
      .filter(([name]) => NAME.test(name)),
  );
}

export function specFixtures(text) {
  return sectionRows(text, 'Fixtures', 'Fixture')
    .map((row) => codeName(row.Fixture))
    .filter((name) => name !== '');
}

function differences(file, what, spec, contract) {
  return [
    ...spec
      .filter((name) => !contract.includes(name))
      .map((name) => `${file}: the ${what} "${name}" is not in the contract`),
    ...contract
      .filter((name) => !spec.includes(name))
      .map((name) => `${file}: the contract ${what} "${name}" is missing from the spec`),
  ];
}

function fieldProblems(file, name, field, row) {
  const values = row.Values ?? '';
  const words = Object.values(row).slice(1).join(' ');
  const say = (text) => `${file}: the prop "${name}" ${text}`;
  const problems = [];
  const required = /\brequired\b/i.test(words);
  if (field.type !== 'enum' && !KIND[field.type]?.test(values))
    problems.push(say(`is ${field.type} in the contract, and the Values cell does not say so`));
  if (!field.optional && !required) problems.push(say('is required in the contract'));
  if (field.optional && required) problems.push(say('is optional in the contract'));
  if (field.type === 'enum') {
    for (const value of field.values) {
      if (![`\`${value}\``, `"${value}"`].some((form) => values.includes(form)))
        problems.push(say(`does not list the value "${value}"`));
    }
  }
  if (field.fallback !== undefined && !(row.Default ?? '').includes(`\`${field.fallback}\``))
    problems.push(say(`has the default "${field.fallback}" in the contract`));
  return problems;
}

export function compareContract(file, text, contract) {
  const all = specProps(text);
  const rows = new Map([...all].filter(([, row]) => !QUESTION.test(Object.values(row).join(' '))));
  const names = Object.keys(contract.props);
  return [
    ...differences(
      file,
      'prop',
      [...rows.keys()],
      names.filter((name) => !all.has(name) || rows.has(name)),
    ),
    ...names
      .filter((name) => rows.has(name))
      .flatMap((name) => fieldProblems(file, name, contract.props[name], rows.get(name))),
    ...differences(file, 'fixture', specFixtures(text), Object.keys(contract.fixtures)),
  ];
}

export function checkProps(root, files) {
  const { contracts, error } = loadContracts(root);
  if (error) return [error];
  return files.flatMap((file) => {
    const contract = contracts.get(basename(file, '.md'));
    if (!contract) return [];
    return compareContract(file, readFileSync(join(root, file), 'utf8'), contract);
  });
}
