import { withThemeByDataAttribute } from '@storybook/addon-themes';
import classicCss from '@odere-pro/tokens/classic.css?inline';
import { isMode } from './modes.ts';
import { applyTheme, isTheme, themes } from './themes.ts';
import '@odere-pro/css/theme.css';

const mode = import.meta.env.VITE_STORY_MODE;

type Context = { globals: Record<string, unknown> };

const withUiTheme = (story: () => unknown, { globals }: Context) => {
  applyTheme(document, isTheme(globals.uiTheme) ? globals.uiTheme : 'default', classicCss);
  return story();
};

export default {
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'dark',
      attributeName: 'data-mode',
    }),
    withUiTheme,
  ],
  globalTypes: {
    uiTheme: {
      description: 'The theme: default or classic',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: themes.map((value) => ({
          value,
          title: value === 'classic' ? 'Classic' : 'Default',
        })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: isMode(mode) ? mode : 'dark', uiTheme: 'default' },
  parameters: {
    a11y: { test: 'error' },
  },
};
