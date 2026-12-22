export type DrawnBy = 'component' | 'token' | 'page' | 'missing';

export type Specimen = {
  id: string;
  section: string;
  drawnBy: DrawnBy;
  part: string;
  guide: string;
  story: string;
  outside?: number;
  state?: 'hover' | 'pressed' | 'focus';
};

type Entry = Omit<Specimen, 'section' | 'story'> & { story?: string };

export const SHADOW = 48;

export const cards = ['dark', 'light'] as const;

export const inSection = (section: string, entries: readonly Entry[]): Specimen[] =>
  entries.map((entry) => ({ story: `[data-specimen="${entry.id}"]`, ...entry, section }));

export const inEachMode = (
  entriesOf: (mode: (typeof cards)[number], card: string) => readonly Entry[],
): Entry[] => cards.flatMap((mode) => [...entriesOf(mode, mode === 'dark' ? '.dk' : '.lt')]);
