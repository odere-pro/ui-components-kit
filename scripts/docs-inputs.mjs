import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join, matchesGlob } from 'node:path';

const PACKAGES = ['packages/*', 'test-kit'];
const CODE = '**/*.{astro,cjs,cts,js,jsx,mjs,mts,svelte,ts,tsx}';
const SKIP = new Set(['node_modules', 'dist', 'storybook-static', 'coverage', '.astro', '.turbo']);
const ROOT_PREFIX = '$TURBO_ROOT$/';
const DOCS_PATH = /(['"`])(?:\.{1,2}\/)*(docs(?:\/[^'"`\n]*)?)\1((?:\s*,\s*(['"`])[^'"`\n]*\4)*)/g;
const NEXT_PART = /(['"`])([^'"`\n]*)\1/g;

export function docsPaths(source) {
  const paths = new Set();
  for (const [, , first, rest] of source.matchAll(DOCS_PATH)) {
    const parts = first === 'docs' ? [...rest.matchAll(NEXT_PART)].map((part) => part[2]) : [];
    paths.add([first, ...parts].join('/').replace(/\/$/, ''));
  }
  return [...paths].sort();
}

export const packageFolders = (root) =>
  globSync(
    PACKAGES.map((folder) => `${folder}/package.json`),
    { cwd: root },
  )
    .map((file) => file.replace(/\/package\.json$/, ''))
    .sort();

export function testInputs(root, folder) {
  const file = join(root, folder, 'turbo.json');
  if (!existsSync(file)) return [];
  const inputs = JSON.parse(readFileSync(file, 'utf8')).tasks?.test?.inputs ?? [];
  return inputs
    .filter((input) => input.startsWith(ROOT_PREFIX))
    .map((input) => input.slice(ROOT_PREFIX.length));
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

function wantedInput(root, path) {
  if (isFile(join(root, path))) return path;
  const fixed = path.split('${')[0];
  const folder = fixed === path ? path : fixed.slice(0, fixed.lastIndexOf('/'));
  return `${folder}/**`;
}

const covers = (inputs, wanted) =>
  inputs.some((input) => input === wanted || matchesGlob(wanted, input));

export function docsInputProblems(root) {
  const problems = [];
  for (const folder of packageFolders(root)) {
    const inputs = testInputs(root, folder);
    const files = globSync(CODE, {
      cwd: join(root, folder),
      exclude: (entry) => SKIP.has(entry.split('/').pop()),
    });
    for (const file of files.sort())
      for (const path of docsPaths(readFileSync(join(root, folder, file), 'utf8'))) {
        const wanted = wantedInput(root, path);
        if (!covers(inputs, wanted))
          problems.push(
            `${folder}/${file} reads ${path}: add "${ROOT_PREFIX}${wanted}" to the inputs of the test task in ${folder}/turbo.json`,
          );
      }
    for (const input of inputs)
      if (globSync(input, { cwd: root }).length === 0)
        problems.push(`${folder}/turbo.json: no file matches the input ${input}`);
  }
  return problems;
}
