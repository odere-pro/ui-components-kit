import { inSection } from './specimen.ts';

const rows = Array.from({ length: 7 }, (_, index) => ({
  id: `principle-${String(index + 1)}`,
  drawnBy: 'token' as const,
  part: 'label type, body type, line colour',
  guide: `#principles tr:nth-child(${String(index + 1)})`,
}));

export const principles = inSection('principles', [
  { id: 'section-principles', drawnBy: 'page', part: 'Section', guide: '#principles' },
  {
    id: 'title-principles',
    drawnBy: 'component',
    part: 'Section',
    guide: '#principles h2',
    story: '[data-specimen="title-principles"] > h2',
  },
  { id: 'intro-principles', drawnBy: 'token', part: 'body type', guide: '#principles > p' },
  ...rows,
]);
