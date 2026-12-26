import { LIBRARIES, type LibraryName } from '../libraries.ts';

export const MODES = ['light', 'dark'] as const;
export const THEMES = ['default', 'classic'] as const;
export const WIDTHS = ['fill', '390', '768', '1440'] as const;

export type Side = 'left' | 'right';

export type Choice = Record<Side, LibraryName> & {
  mode: (typeof MODES)[number];
  theme: (typeof THEMES)[number];
  width: (typeof WIDTHS)[number];
};

const oneOf = <T>(list: readonly T[], value: unknown, start: T): T =>
  list.includes(value as T) ? (value as T) : start;

const parse = (saved: string | null): Partial<Record<keyof Choice, unknown>> => {
  try {
    const value: unknown = JSON.parse(saved ?? '{}');
    return typeof value === 'object' && value !== null ? value : {};
  } catch {
    return {};
  }
};

export const readChoice = (saved: string | null, built: readonly LibraryName[]): Choice => {
  const { left, right, mode, theme, width } = parse(saved);
  const first = oneOf(built, left, built[0] ?? 'astro');
  const others = built.filter((name) => name !== first);
  return {
    left: first,
    right: oneOf(others, right, others[0] ?? first),
    mode: oneOf(MODES, mode, 'dark'),
    theme: oneOf(THEMES, theme, 'default'),
    width: oneOf(WIDTHS, width, 'fill'),
  };
};

export const chooseLibrary = (choice: Choice, side: Side, name: LibraryName): Choice => {
  const other = side === 'left' ? 'right' : 'left';
  const next = { ...choice, [side]: name };
  return choice[other] === name ? { ...next, [other]: choice[side] } : next;
};

export const shownLibraries = ({ left, right }: Choice, isWide: boolean): LibraryName[] =>
  isWide ? LIBRARIES.map(({ name }) => name) : [left, right];
