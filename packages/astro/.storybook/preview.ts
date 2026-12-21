import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { isMode } from './modes.ts';
import './preview.css';

const mode = import.meta.env.VITE_STORY_MODE;

export default {
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-mode',
    }),
  ],
  initialGlobals: { theme: isMode(mode) ? mode : 'light' },
  parameters: {
    a11y: { test: 'error' },
  },
};
