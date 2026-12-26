import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { besideOf, importOf, PART_FILE } from './libraries.ts';
import type { CodeFile, Library } from './types.ts';

const PATH =
  /(^[ \t]*(?:import|export)\s(?:[^;'"]*?\sfrom\s+)?|\bimport\(\s*)(['"])(\.{1,2}\/[^'"?]+)(\?[^'"]*)?\2/gm;
const PART = /\/src\/components\/(\w+)\/\1\.(?:astro|svelte|tsx)$/;
const ICON = /\/src\/(Icon)\.tsx$/;
const COMPONENT = /\bcomponent:\s*(\w+)/;

type Import = { readonly name: string; readonly file: string };

const read = (file: string): string => readFileSync(file, 'utf8');

export const partNameOf = (file: string): string | undefined =>
  (PART.exec(file) ?? ICON.exec(file))?.[1];

export const importsOf = (file: string): Import[] =>
  [...read(file).matchAll(/^\s*import (\w+) from ['"](\.[^'"?]+)['"];/gm)].map(
    ([, name = '', path = '']) => ({ name, file: resolve(dirname(file), path) }),
  );

const targetsOf = (file: string): string[] =>
  [...read(file).matchAll(PATH)]
    .map(([, , , path = '']) => resolve(dirname(file), path))
    .filter((target) => partNameOf(target) === undefined);

const closureOf = (entry: string): string[] => {
  const found = [entry];
  for (const file of found)
    for (const target of targetsOf(file)) if (!found.includes(target)) found.push(target);
  return found;
};

const namesOf = (files: readonly string[]): ReadonlyMap<string, string> => {
  const names = new Map<string, string>();
  for (const file of files) {
    const isTaken = [...names.values()].includes(basename(file));
    names.set(file, isTaken ? `${basename(dirname(file))}-${basename(file)}` : basename(file));
  }
  return names;
};

export const filesFrom = (entry: string, library: Library): CodeFile[] => {
  const files = closureOf(entry);
  const missing = files.filter((file) => !existsSync(file));
  if (missing.length > 0) throw new Error(`${entry} imports ${missing.join(', ')}`);
  const names = namesOf(files);
  return files.map((file) => ({
    name: names.get(file) ?? basename(file),
    code: read(file).replace(
      PATH,
      (all, start: string, quote: string, path: string, query = '') => {
        const target = resolve(dirname(file), path);
        const part = partNameOf(target);
        if (part !== undefined) return `${start}${quote}${importOf(library, part)}${quote}`;
        const name = names.get(target);
        return name === undefined
          ? all
          : `${start}${quote}${besideOf(library, name)}${query}${quote}`;
      },
    ),
  }));
};

export const componentOf = (storyFile: string): Import => {
  const name = COMPONENT.exec(read(storyFile).split(/^export default /m)[1] ?? '')?.[1];
  const found = importsOf(storyFile).find((item) => item.name === name);
  if (found === undefined) throw new Error(`${storyFile} imports no component for its stories`);
  return found;
};

export const filesBehind = (storyFile: string): string[] => [
  storyFile,
  ...importsOf(storyFile)
    .filter(({ file }) => PART_FILE.test(file) && partNameOf(file) === undefined)
    .flatMap(({ file }) => closureOf(file)),
];
