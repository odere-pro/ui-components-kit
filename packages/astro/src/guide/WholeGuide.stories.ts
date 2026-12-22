import WholeGuide from './WholeGuide.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Whole guide',
  component: WholeGuide,
  tags: ['guide', 'visual-none'],
  globals: { uiTheme: 'classic' },
};

export const Page = { play: drawsSection('wholeguide') };
