import GuidePage from './GuidePage.astro';
import Principles from './sections/Principles.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Principles',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  args: { part: 'principles', slots: { default: { component: Principles } } },
  play: drawsSection('principles'),
};
