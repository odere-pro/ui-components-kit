import { SCOPE } from './libraries.ts';
import type { CodeFile, Library } from './types.ts';

const ALWAYS = ['css', 'icons', 'core'];
const PACKAGE = /@odere-pro\/ui-components-kit-([a-z]+)/g;
const PART =
  /from\s+['"]@odere-pro\/ui-components-kit-(?:astro|svelte|react)\/(\w+)(?:\.(?:astro|svelte))?['"]/g;
const HELPER = 'Icon';
const STORY_LINK = /\?path=\/story\/|viewMode=story/;

export const packagesIn = (files: readonly CodeFile[]): string[] => [
  ...new Set(files.flatMap(({ code }) => [...code.matchAll(PACKAGE)].map(([, name = '']) => name))),
];

export const partsIn = (files: readonly CodeFile[]): string[] =>
  [...new Set(files.flatMap(({ code }) => [...code.matchAll(PART)].map(([, name = '']) => name)))]
    .filter((name) => name !== HELPER)
    .sort();

export const installLine = (library: Library, files: readonly CodeFile[]): string => {
  const more = packagesIn(files).filter((name) => ![library, ...ALWAYS].includes(name));
  return `npm install ${[library, ...ALWAYS, ...more].map((name) => `${SCOPE}${name}`).join(' ')}`;
};

export const layoutLine = `import '${SCOPE}css/theme.css';`;

const listed = (names: readonly string[]): string =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

export const needsOf = (name: string, files: readonly CodeFile[]): string[] => {
  const others = partsIn(files).filter((part) => part !== name);
  const needs = [
    others.length === 0
      ? 'No other component.'
      : `${listed(others)}. The code imports ${others.length === 1 ? 'it' : 'them'}.`,
  ];
  if (files.length > 1) needs.push(`${files.length} files. Save them in 1 folder.`);
  const linked = files.filter(({ code }) => STORY_LINK.test(code)).map((file) => file.name);
  if (linked.length > 0)
    needs.push(
      `The links in ${listed(linked)} go to stories. Change them to the pages of your app.`,
    );
  return needs;
};
