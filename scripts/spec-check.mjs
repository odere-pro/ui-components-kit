import { existsSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSections, tableRows } from './design-rules.mjs';
import { isPrivate, readText } from './repo.mjs';
import { parseCsv } from './vocab-data.mjs';
import { checkProps } from './spec-props.mjs';
import { ENDINGS } from './component-folders.mjs';
import { changedFiles, defaultBase } from './vocab-diff.mjs';
import { TOKEN_SOURCE, checkSpecTokens, checkTokens, exportedPaths } from './spec-tokens.mjs';

const SPEC_GROUPS = new Set(['component', 'layout']);
const NOT_SPECS = new Set(['README.md', '_template.md']);
const RULE_COLUMNS = ['Rule', 'Look and rule'];
const RULE_ID = /\b[A-Z]-\d+\b/g;
const QUESTION = /\bS?Q-\d+\b/;
const DS_IDS = [1, 2, 3, 4, 5, 6, 7].map((n) => `DS-${n}`);
const PLACEHOLDER = /^(tbd|todo|none|n\/a)\.?$/i;
const LINK = /\[([^\]]+)\]\(([^)]+)\)/;

const headings = (text) =>
  text
    .split('\n')
    .map((line) => /^## (.+?)\s*$/.exec(line))
    .filter(Boolean)
    .map((match) => match[1]);

export const templateSections = headings;

export function specNames(csvText) {
  const [header, ...rows] = parseCsv(csvText);
  const term = header.indexOf('term');
  const group = header.indexOf('group');
  return rows.filter((row) => SPEC_GROUPS.has(row[group])).map((row) => row[term]);
}

export function checkSections(file, text, sections) {
  const found = headings(text);
  const problems = sections
    .filter((section) => !found.includes(section))
    .map((section) => `${file}: section "${section}" is missing`);
  if (problems.length > 0) return problems;
  const order = sections.map((section) => found.indexOf(section));
  const sorted = order.every((index, i) => i === 0 || index > order[i - 1]);
  return sorted ? [] : [`${file}: the sections are not in the order of the template`];
}

export function checkRuleIds(file, text, known) {
  const rows = tableRows(text.split('\n')).filter((row) =>
    RULE_COLUMNS.some((name) => name in row),
  );
  return rows.flatMap((row) => {
    const cell = row.Rule ?? row['Look and rule'];
    const label = Object.values(row)[0];
    const ids = (cell.match(RULE_ID) ?? []).filter((id) => !id.startsWith('Q-'));
    if (ids.length === 0 && Object.values(row).some((value) => QUESTION.test(value))) return [];
    if (ids.length === 0) return [`${file}: the row "${label}" cites no rule ID`];
    return ids
      .filter((id) => !known.has(id))
      .map((id) => `${file}: the row "${label}" cites ${id}, which docs/design does not give`);
  });
}

export function checkDsRows(file, text) {
  const rows = tableRows(text.split('\n')).filter((row) => DS_IDS.includes(row.ID));
  return DS_IDS.flatMap((id) => {
    const found = rows.filter((row) => row.ID === id);
    if (found.length === 0) return [`${file}: the Design rules table has no row ${id}`];
    if (found.length > 1) return [`${file}: the Design rules table has ${found.length} rows ${id}`];
    const words = (Object.values(found[0])[1] ?? '').trim();
    return words === '' || PLACEHOLDER.test(words) ? [`${file}: the row ${id} has no text`] : [];
  });
}

export function parseIndex(readme) {
  return tableRows(readme.split('\n'))
    .filter((row) => 'Spec' in row)
    .map((row) => {
      const link = LINK.exec(row.Spec);
      return {
        name: link ? basename(link[2], '.md') : row.Spec,
        linked: link !== null,
        cut: (row.State ?? '').trim().toLowerCase() === 'cut',
      };
    });
}

export function checkIndex(readme, files, all) {
  const rows = parseIndex(readme);
  const names = files.map((file) => basename(file, '.md'));
  const problems = names.flatMap((name) => {
    const count = rows.filter((row) => row.name === name).length;
    return count === 1 ? [] : [`specs/README.md: ${count} index rows for ${name}, expected 1`];
  });
  if (!all) return problems;
  const orphans = rows.filter((row) => !row.cut && !names.includes(row.name));
  return [
    ...problems,
    ...orphans.map((row) => `specs/README.md: the index row ${row.name} has no spec file`),
  ];
}

export function checkCoverage(vocab, readme, files) {
  const cut = new Set(
    parseIndex(readme)
      .filter((row) => row.cut)
      .map((row) => row.name),
  );
  const names = files.map((file) => basename(file, '.md'));
  return specNames(vocab)
    .filter((name) => !names.includes(name) && !cut.has(name))
    .map((name) => `specs/${name}.md: missing, the vocabulary term "${name}" has no spec`);
}

const partsOf = (folder, end) =>
  readdirSync(folder).filter((name) => existsSync(join(folder, name, `${name}.${end}`)));

export function checkLibraries(root, files) {
  const specs = files.map((file) => basename(file, '.md'));
  return Object.entries(ENDINGS).flatMap(([library, end]) => {
    const folder = `packages/${library}/src/components`;
    if (!existsSync(join(root, folder))) return [];
    const parts = partsOf(join(root, folder), end);
    const wanted = isPrivate(root, library) ? [] : specs;
    return [
      ...wanted
        .filter((name) => !parts.includes(name))
        .map((name) => `${folder}/${name}/${name}.${end}: missing, specs/${name}.md has no part`),
      ...parts
        .filter((name) => !specs.includes(name))
        .map((name) => `specs/${name}.md: missing, ${folder}/${name}/ has no spec`),
    ];
  });
}

const isSpec = (name) => name.endsWith('.md') && !name.includes('/') && !NOT_SPECS.has(name);

const specFiles = (root) =>
  readdirSync(join(root, 'specs'))
    .filter(isSpec)
    .map((name) => `specs/${name}`);

function runChanged(root, args) {
  const at = args.indexOf('--base');
  const base = at === -1 ? defaultBase(root) : (args[at + 1] ?? '');
  const { files, note } = changedFiles(root, base);
  if (note) console.error(`spec-check: ${note}`);
  const specs = files.filter((file) => file.startsWith('specs/') && isSpec(file.slice(6)));
  if (specs.length === 0) return { problems: [], label: 'no changed spec' };
  return { problems: checkFiles(root, specs, false), label: `${specs.length} specs` };
}

function checkFiles(root, files, all) {
  const template = readText(root, 'specs/_template.md');
  const readme = readText(root, 'specs/README.md');
  if (template === null) return ['specs/_template.md: missing'];
  if (readme === null) return ['specs/README.md: missing'];
  const sections = templateSections(template);
  if (sections.length === 0) return ['specs/_template.md: no section'];
  const known = new Set(loadSections(root).map((section) => section.id));
  const problems = [...checkIndex(readme, files, all)];
  for (const file of files) {
    const text = readText(root, file);
    if (text === null) problems.push(`${file}: missing`);
    else
      problems.push(
        ...checkSections(file, text, sections),
        ...checkRuleIds(file, text, known),
        ...checkDsRows(file, text),
      );
  }
  if (!all) return problems;
  const vocab = readText(root, 'docs/standard/vocabulary.csv');
  if (vocab === null) return [...problems, 'docs/standard/vocabulary.csv: missing'];
  return [...problems, ...checkCoverage(vocab, readme, files), ...checkLibraries(root, files)];
}

export function run(root, args) {
  if (args.includes('--changed')) return runChanged(root, args);
  const flags = args.filter((arg) => arg.startsWith('--'));
  const paths = args.filter((arg) => !arg.startsWith('--'));
  const all = flags.includes('--all');
  const files = paths.length > 0 ? paths : specFiles(root);
  if (flags.includes('--tokens')) {
    const readme = readText(root, 'specs/README.md');
    if (readme === null) return { problems: ['specs/README.md: missing'], label: 'tokens' };
    const exported = exportedPaths(root);
    if (exported === null)
      return { problems: [`${TOKEN_SOURCE}: missing or not JSON`], label: 'tokens' };
    const specs = files.flatMap((file) => {
      const text = readText(root, file);
      return text === null ? [`${file}: missing`] : checkSpecTokens(file, text, readme, exported);
    });
    return { problems: [...checkTokens(readme, exported), ...specs], label: 'tokens' };
  }
  if (flags.includes('--props')) return { problems: checkProps(root, files), label: 'props' };
  const scoped = all || paths.length === 0 ? specFiles(root) : files;
  return {
    problems: checkFiles(root, scoped, all || paths.length === 0),
    label: `${scoped.length} specs`,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { problems, label } = run(process.cwd(), process.argv.slice(2));
  for (const problem of problems) console.error(problem);
  if (problems.length > 0) process.exit(1);
  console.log(`spec-check: ok, ${label}`);
}
