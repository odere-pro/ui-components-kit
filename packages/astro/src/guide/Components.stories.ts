import GuidePage from './GuidePage.astro';
import Components from './sections/Components.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Components',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  args: { part: 'components', slots: { default: { component: Components } } },
  play: drawsSection('components'),
};
