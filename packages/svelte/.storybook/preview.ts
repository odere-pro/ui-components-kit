import type { Component } from 'svelte';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import classicCss from '@odere-pro/ui-components-kit-tokens/classic.css?inline';
import { withControls } from '@odere-pro/ui-components-kit-test-kit/code/controls.ts';
import { showCode } from '@odere-pro/ui-components-kit-test-kit/code/show-code.ts';
import { nextFrame } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepAttributes, loadFonts, paintFrame, scrollAtOnce, scrollToStart } from './canvas.ts';
import { keepPlaceLinksInStory } from './links.ts';
import { isMode } from './modes.ts';
import { showProblemsAsNote } from './problem-note.ts';
import { applyTheme, isTheme, themes } from './themes.ts';
import { startComponentScripts } from '../src/test/component-scripts.ts';
import StoryHost from '../src/test/StoryHost.svelte';
import '@odere-pro/ui-components-kit-css/theme.css';

const mode = import.meta.env.VITE_STORY_MODE;

keepPlaceLinksInStory(document);
showProblemsAsNote(document);

type Context = { globals: Record<string, unknown>; component?: Component };

const withPage = (story: () => unknown, { globals }: Context) => {
  document.documentElement.dataset.mode = isMode(globals.theme) ? globals.theme : 'dark';
  applyTheme(document, isTheme(globals.uiTheme) ? globals.uiTheme : 'default', classicCss);
  paintFrame(window);
  return story();
};

const withCode = showCode({
  library: 'svelte',
  stories: import.meta.glob('../src/{components,compositions,screens}/**/*.stories.ts', {
    query: '?story-code',
    import: 'default',
  }),
  icons: () => import('@odere-pro/ui-components-kit-icons'),
});

export default {
  render: (args: Record<string, unknown>, { component }: Context) => ({
    Component: StoryHost,
    props: { component, args },
  }),
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'dark',
      attributeName: 'data-mode',
    }),
    withPage,
    withCode,
  ],
  argTypesEnhancers: [withControls],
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
  beforeEach: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await loadFonts(document);
    const restore = keepAttributes(canvasElement);
    scrollAtOnce(window);
    return () => {
      restore();
      canvasElement.replaceChildren();
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
  },
  afterEach: async () => {
    startComponentScripts();
    scrollToStart(window);
    await nextFrame();
    await nextFrame();
  },
  parameters: {
    a11y: { test: 'error', options: { rules: { 'target-size': { enabled: true } } } },
  },
};
