export type Need = 4.5 | 3;

export type Mode = 'light' | 'dark' | 'print';

export interface Mix {
  readonly ink: string;
  readonly alpha: number;
  readonly over: string;
}

export type ColourRef = string | Mix;

export interface Pair {
  readonly name: string;
  readonly fg: string;
  readonly bg: ColourRef;
  readonly need: Need;
}

export type Resolve = (path: string) => string;

export interface PairResult {
  readonly name: string;
  readonly fg: string;
  readonly bg: string;
  readonly ratio: number;
  readonly need: Need;
  readonly pass: boolean;
}

interface Rgba {
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly a: number;
}

const hexPattern = /^#([0-9a-f]{6}|[0-9a-f]{8})$/i;

const rgbaPattern =
  /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*(\d*\.?\d+)\s*)?\)$/i;

const fromRgba = (value: string): Rgba | undefined => {
  const match = rgbaPattern.exec(value);
  if (match === null) {
    return undefined;
  }
  const [r, g, b] = [match[1], match[2], match[3]].map(Number) as [number, number, number];
  const a = match[4] === undefined ? 1 : Number(match[4]);
  return Math.max(r, g, b) <= 255 && a <= 1 ? { r, g, b, a } : undefined;
};

export const parseColour = (value: string): Rgba => {
  if (hexPattern.test(value)) {
    const byte = (at: number): number => parseInt(value.slice(at, at + 2), 16);
    return { r: byte(1), g: byte(3), b: byte(5), a: value.length === 9 ? byte(7) / 255 : 1 };
  }
  const colour = fromRgba(value);
  if (colour === undefined) {
    throw new Error(`Not a colour in the form #RRGGBB, #RRGGBBAA or rgba(): "${value}"`);
  }
  return colour;
};

const isColour = (value: unknown): value is string =>
  typeof value === 'string' && (hexPattern.test(value) || fromRgba(value) !== undefined);

const toHex = (value: number): string =>
  Math.round(value).toString(16).padStart(2, '0').toUpperCase();

const formatHex = ({ r, g, b }: Rgba): string => `#${toHex(r)}${toHex(g)}${toHex(b)}`;

const opaque = (hex: string): Rgba => {
  const colour = parseColour(hex);
  if (colour.a !== 1) {
    throw new Error(`A ground must be opaque: "${hex}"`);
  }
  return colour;
};

const checkAlpha = (alpha: number): number => {
  if (!(alpha >= 0 && alpha <= 1)) {
    throw new Error(`An alpha must be from 0 to 1: ${alpha}`);
  }
  return alpha;
};

export const withAlpha = (colour: string, alpha: number): string => {
  const { r, g, b } = opaque(colour);
  return `rgba(${r}, ${g}, ${b}, ${checkAlpha(alpha)})`;
};

const blend = (top: Rgba, alpha: number, ground: string): string => {
  const base = opaque(ground);
  const channel = (over: number, under: number): number => over * alpha + under * (1 - alpha);
  return formatHex({
    r: channel(top.r, base.r),
    g: channel(top.g, base.g),
    b: channel(top.b, base.b),
    a: 1,
  });
};

export const composite = (fg: string, ground: string): string => {
  const top = parseColour(fg);
  return blend(top, top.a, ground);
};

export const mix = (ink: string, alpha: number, ground: string): string =>
  blend(opaque(ink), checkAlpha(alpha), ground);

const linear = (value: number): number => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

export const relativeLuminance = (hex: string): number => {
  const { r, g, b } = opaque(hex);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
};

export const contrastRatio = (fg: string, bg: string): number => {
  const top = relativeLuminance(composite(fg, bg));
  const base = relativeLuminance(bg);
  return (Math.max(top, base) + 0.05) / (Math.min(top, base) + 0.05);
};

export class ContrastError extends Error {
  readonly failures: readonly PairResult[];

  constructor(failures: readonly PairResult[]) {
    const lines = failures.map(
      (f) => `${f.name}: ${f.fg} on ${f.bg} is ${f.ratio.toFixed(2)}:1, needs ${f.need}:1`,
    );
    super(`${failures.length} contrast pair(s) fail:\n${lines.join('\n')}`);
    this.name = 'ContrastError';
    this.failures = failures;
  }
}

const lookup = (resolve: Resolve, pair: string, path: string): string => {
  let value: string;
  try {
    value = resolve(path);
  } catch (cause) {
    throw new Error(`Pair "${pair}": no value for ${path}`, { cause });
  }
  if (!isColour(value)) {
    throw new Error(`Pair "${pair}": ${path} is not a colour: "${String(value)}"`);
  }
  return value;
};

const ground = (resolve: Resolve, pair: string, ref: ColourRef): string =>
  typeof ref === 'string'
    ? lookup(resolve, pair, ref)
    : mix(lookup(resolve, pair, ref.ink), ref.alpha, ground(resolve, pair, ref.over));

export const evaluatePairs = (resolve: Resolve, pairs: readonly Pair[]): PairResult[] =>
  pairs.map((pair) => {
    const bg = ground(resolve, pair.name, pair.bg);
    const fg = composite(lookup(resolve, pair.name, pair.fg), bg);
    const ratio = contrastRatio(fg, bg);
    return { name: pair.name, fg, bg, ratio, need: pair.need, pass: ratio >= pair.need };
  });

export const checkPairs = (resolve: Resolve, pairs: readonly Pair[]): PairResult[] => {
  if (pairs.length === 0) {
    throw new Error('No contrast pairs to check');
  }
  const results = evaluatePairs(resolve, pairs);
  const failures = results.filter((result) => !result.pass);
  if (failures.length > 0) {
    throw new ContrastError(failures);
  }
  return results;
};

type Tree = { readonly [key: string]: unknown };

const isTree = (node: unknown): node is Tree => node !== null && typeof node === 'object';

const valueAt = (tree: unknown, path: string): unknown => {
  const node = path
    .split('.')
    .reduce<unknown>((at, key) => (isTree(at) ? at[key] : undefined), tree);
  return isTree(node) ? node.$value : undefined;
};

const themeSetsKey = 'selectedTokenSets';

const tokenSets = (file: Tree, mode: string): unknown[] => {
  const themes = Array.isArray(file.$themes) ? (file.$themes as unknown[]) : [];
  const theme = themes.find((entry) => isTree(entry) && entry.id === mode);
  const setState = isTree(theme) ? theme[themeSetsKey] : undefined;
  if (!isTree(setState)) {
    throw new Error(`The token file has no theme "${mode}"`);
  }
  const meta = isTree(file.$metadata) ? file.$metadata.tokenSetOrder : undefined;
  const order = Array.isArray(meta) ? (meta as unknown[]).map(String) : Object.keys(setState);
  return order
    .filter((name) => name in setState && setState[name] !== 'disabled')
    .reverse()
    .map((name) => file[name]);
};

export const tokenResolver = (file: Tree, mode: string): Resolve => {
  const sets = tokenSets(file, mode);
  const resolve = (path: string, seen: readonly string[]): string => {
    if (seen.includes(path)) {
      throw new Error(`${mode}: the alias of ${path} is a loop`);
    }
    const value = sets.map((set) => valueAt(set, path)).find((found) => found !== undefined);
    if (typeof value !== 'string') {
      throw new Error(`${mode}: no colour value for ${path}`);
    }
    const alias = /^\{([^}]+)\}$/.exec(value)?.[1];
    if (alias !== undefined) {
      return resolve(alias, [...seen, path]);
    }
    const ref = /^rgba\(\s*(\{[^}]+\}|#[0-9a-f]{6})\s*,\s*(\d*\.?\d+)\s*\)$/i.exec(value);
    if (ref === null) {
      return value;
    }
    const inner = ref[1] ?? '';
    const base = inner.startsWith('{') ? resolve(inner.slice(1, -1), [...seen, path]) : inner;
    return withAlpha(base, Number(ref[2]));
  };
  return (path) => resolve(path, []);
};

const states = ['working', 'waiting-for-input', 'error', 'done'] as const;

const codeParts = ['option', 'name', 'string', 'comment'] as const;

const grounds = ['page', 'surface', 'side'] as const;

const pairsFor = (mode: Mode): Pair[] => {
  const on = (label: string, fg: string, need: Need, places: readonly string[] = grounds): Pair[] =>
    places.map((place) => ({
      name: `${mode}: ${label} on ${place}`,
      fg,
      bg: `color.${place}`,
      need,
    }));
  const b1 = (label: string, fg: string, need: Need, over: string): Pair => ({
    name: `${mode}: ${label} on B1 on ${over}`,
    fg,
    bg: { ink: 'color.text', alpha: 0.07, over: `color.${over}` },
    need,
  });
  const washes = states.map((state): Pair => ({
    name: `${mode}: text on the ${state} wash`,
    fg: 'color.text',
    bg: `color.agent.${state}-wash`,
    need: 4.5,
  }));
  const swatchEdges = (['error', 'done'] as const).map((state): Pair => ({
    name: `${mode}: edge of a swatch on the ${state} wash`,
    fg: 'color.muted',
    bg: `color.agent.${state}-wash`,
    need: 3,
  }));
  return [
    ...on('text', 'color.text', 4.5),
    ...on('muted', 'color.muted', 4.5),
    ...codeParts.flatMap((part) => on(`code ${part}`, `color.code.${part}`, 4.5)),
    ...on('on-seal', 'color.on-seal', 4.5, ['seal']),
    b1('text', 'color.text', 4.5, 'page'),
    b1('text', 'color.text', 4.5, 'surface'),
    ...washes,
    ...swatchEdges,
    ...on('title', 'color.text', 4.5, ['mesh-spot']),
    ...on('subtle edge', 'color.subtle', 3),
    ...on('seal', 'color.seal', 3),
    ...(mode === 'print' ? [] : on('aura edge', 'color.agent.working', 3)),
    b1('muted icon', 'color.muted', 3, 'surface'),
    ...on('lead', 'color.muted', 3, ['mesh-spot']),
    ...on('chart context', 'color.chart-context', 3),
    ...on('filled part', 'color.text', 3, ['track']),
  ];
};

export const lightPairs: readonly Pair[] = pairsFor('light');

export const darkPairs: readonly Pair[] = pairsFor('dark');

export const printPairs: readonly Pair[] = pairsFor('print');

export const pairsByMode: Readonly<Record<Mode, readonly Pair[]>> = {
  light: lightPairs,
  dark: darkPairs,
  print: printPairs,
};
