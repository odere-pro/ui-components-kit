import GuidePage from './GuidePage.astro';
import Type from './sections/Type.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Type',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  args: { part: 'type', slots: { default: { component: Type } } },
  play: drawsSection('type'),
};
