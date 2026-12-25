import { previewDecisions } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import { bindApps, SHOW } from './app-view.ts';
import ScreenStory from './ScreenStory.svelte';

type Play = { canvasElement: HTMLElement };

const testOnly = ['!dev', 'visual-none'];
const app = { screen: 'app' };

const bound = (canvas: HTMLElement) => {
  stopComponentScripts();
  bindApps(canvas);
  previewDecisions.bindChangePreviews(canvas);
  const page = within(canvas);
  return {
    root: firstOf<HTMLElement>(canvas, '[data-guide-app]'),
    stop: () => page.queryByRole('button', { name: 'Stop the agent' }),
    apply: () => page.queryByRole('button', { name: 'Apply' }),
    box: () => page.getByRole('textbox', { name: 'Reply to the agent' }),
    send: () => page.getByRole('button', { name: 'Send' }),
    states: () =>
      page
        .getAllByRole('table')
        .flatMap((table) => [...table.querySelectorAll('.ui-agent-state')])
        .map((state) => state.textContent?.trim()),
  };
};

type Screen = ReturnType<typeof bound>;

const works = async ({ stop, apply, states }: Screen) => {
  await waitFor(() => expect(stop()).toBeVisible());
  await expect(apply()).toBeNull();
  await expect(states()).toEqual(['Working', 'Done', 'Error', 'Done']);
};

const waits = async ({ stop, apply, states }: Screen) => {
  await waitFor(() => expect(apply()).toBeVisible());
  await expect(stop()).toBeNull();
  await expect(states()).toEqual(['Waiting for input', 'Done', 'Error', 'Done']);
};

export default {
  title: 'Guide/02 Layout/Screens',
  component: ScreenStory,
  parameters: { layout: 'fullscreen' },
};

export const AppScreen = { args: app };

export const DocumentScreen = { args: { screen: 'document' } };

export const TheUserStopsAndSends = {
  args: app,
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    const screen = bound(canvasElement);
    await works(screen);
    await userEvent.click(screen.stop() ?? canvasElement);
    await waits(screen);
    await userEvent.type(screen.box(), 'Move the pictures too.');
    await userEvent.click(screen.send());
    await works(screen);
    await expect(within(canvasElement).getByText('Move the pictures too.')).toBeVisible();
  },
};

export const TheSwitchOfThePageShowsAView = {
  args: app,
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    const screen = bound(canvasElement);
    for (const [view, isShown] of [
      ['waits', waits],
      ['works', works],
    ] as const) {
      screen.root.dataset.guideApp = view;
      screen.root.dispatchEvent(new Event(SHOW));
      await isShown(screen);
    }
  },
};
