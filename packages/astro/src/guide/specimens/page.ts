import { inSection } from './specimen.ts';

const headerPart = (id: string, part: string, guide: string, story: string) => ({
  id,
  drawnBy: 'component' as const,
  part,
  guide: `header > ${guide}`,
  story: `[data-specimen="header"] > header > ${story}`,
});

const links = Array.from({ length: 8 }, (_, index) => ({
  id: `nav-link-${String(index + 1)}`,
  drawnBy: 'component' as const,
  part: 'PartNav',
  guide: `nav > a:nth-of-type(${String(index + 1)})`,
  story: `[data-part-link="${String(index + 1)}"]`,
}));

export const page = inSection('wholeguide', [
  { id: 'page', drawnBy: 'page', part: 'the whole guide', guide: 'body > div' },
  { id: 'nav', drawnBy: 'page', part: 'the page navigation', guide: 'nav' },
  { id: 'nav-brand', drawnBy: 'component', part: 'Kicker', guide: 'nav > p:nth-child(1)' },
  { id: 'nav-kicker', drawnBy: 'component', part: 'Kicker', guide: 'nav > p:nth-child(2)' },
  ...links,
  { id: 'header', drawnBy: 'component', part: 'Part', guide: 'header' },
  headerPart('header-kicker', 'Kicker', 'p:nth-child(1)', 'p:first-child'),
  headerPart('header-title', 'Part', 'h1', 'h1'),
  headerPart('header-lead', 'Lead', 'p:nth-child(3)', 'p:last-child'),
]);
