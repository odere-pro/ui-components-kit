const drawings = [
  ['button', 4],
  ['badge', 5],
  ['field', 6],
  ['card', 7],
  ['table', 8],
  ['dialog', 9],
] as const;

const blockOf = (child: number) => `#components > div:nth-child(${String(child)})`;
const drawingOf = (child: number) =>
  `${blockOf(child)} > div:nth-child(2) > div:nth-child(1) > div`;

const page = drawings.flatMap(([name, child]) => [
  { id: `anatomy-${name}`, drawnBy: 'page' as const, part: 'anatomy', guide: blockOf(child) },
  {
    id: `anatomy-${name}-title`,
    drawnBy: 'token' as const,
    part: 'type-h4',
    guide: `${blockOf(child)} > p`,
  },
  {
    id: `anatomy-${name}-drawing`,
    drawnBy: 'page' as const,
    part: 'anatomy',
    guide: drawingOf(child),
  },
  {
    id: `anatomy-${name}-facts`,
    drawnBy: 'page' as const,
    part: 'anatomy',
    guide: `${blockOf(child)} > div:nth-child(2) > div:nth-child(2) > div`,
  },
]);

const component = (id: string, part: string, guide: string, story?: string) => ({
  id: `anatomy-${id}`,
  drawnBy: 'component' as const,
  part,
  guide,
  ...(story === undefined ? {} : { story }),
});

const missing = (id: string, part: string, guide: string) => ({
  id: `anatomy-${id}`,
  drawnBy: 'missing' as const,
  part,
  guide,
});

const controlIn = (id: string) => `[data-specimen="anatomy-${id}"] [data-part="box"]`;

const TABLE = '[data-specimen="anatomy-table-comfortable"]';
const COMPACT = '[data-specimen="anatomy-table-compact"]';
const [BUTTON, BADGE, FIELD, CARD, ROWS, DIALOG] = [4, 5, 6, 7, 8, 9].map(drawingOf);

export const anatomy = [
  {
    id: 'title-components',
    drawnBy: 'component' as const,
    part: 'Section',
    guide: '#components > div:nth-child(1) > h2',
    story: '[data-specimen="title-components"] > h2',
  },
  {
    id: 'intro-components',
    drawnBy: 'token' as const,
    part: 'type-body',
    guide: '#components > p:nth-child(2)',
  },
  { id: 'anatomy-key', drawnBy: 'page' as const, part: 'anatomy', guide: blockOf(3) },
  ...page,
  component('button-control-first', 'Button', `${BUTTON} > div:nth-child(1) > span:nth-child(1)`),
  component('button-control-second', 'Button', `${BUTTON} > div:nth-child(1) > span:nth-child(3)`),
  component('button-large-first', 'Button', `${BUTTON} > div:nth-child(3) > span:nth-child(1)`),
  component('button-large-second', 'Button', `${BUTTON} > div:nth-child(3) > span:nth-child(3)`),
  component('badge-part', 'Badge', `${BADGE} > div > span`),
  component('field-first', 'Field', `${FIELD} > span:nth-of-type(1)`, controlIn('field-first')),
  component('field-second', 'Field', `${FIELD} > span:nth-of-type(2)`, controlIn('field-second')),
  component('card-part', 'ChangePreview', `${CARD} > div`),
  {
    id: 'anatomy-table-compact-title',
    drawnBy: 'token' as const,
    part: 'type-small',
    guide: `${ROWS} > p:nth-of-type(1)`,
  },
  component('table-compact-head', 'Table', `${ROWS} > div:nth-child(2)`, `${COMPACT} thead > tr`),
  component(
    'table-compact-row',
    'Table',
    `${ROWS} > div:nth-child(3)`,
    `${COMPACT} tbody > tr:first-child`,
  ),
  {
    id: 'anatomy-table-caption',
    drawnBy: 'token' as const,
    part: 'type-small',
    guide: `${ROWS} > p:nth-of-type(2)`,
  },
  component('table-head', 'Table', `${ROWS} > div:nth-child(7)`, `${TABLE} thead > tr`),
  component('table-row', 'Table', `${ROWS} > div:nth-child(8)`, `${TABLE} tbody > tr:first-child`),
  missing('dialog-part', 'dialog', `${DIALOG} > div`),
];
