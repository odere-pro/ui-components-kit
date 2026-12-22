import GuidePage from './GuidePage.astro';
import Layout from './sections/Layout.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Layout',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  args: { part: 'layout', slots: { default: { component: Layout } } },
  play: drawsSection('layout'),
};
