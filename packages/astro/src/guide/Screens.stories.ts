import GuidePage from './GuidePage.astro';
import Screens from './sections/Screens.astro';
import ScreensApp from './sections/ScreensApp.astro';
import ScreensPhone from './sections/ScreensPhone.astro';
import { drawsSection } from './play.ts';

export default {
  title: 'Guide/Screens',
  component: GuidePage,
  tags: ['guide', 'visual-one-mode'],
  globals: { theme: 'light', uiTheme: 'classic' },
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  args: { part: 'screens', slots: { default: { component: Screens } } },
  play: drawsSection('screens'),
};

export const ScreenLight = {
  args: {
    part: 'screens-light',
    slots: { default: { component: ScreensApp, props: { mode: 'light' } } },
  },
  play: drawsSection('screens-light'),
};

export const PhoneDark = {
  args: {
    part: 'screens-phone-dark',
    slots: { default: { component: ScreensPhone, props: { mode: 'dark' } } },
  },
  play: drawsSection('screens-phone-dark'),
};

export const PhoneLight = {
  args: {
    part: 'screens-phone-light',
    slots: { default: { component: ScreensPhone, props: { mode: 'light' } } },
  },
  play: drawsSection('screens-phone-light'),
};
