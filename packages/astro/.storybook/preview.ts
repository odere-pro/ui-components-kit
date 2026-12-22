import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { isMode } from './modes.ts';
import '@odere-pro/css/theme.css';

const mode = import.meta.env.VITE_STORY_MODE;

export default {
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'dark',
      attributeName: 'data-mode',
    }),
  ],
  initialGlobals: { theme: isMode(mode) ? mode : 'dark' },
  parameters: {
    a11y: { test: 'error' },
  },
};
