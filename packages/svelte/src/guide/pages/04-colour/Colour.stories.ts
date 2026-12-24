import { expect, waitFor, within } from 'storybook/test';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import { tokenValue } from '../../kit/tokens.ts';
import { bindBothModes } from './both-modes.ts';
import { bindInkNames } from './ink-names.ts';
import Colour from './Colour.svelte';

type Play = { canvasElement: HTMLElement };

const testOnly = ['!dev', 'visual-none'];
const look = (theme: 'ink' | 'classic', mode: 'light' | 'dark') => ({ theme, mode, name: mode });

const namesIn = (canvas: HTMLElement): (string | null)[] =>
  within(canvas)
    .queryAllByText(/^Its name in ink:/)
    .filter((name) => name.offsetParent !== null)
    .map((name) => name.textContent);

export default {
  title: 'Guide/04 Colour',
  component: Colour,
  parameters: { layout: 'fullscreen' },
};

export const Page = {};

export const InkShowsItsNames = {
  tags: testOnly,
  globals: { uiTheme: 'default' },
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    bindInkNames(canvasElement);
    const names = ['indigo', 'cyan', 'teal', 'green', 'sand', 'rose'].map(
      (name) => `Its name in ink: ${name}`,
    );
    await waitFor(() => expect(namesIn(canvasElement)).toEqual(names));
  },
};

const codesOf = (theme: 'ink' | 'classic'): string =>
  `Light ${tokenValue('seal', look(theme, 'light'))}, dark ${tokenValue('seal', look(theme, 'dark'))}`;

const showsBothCodes = async (canvasElement: HTMLElement, theme: 'ink' | 'classic') => {
  stopComponentScripts();
  bindBothModes(canvasElement);
  await waitFor(() =>
    expect(within(canvasElement).getAllByText(codesOf(theme)).length).toBeGreaterThan(0),
  );
};

export const EachColourShowsItsLightAndItsDarkCode = {
  tags: testOnly,
  globals: { uiTheme: 'default' },
  play: async ({ canvasElement }: Play) => showsBothCodes(canvasElement, 'ink'),
};

export const TheCodesFollowTheTheme = {
  tags: testOnly,
  globals: { uiTheme: 'classic' },
  play: async ({ canvasElement }: Play) => showsBothCodes(canvasElement, 'classic'),
};

export const ClassicShowsNoInkName = {
  tags: testOnly,
  globals: { uiTheme: 'classic' },
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    bindInkNames(canvasElement);
    await expect(within(canvasElement).getAllByText('Series 5').length).toBeGreaterThan(0);
    await waitFor(() => expect(namesIn(canvasElement)).toEqual([]));
  },
};
