import GuidePage from './GuidePage.astro';
import Agents from './sections/Agents.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Agents',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  args: { part: 'agents', slots: { default: { component: Agents } } },
  play: drawsSection('agents'),
};
