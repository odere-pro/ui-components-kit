import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export type Rule = { selectors: string[]; declarations: string[] };

export const components = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  'styles',
  'components',
);

export const componentText = (name: string): string =>
  readFileSync(join(components, `${name}.css`), 'utf8');

export const importsOf = (css: string): string[] =>
  [...css.matchAll(/@import url\('([^']+)'\);/g)].map((match) => match[1] ?? '');

export const withImports = (file: string): string => {
  const css = readFileSync(file, 'utf8');
  const parts = importsOf(css).map((path) => withImports(join(dirname(file), path)));
  return [...parts, css].join('\n');
};

export const rulesOf = (css: string): Rule[] =>
  [...css.matchAll(/([^{};]+)\{([^{}]*)\}/g)].map((match) => ({
    selectors: (match[1] ?? '').split(',').map((part) => part.replace(/\s+/g, ' ').trim()),
    declarations: (match[2] ?? '')
      .split(';')
      .map((part) => part.replace(/\s+/g, ' ').trim())
      .filter((part) => part !== ''),
  }));

export const blockOf = (css: string, opener: string): string => {
  const start = css.indexOf(opener);
  if (start < 0) return '';
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') depth -= 1;
    if (depth === 0) return css.slice(open + 1, i);
  }
  return '';
};

export const mediaOf = (css: string, query: string): string => blockOf(css, `@media ${query}`);
