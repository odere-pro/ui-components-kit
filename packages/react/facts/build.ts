import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';
import { adviceProblems, componentPage, type Sources } from './component.ts';
import { indexPage, type NeedGroup } from './index-page.ts';
import { readDocument } from './markdown.ts';
import { pairsByMode } from '../../tokens/src/contrast.ts';
import { reactWords } from './react-words.ts';
import { patternPage, patternProblems, patternTitle } from './pattern.ts';
import { themeData, themePage } from './theme.ts';

export interface Facts {
  readonly files: ReadonlyMap<string, string>;
  readonly problems: readonly string[];
}

const repo = fileURLToPath(new URL('../../..', import.meta.url));
const read = (path: string): string => {
  const file = join(repo, path);
  return existsSync(file) ? readFileSync(file, 'utf8') : '';
};

const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];

const exampleOf = (name: string): string =>
  `packages/react/src/components/${name}/example/${name}.tsx`;
const patternOf = (name: string): string => `packages/react/examples/patterns/${name}.tsx`;

const sourcesOf = (contract: Contract): Sources => {
  const { name } = contract;
  return {
    contract,
    spec: read(`specs/${name}.md`),
    advice: read(`packages/core/advice/${name}.md`),
    source: read(`packages/react/src/components/${name}/${name}.tsx`),
    example: read(exampleOf(name)),
  };
};

const patternNames = (): string[] =>
  readdirSync(join(repo, 'docs/patterns'))
    .filter((file) => file.endsWith('.md') && file !== 'README.md')
    .map((file) => basename(file, '.md'))
    .sort();

const exampleProblem = (file: string, example: string): string[] =>
  example === '' ? [`${file} does not exist`] : [];

export const makeFacts = (version: string): Facts => {
  const problems: string[] = [];
  const files = new Map<string, string>();
  const parts = contracts
    .map(sourcesOf)
    .sort((a, b) => a.contract.name.localeCompare(b.contract.name));
  for (const sources of parts) {
    const { name } = sources.contract;
    problems.push(...adviceProblems(sources), ...exampleProblem(exampleOf(name), sources.example));
    files.set(`${name}.md`, componentPage(sources));
  }
  const patterns = patternNames().map((name) => {
    const doc = read(`docs/patterns/${name}.md`);
    const example = read(patternOf(name));
    problems.push(...patternProblems(name, doc), ...exampleProblem(patternOf(name), example));
    files.set(`patterns/${name}.md`, patternPage(doc, example));
    return { file: name, title: patternTitle(doc), use: readDocument(doc).description };
  });
  const rows = parts.map(({ contract, advice }) => ({
    name: contract.name,
    group: contract.group,
    use: readDocument(reactWords(advice)).description,
  }));
  const theme = themeData(read('packages/tokens/dist/tokens.css'), pairsByMode.dark);
  files.set('theme.md', themePage(theme, read('packages/tokens/names.md')));
  files.set('theme.json', `${JSON.stringify(theme, null, 2)}\n`);
  const needs = JSON.parse(read('packages/core/advice/needs.json')) as NeedGroup[];
  files.set('cases.json', read('packages/core/advice/cases.json'));
  files.set('index.md', indexPage({ version, needs, components: rows, patterns }));
  return { files, problems };
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { version } = JSON.parse(read('packages/react/package.json')) as { version: string };
  const { files, problems } = makeFacts(version);
  for (const problem of problems) console.error(`facts: ${problem}`);
  if (problems.length > 0) process.exit(1);
  const out = join(repo, 'packages/react/dist/facts');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'patterns'), { recursive: true });
  for (const [name, text] of files) writeFileSync(join(out, name), text);
  console.log(`facts: wrote ${files.size} files`);
}
