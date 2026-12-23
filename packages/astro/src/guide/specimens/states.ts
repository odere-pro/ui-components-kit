import { inEachMode } from './specimen.ts';

const columns = [
  ['default', 1, undefined],
  ['hover', 2, 'hover'],
  ['pressed', 3, 'pressed'],
  ['focus', 4, 'focus'],
  ['disabled', 5, undefined],
] as const;

const variants = [
  ['seal', 5],
  ['quiet', 10],
] as const;

const cellOf = (card: string, cell: number) =>
  `#components > div:nth-child(11) > div${card} > div > div:nth-child(${String(cell)})`;

const TABLE = '#components > div:nth-child(12) > table';
const rows = ['hover', 'pressed', 'focus', 'disabled'];

export const states = [
  {
    id: 'title-states',
    drawnBy: 'component' as const,
    part: 'Section',
    guide: '#components > h3:nth-child(10)',
    story: '.guide-group:has(.guide-states) > .ui-section > h3',
  },
  ...inEachMode((mode, card) => [
    ...columns.map(([name, column]) => ({
      id: `state-${name}-${mode}`,
      drawnBy: 'component' as const,
      part: 'Kicker',
      guide: `${cellOf(card, column)} > p`,
    })),
    ...variants.flatMap(([variant, offset]) =>
      columns.map(([name, column, state]) => ({
        id: `button-${variant}-${name}-${mode}`,
        drawnBy: 'component' as const,
        part: 'Button',
        guide: `${cellOf(card, offset + column)} > span`,
        ...(state === undefined ? {} : { state }),
      })),
    ),
  ]),
  { id: 'states-table', drawnBy: 'component' as const, part: 'Table', guide: TABLE },
  {
    id: 'states-table-head',
    drawnBy: 'component' as const,
    part: 'Table',
    guide: `${TABLE} tr:nth-child(1)`,
    story: '[data-specimen="states-table"] thead > tr',
  },
  ...rows.map((name, index) => ({
    id: `states-table-${name}`,
    drawnBy: 'component' as const,
    part: 'Table',
    guide: `${TABLE} tr:nth-child(${String(index + 2)})`,
    story: `[data-specimen="states-table"] tbody > tr:nth-child(${String(index + 1)})`,
  })),
];
