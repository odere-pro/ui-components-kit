import WholeGuide from './WholeGuide.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Whole guide',
  component: WholeGuide,
  tags: ['guide', 'visual-none'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = { play: drawsSection('wholeguide') };
