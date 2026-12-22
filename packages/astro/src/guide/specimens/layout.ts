import { inSection } from './specimen.ts';

const child = (index: number) => `#layout > :nth-child(${String(index)})`;
const group = (index: number) =>
  `[data-specimen="section-layout"] .guide-group:nth-child(${String(index + 1)})`;

const heading = (id: string, index: number, guideChild: number) => ({
  id: `heading-${id}`,
  drawnBy: 'component' as const,
  part: 'Section',
  guide: child(guideChild),
  story: `${group(index)} h3`,
});

const table = (id: string, guideChild: number) => [
  { id, drawnBy: 'component' as const, part: 'Table', guide: child(guideChild) },
  {
    id: `${id}-head`,
    drawnBy: 'component' as const,
    part: 'Table',
    guide: `${child(guideChild)} tr:nth-child(1)`,
    story: `[data-specimen="${id}"] thead > tr`,
  },
  {
    id: `${id}-row`,
    drawnBy: 'component' as const,
    part: 'Table',
    guide: `${child(guideChild)} tr:nth-child(2)`,
    story: `[data-specimen="${id}"] tbody > tr:nth-child(1)`,
  },
];

const steps = Array.from({ length: 9 }, (_, index) => ({
  id: `space-${String(index + 1)}`,
  drawnBy: 'token' as const,
  part: `space.${String(index + 1)}`,
  guide: `${child(4)} > div:nth-child(${String(index + 1)}) > span:nth-child(3) > span`,
}));

const grids = (
  [
    ['columns', 13],
    ['golden', 2],
    ['app', 2],
    ['chat', 3],
  ] as const
).flatMap(([name, count], index) => {
  const grid = `${child(6)} > div:nth-child(${String(index + 1)})`;
  return [
    { id: `grid-${name}`, drawnBy: 'page' as const, part: 'the grid picture', guide: grid },
    {
      id: `grid-label-${name}`,
      drawnBy: 'component' as const,
      part: 'Kicker',
      guide: `${grid} > p`,
    },
    ...Array.from({ length: name === 'columns' ? 1 : count }, (_, cell) => ({
      id: `grid-cell-${name}-${String(cell + 1)}`,
      drawnBy: 'token' as const,
      part: 'the fill of a grid column',
      guide: `${grid} > div > div:nth-child(${String(cell + 1)})`,
    })),
  ];
});

const buttons = (
  [
    ['control', 3],
    ['large', 2],
  ] as const
).flatMap(([size, count], row) =>
  Array.from({ length: count }, (_, index) => ({
    id: `button-${size}-${String(index + 1)}`,
    drawnBy: 'component' as const,
    part: 'Button',
    guide: `${child(15)} > div:nth-child(${String(row + 1)}) > span:nth-child(${String(index + 3)})`,
  })),
);

const radii = ['small', 'control', 'large', 'dialog'].map((name, index) => ({
  id: `radius-${name}`,
  drawnBy: 'token' as const,
  part: `radius.${name}`,
  guide: `${child(17)} > div:nth-child(${String(index + 1)}) > span:nth-child(1)`,
}));

const pageParts = (
  [
    ['spacing-scale', child(4), 'the spacing scale'],
    ['grids', child(6), 'the grid pictures'],
    ['golden-spiral', `${child(7)} > div:nth-child(1) > div`, 'the golden ratio picture'],
    ['golden-facts', `${child(7)} > div:nth-child(2) > div`, 'the list of facts'],
    ['padding-rule', child(9), 'text'],
    ['padding-note', child(10), 'text'],
    ['border-rules', child(13), 'a list'],
    ['button-rows', `${child(15)}`, 'the button rows with rulers'],
    ['corners', child(17), 'the corner pictures'],
    ['corner-rules', child(18), 'a list'],
  ] as const
).map(([id, guide, part]) => ({ id, drawnBy: 'page' as const, part, guide }));

export const layout = inSection('layout', [
  { id: 'section-layout', drawnBy: 'page', part: 'the section', guide: '#layout' },
  {
    id: 'title-layout',
    drawnBy: 'component',
    part: 'Section',
    guide: '#layout h2',
    story: '[data-specimen="title-layout"] > h2',
  },
  { id: 'intro-layout', drawnBy: 'page', part: 'text', guide: child(2) },
  heading('spacing', 1, 3),
  heading('grid', 2, 5),
  heading('padding', 3, 8),
  heading('borders', 4, 12),
  heading('corners', 5, 16),
  ...steps,
  ...grids,
  {
    id: 'golden-mark',
    drawnBy: 'token',
    part: 'color.seal',
    guide: `${child(7)} > div:nth-child(1) > div > div:nth-child(7)`,
  },
  ...table('padding-table', 11),
  ...table('edge-table', 14),
  ...buttons,
  ...radii,
  ...pageParts,
]);
