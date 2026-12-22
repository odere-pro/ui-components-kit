import GuidePage from './GuidePage.astro';
import Colour from './sections/Colour.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Colour',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { uiTheme: 'classic' },
};

export const Page = {
  args: { part: 'colour', slots: { default: { component: Colour } } },
  play: drawsSection('colour'),
};
