import { tokenName, tokenVar } from '@odere-pro/ui-components-kit-tokens';
import file from '../../../../tokens/tokens.json';
import {
  composite,
  contrastRatio,
  tokenResolver,
  type Resolve,
} from '../../../../tokens/src/contrast.ts';

export type Theme = 'ink' | 'classic';
export type Mode = 'light' | 'dark' | 'print';
export type Look = { readonly theme: Theme; readonly mode: Mode; readonly name: string };
export type Ground = string | readonly string[];

export type TypeRole = {
  readonly name: string;
  readonly token: string;
  readonly size: number;
  readonly lineHeight: number;
  readonly weight: number;
  readonly letterSpacing: number;
};

type Tree = { readonly [key: string]: unknown };

const isTree = (node: unknown): node is Tree => node !== null && typeof node === 'object';

const pathsOf = (tree: Tree, before = ''): string[] =>
  Object.entries(tree).flatMap(([key, node]) => {
    if (!isTree(node)) return [];
    return '$value' in node ? [`${before}${key}`] : pathsOf(node, `${before}${key}.`);
  });

const themeNames = { ink: 'Ink', classic: 'Classic' } as const;
const idOf = ({ theme, mode }: Look): string => (theme === 'ink' ? mode : `classic-${mode}`);
const looksIn = (...modes: readonly Mode[]): Look[] =>
  (['ink', 'classic'] as const).flatMap((theme) =>
    modes.map((mode) => ({ theme, mode, name: `${themeNames[theme]}, ${mode}` })),
  );

export const looks: readonly Look[] = looksIn('light', 'dark');
export const allLooks: readonly Look[] = [...looks, ...looksIn('print')];

export const tokenPaths: readonly string[] = [
  ...new Set([file.semantic, file.light, file.component].flatMap((set) => pathsOf(set))),
];

export const tokensOf = (...groups: readonly string[]): string[] =>
  tokenPaths.filter((path) => groups.includes(path.split('.')[0] ?? ''));

const dashed = (path: string): string => path.replaceAll('.', '-');

export const pathOf = (name: string): string => {
  const key = dashed(name);
  const path = tokenPaths.find((each) => [key, `color-${key}`].includes(dashed(each)));
  if (path === undefined)
    throw new Error(`There is no token "${name}". packages/tokens/names.md lists the names.`);
  return path;
};

export const cssName = (name: string): string => tokenName(dashed(pathOf(name)));

export const cssVariable = (name: string): string => tokenVar(dashed(pathOf(name)));

const resolvers = new Map(allLooks.map((look) => [idOf(look), tokenResolver(file, idOf(look))]));

export const resolverOf = (look: Look): Resolve => {
  const resolve = resolvers.get(idOf(look));
  if (resolve === undefined) throw new Error(`There is no look "${idOf(look)}"`);
  return resolve;
};

export const colourOf = (name: string, look: Look): string => resolverOf(look)(pathOf(name));

export const groundOf = (ground: Ground, look: Look): string => {
  const layers = typeof ground === 'string' ? [ground] : ground;
  const colours = [...layers, 'color.page'].map((name) => colourOf(name, look));
  return colours.reduceRight((under, top) => composite(top, under));
};

export const solidOf = (name: string, ground: Ground, look: Look): string =>
  composite(colourOf(name, look), groundOf(ground, look));

export const contrastOf = (text: string, ground: Ground, look: Look): number =>
  contrastRatio(solidOf(text, ground, look), groundOf(ground, look));

export const inkOn = (colour: string, look: Look): string => {
  const [black, white] = ['palette.black', 'palette.white'].map((path) => resolverOf(look)(path));
  if (black === undefined || white === undefined) throw new Error('No black or white');
  return contrastRatio(black, colour) >= contrastRatio(white, colour) ? black : white;
};

const plainSets: readonly Tree[] = [file.component, file.semantic, file.primitive];

const nodeAt = (tree: Tree, path: string): unknown =>
  path.split('.').reduce<unknown>((node, key) => (isTree(node) ? node[key] : undefined), tree);

const setsOf = (look: Look): unknown[] => {
  const theme = file.$themes.find(({ id }) => id === idOf(look));
  const tree: Tree = file;
  return Object.keys(theme?.selectedTokenSets ?? {}).map((set) => tree[set]);
};

export const paletteNameOf = (name: string, look: Look): string | undefined => {
  const path = pathOf(name);
  const node = setsOf(look)
    .map((set) => (isTree(set) ? nodeAt(set, path) : undefined))
    .find((found) => isTree(found));
  const value = isTree(node) ? String(node.$value) : '';
  return /^\{palette\.([a-z-]+)\.\w+\}$/.exec(value)?.[1];
};

const plainOf = (path: string): string => {
  const node = plainSets.map((set) => nodeAt(set, path)).find((found) => isTree(found));
  const value = isTree(node) ? node.$value : undefined;
  if (typeof value !== 'string' && typeof value !== 'number')
    throw new Error(`The token "${path}" has no plain value`);
  const alias = /^\{([^}]+)\}$/.exec(String(value))?.[1];
  return alias === undefined ? String(value) : plainOf(alias);
};

export const tokenValue = (name: string, look: Look = looks[0] as Look): string => {
  const path = pathOf(name);
  return path.startsWith('color.') ? colourOf(path, look) : plainOf(path);
};

export const pixelsOf = (name: string): number => {
  const value = plainOf(pathOf(name));
  if (!/^\d+(\.\d+)?px$/.test(value)) throw new Error(`"${name}" is not a size: ${value}`);
  return Number.parseFloat(value);
};

export const typeRoles: readonly TypeRole[] = Object.keys(file.semantic.type).map((name) => {
  const number = (part: string): number => Number.parseFloat(plainOf(`type.${name}.${part}`));
  return {
    name: `${name.charAt(0).toUpperCase()}${name.slice(1)}`,
    token: `type.${name}`,
    size: number('size'),
    lineHeight: number('line-height'),
    weight: number('weight'),
    letterSpacing: number('letter-spacing'),
  };
});
