import { inSection } from './specimen.ts';

const child = (index: number) => `#colour > :nth-child(${String(index)})`;
const group = (index: number) =>
  `[data-specimen="section-colour"] .guide-group:nth-of-type(${String(index)})`;

const washes = [
  ['working', 'agent.working-wash'],
  ['waiting', 'agent.waiting-for-input-wash'],
  ['error', 'agent.error-wash'],
  ['done', 'agent.done-wash'],
] as const;

const swatches = {
  light: ['text', 'muted', 'subtle', 'line', 'surface', 'page', 'seal'],
  dark: ['side', 'page', 'card', 'line', 'subtle', 'muted', 'text', 'seal'],
} as const;

const swatchesOf = (mode: keyof typeof swatches, guideChild: number) =>
  [
    ...swatches[mode].map((name) => [name, name === 'card' ? 'surface' : name] as const),
    ...washes,
  ].map(([name, token], index) => ({
    id: `swatch-${name}-${mode}`,
    drawnBy: 'token' as const,
    part: `color.${token}`,
    guide: `${child(guideChild)} > div:nth-child(${String(index + 1)}) > span:nth-child(1)`,
  }));

const seals = (
  [
    ['light', 'color.seal'],
    ['dark', 'color.seal'],
    ['error', 'color.agent.error'],
  ] as const
).map(([name, part], index) => ({
  id: `seal-chip-${name}`,
  drawnBy: 'token' as const,
  part,
  guide: `${child(9)} > div:nth-child(${String(index + 1)}) > span:nth-child(1)`,
}));

const seriesOf = (mode: 'light' | 'dark', guideChild: number) =>
  (['page', 'surface'] as const).flatMap((ground) => {
    const box = ground === 'page' ? '> div:nth-child(2)' : '> div:nth-child(3) > div';
    return Array.from({ length: 6 }, (_, index) => ({
      id: `series-${String(index + 1)}-${ground}-${mode}`,
      drawnBy: 'token' as const,
      part: `color.series.${String(index + 1)}`,
      guide: `${child(guideChild)} ${box} > div > div:nth-child(${String(index + 1)}) > span:nth-child(1)`,
    }));
  });

const headings = (
  [
    ['seal', 7],
    ['contrast', 10],
    ['series', 13],
  ] as const
).map(([name, guideChild], index) => ({
  id: `heading-${name}`,
  drawnBy: 'component' as const,
  part: 'Section',
  guide: child(guideChild),
  story: `${group(index + 3)} h3`,
}));

const pageParts = (
  [
    ['swatches-light', 4, 'the swatches'],
    ['swatches-dark', 6, 'the swatches'],
    ['seal-text', 8, 'text'],
    ['seals', 9, 'the swatches of the seal'],
    ['contrast-text', 11, 'text'],
    ['series-text', 14, 'text'],
    ['series-panel-light', 15, 'the panel of the series'],
    ['series-panel-dark', 16, 'the panel of the series'],
    ['series-rules', 17, 'a list'],
  ] as const
).map(([id, guideChild, part]) => ({
  id,
  drawnBy: 'page' as const,
  part,
  guide: child(guideChild),
}));

export const colour = inSection('colour', [
  { id: 'section-colour', drawnBy: 'page', part: 'the section', guide: '#colour' },
  {
    id: 'title-colour',
    drawnBy: 'component',
    part: 'Section',
    guide: '#colour h2',
    story: '[data-specimen="title-colour"] > h2',
  },
  { id: 'intro-colour', drawnBy: 'page', part: 'text', guide: child(2) },
  ...swatchesOf('light', 4),
  ...swatchesOf('dark', 6),
  ...headings,
  ...seals,
  { id: 'contrast-table', drawnBy: 'component', part: 'Table', guide: child(12) },
  {
    id: 'contrast-table-head',
    drawnBy: 'component',
    part: 'Table',
    guide: `${child(12)} tr:nth-child(1)`,
    story: '[data-specimen="contrast-table"] thead > tr',
  },
  {
    id: 'contrast-table-row',
    drawnBy: 'component',
    part: 'Table',
    guide: `${child(12)} tr:nth-child(2)`,
    story: '[data-specimen="contrast-table"] tbody > tr:nth-child(1)',
  },
  ...seriesOf('light', 15),
  ...seriesOf('dark', 16),
  ...pageParts,
]);
