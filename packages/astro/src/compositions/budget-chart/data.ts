export const sections = [
  { id: 'time-budget', title: 'The time budget of a page' },
  { id: 'sources', title: 'Where the numbers come from' },
] as const;

export const TARGET = 500;
export const MEASURED = 380;

export const steps = [
  { label: 'Check the user', value: 40 },
  { label: 'Read the orders', value: 180 },
  { label: 'Count the totals', value: 60 },
  { label: 'Draw the page', value: 90 },
  { label: 'Send the page', value: 50 },
];

export const total = steps.reduce((sum, { value }) => sum + value, 0);

export const milliseconds = (value: number): string => `${String(value)}\u00a0ms`;

export const rows = steps.map(({ label, value }) => [
  label,
  milliseconds(value),
  `${String(Math.round((100 * value) / TARGET))}%`,
]);

export const totalRow = [
  'All steps',
  milliseconds(total),
  `${String(Math.round((100 * total) / TARGET))}%`,
];

export const verdictOf = (measured: number) =>
  measured <= TARGET
    ? ({ label: 'Meets the target', tone: 'pass' } as const)
    : ({ label: 'Over the target', tone: 'fail' } as const);

export const chartOf = (measured: number) => ({
  title: `Time of each step in ms, and the measured time of the page against the target of ${String(TARGET)} ms`,
  steps,
  measured,
  target: TARGET,
  unit: 'ms',
  texts: {
    budget: 'Budget',
    measured: 'Full page',
    target: 'Target',
    measuredKey: 'Measured',
  },
});

export const sources = [
  { text: 'The budget of each step: the file ', code: 'config/budget.json' },
  { text: 'The measured time: 200 page views with ', code: 'make measure' },
  { text: 'The target: the decision record ', code: 'decisions/0004-page-time.md' },
];
