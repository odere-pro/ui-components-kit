import GuidePage from './GuidePage.astro';
import Icons from './sections/Icons.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Icons',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { uiTheme: 'classic' },
};

export const Page = {
  args: { part: 'icons', slots: { default: { component: Icons } } },
  play: drawsSection('icons'),
};
