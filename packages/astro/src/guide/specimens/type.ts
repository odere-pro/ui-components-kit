import { inEachMode, inSection } from './specimen.ts';

const steps = [
  'display',
  'h1',
  'h2',
  'h3',
  'h4',
  'lead',
  'body',
  'small',
  'figure',
  'button',
  'label',
  'code',
];

const rows = steps.map((step, index) => ({
  id: `type-${step}`,
  drawnBy: 'token' as const,
  part: `${step} type`,
  guide: `#type > div:nth-child(5) > div:nth-child(${String(index + 1)})`,
}));

const texts = [
  ['intro-type', 2],
  ['type-steps-text', 3],
  ['type-weights-text', 4],
  ['type-title-text', 7],
] as const;

const titles = inEachMode((mode, card) => {
  const inCard = `#type > div:nth-child(8) > ${card} > div`;
  const paper = `${inCard} > div:nth-child(2)`;
  const part = `[data-specimen="document-part-${mode}"]`;
  return [
    {
      id: `app-title-${mode}`,
      drawnBy: 'missing',
      part: 'Page title over the mesh',
      guide: `${inCard} > div:nth-child(1)`,
    },
    { id: `document-title-${mode}`, drawnBy: 'component', part: 'Part', guide: paper },
    {
      id: `document-kicker-${mode}`,
      drawnBy: 'component',
      part: 'Kicker',
      guide: `${paper} > p:nth-child(1)`,
      story: `${part} > header > p`,
    },
    {
      id: `document-h1-${mode}`,
      drawnBy: 'component',
      part: 'Part',
      guide: `${paper} > p:nth-child(2)`,
      story: `${part} > header > h1`,
    },
    {
      id: `document-text-${mode}`,
      drawnBy: 'token',
      part: 'body type',
      guide: `${paper} > p:nth-child(3)`,
      story: `${part} > p`,
    },
  ];
});

export const type = inSection('type', [
  { id: 'section-type', drawnBy: 'page', part: 'Section', guide: '#type' },
  {
    id: 'title-type',
    drawnBy: 'component',
    part: 'Section',
    guide: '#type h2',
    story: '[data-specimen="title-type"] > h2',
  },
  ...texts.map(([id, child]) => ({
    id,
    drawnBy: 'token' as const,
    part: 'body type',
    guide: `#type > p:nth-child(${String(child)})`,
  })),
  { id: 'type-table', drawnBy: 'page', part: 'type tokens', guide: '#type > div:nth-child(5)' },
  ...rows,
  {
    id: 'title-type-page-title',
    drawnBy: 'component',
    part: 'Section',
    guide: '#type > h3:nth-child(6)',
    story: '.guide-group h3',
  },
  ...titles,
]);
