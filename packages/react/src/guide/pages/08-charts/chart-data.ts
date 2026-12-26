import type { LegendProps } from '@odere-pro/ui-components-kit-core';

type SeriesKey = 's1' | 's2' | 's3' | 's4' | 's5' | 's6';

export type Line = { readonly label: string; readonly values: readonly number[] };

export type SeriesLine = Line & { readonly key: SeriesKey };

export const seriesKeys: readonly SeriesKey[] = ['s1', 's2', 's3', 's4', 's5', 's6'];

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const total = (values: readonly number[]): number => values.reduce((sum, each) => sum + each, 0);

export const runs = [42, 38, 51, 47, 64, 22, 18].map((value, index) => ({
  label: week[index] ?? '',
  value,
}));

export const latency = [22, 19, 24, 21, 28, 26, 34].map((value, index) => ({
  label: `${String(index + 8)} December`,
  value,
}));

export const lineTexts = { current: 'today', time: 'Day', value: 'Time' };

export const steps = [
  { label: 'Read', value: 0.5 },
  { label: 'Plan', value: 1.1 },
];
export const allSteps = total(steps.map(({ value }) => value));
export const target = 2;

export const targetTexts = {
  budget: 'Time of each step',
  measured: 'All steps',
  target: `Target, ${String(target)} s`,
  measuredKey: 'Total',
};

export const budgets = [
  { label: 'Page size', value: 340, target: 500, unit: 'KB' },
  { label: 'Requests', value: 48, target: 40, unit: 'requests' },
];

export const bulletTexts = {
  scale: 'Scale 0 to',
  value: 'Value now',
  valueKey: 'Value now',
  targetKey: 'Target',
  marked: 'too high',
};

export const tiles = [
  { name: 'Runs today', value: '64', base: 'Yesterday: 47' },
  { name: 'Errors', value: '1', base: 'Yesterday: 3' },
];

export const agents: readonly Line[] = [
  { label: 'agent-1', values: [18, 21, 20, 26, 24, 30, 33] },
  { label: 'agent-2', values: [12, 11, 15, 14, 18, 17, 21] },
  { label: 'agent-3', values: [9, 12, 10, 8, 11, 9, 7] },
  { label: 'agent-4', values: [6, 5, 8, 9, 7, 10, 12] },
  { label: 'agent-5', values: [4, 6, 5, 6, 8, 7, 9] },
  { label: 'agent-6', values: [3, 2, 4, 3, 2, 4, 3] },
  { label: 'agent-7', values: [2, 3, 1, 2, 3, 2, 2] },
  { label: 'agent-8', values: [1, 1, 2, 1, 1, 2, 1] },
];

export const withColours = (lines: readonly Line[]): SeriesLine[] => {
  if (lines.length > seriesKeys.length)
    throw new Error(`The library has ${String(seriesKeys.length)} series colours`);
  return lines.map((line, index) => ({ ...line, key: seriesKeys[index] ?? 's1' }));
};

export const withOther = (lines: readonly Line[], count = seriesKeys.length): Line[] => {
  if (lines.length <= count) return [...lines];
  const ranked = [...lines].sort((a, b) => total(b.values) - total(a.values));
  const rest = ranked.slice(count - 1);
  const days = Math.max(...rest.map(({ values }) => values.length));
  const values = Array.from({ length: days }, (_, day) =>
    total(rest.map((line) => line.values[day] ?? 0)),
  );
  return [...ranked.slice(0, count - 1), { label: `Other (${String(rest.length)})`, values }];
};

export const repeated = (lines: readonly Line[]): SeriesLine[] =>
  lines.map((line, index) => ({ ...line, key: seriesKeys[index % seriesKeys.length] ?? 's1' }));

export const legendOf = (lines: readonly SeriesLine[]): LegendProps['items'] =>
  lines.map(({ key, label }) => ({ key, label }));

export const topOf = (lines: readonly Line[]): number =>
  Math.max(1, ...lines.flatMap(({ values }) => values));

export const pathsOf = (lines: readonly Line[], top = topOf(lines)): string[] => {
  return lines.map(({ values }) =>
    values
      .map((value, index) => {
        const x = (index / Math.max(1, values.length - 1)) * 100;
        return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${(100 - (value / top) * 100).toFixed(2)}`;
      })
      .join(''),
  );
};
