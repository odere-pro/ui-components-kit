import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import StyleDictionary from 'style-dictionary';
import { register } from '@tokens-studio/sd-transforms';

register(StyleDictionary);

const here = dirname(fileURLToPath(import.meta.url));
export const prefix = 'ui';
export const modes = ['light', 'dark', 'print'];
export const systemModes = ['light', 'dark'];
export const schemes = { light: 'light', dark: 'dark', print: 'light' };
export const printSelector = ':root:not([data-mode]), [data-mode]';
export const defaultMode = 'dark';
export const themes = {
  default: { light: 'light', dark: 'dark', print: 'print' },
  classic: { light: 'classic-light', dark: 'classic-dark', print: 'classic-print' },
};

const isToken = (node) => typeof node === 'object' && node !== null && '$value' in node;

export const tokenPaths = (tree, base = []) =>
  Object.entries(tree).flatMap(([key, node]) =>
    isToken(node) ? [[...base, key].join('.')] : tokenPaths(node, [...base, key]),
  );

const deepMerge = (target, source) => {
  for (const [key, node] of Object.entries(source)) {
    if (isToken(node) || typeof target[key] !== 'object') target[key] = node;
    else deepMerge(target[key], node);
  }
  return target;
};

const themeSets = (file, id) => {
  const theme = file.$themes.find((t) => t.id === id);
  if (!theme) throw new Error(`no theme ${id} in tokens.json`);
  const order = file.$metadata.tokenSetOrder;
  const chosen = order.filter((set) =>
    ['source', 'enabled'].includes(theme.selectedTokenSets[set]),
  );
  const output = chosen.filter((set) => theme.selectedTokenSets[set] === 'enabled');
  return { chosen, output };
};

const resolveTheme = async (file, id) => {
  const { chosen, output } = themeSets(file, id);
  const tokens = chosen.reduce((all, set) => deepMerge(all, structuredClone(file[set])), {});
  const keep = new Set(output.flatMap((set) => tokenPaths(file[set])));
  const sd = new StyleDictionary({
    tokens,
    preprocessors: ['tokens-studio'],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: { transformGroup: 'tokens-studio', transforms: ['name/kebab'], prefix },
    },
  });
  const { allTokens } = await sd.getPlatformTokens('css');
  return new Map(
    allTokens
      .filter((token) => keep.has(token.path.join('.')))
      .map((token) => {
        const value = token.$value ?? token.value;
        if (typeof value === 'object') throw new Error(`${token.path.join('.')} has no CSS value`);
        return [`--${token.name}`, String(value)];
      }),
  );
};

const block = (selector, vars, indent = '', scheme = '') =>
  [
    `${indent}${selector} {`,
    ...(scheme ? [`${indent}  color-scheme: ${scheme};`] : []),
    ...[...vars].map(([name, value]) => `${indent}  ${name}: ${value};`),
    `${indent}}`,
  ].join('\n');

export const buildCss = async (file, theme = themes.default) => {
  const resolved = Object.fromEntries(
    await Promise.all(modes.map(async (mode) => [mode, await resolveTheme(file, theme[mode])])),
  );
  const [first, ...rest] = modes;
  const shared = new Map(
    [...resolved[first]].filter(([name, value]) =>
      rest.every((mode) => resolved[mode].get(name) === value),
    ),
  );
  const own = (mode) => new Map([...resolved[mode]].filter(([name]) => !shared.has(name)));
  return [
    block(':root', shared),
    ...modes.map((mode) => block(`[data-mode='${mode}']`, own(mode), '', schemes[mode])),
    block(':root:not([data-mode])', own(defaultMode), '', defaultMode),
    ...systemModes.map((mode) =>
      [
        `@media (prefers-color-scheme: ${mode}) {`,
        block(':root:not([data-mode])', own(mode), '  ', mode),
        '}',
      ].join('\n'),
    ),
    [
      '@media (prefers-reduced-motion: reduce) {',
      block(
        ':root',
        new Map(
          [...resolved[first].keys()]
            .filter((name) => name.startsWith(`--${prefix}-duration-`))
            .map((name) => [name, '0s']),
        ),
        '  ',
      ),
      '}',
    ].join('\n'),
    ['@media print {', block(printSelector, own('print'), '  ', schemes.print), '}'].join('\n'),
  ]
    .join('\n\n')
    .concat('\n');
};

export const readTokens = () => JSON.parse(readFileSync(join(here, 'tokens.json'), 'utf8'));

export const cssPath = join(here, 'dist', 'tokens.css');

export const classicCssPath = join(here, 'dist', 'classic.css');

if (realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const file = readTokens();
  mkdirSync(dirname(cssPath), { recursive: true });
  writeFileSync(cssPath, await buildCss(file, themes.default));
  writeFileSync(classicCssPath, await buildCss(file, themes.classic));
}
