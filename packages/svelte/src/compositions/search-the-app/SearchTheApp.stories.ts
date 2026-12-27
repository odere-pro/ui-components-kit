import { searchWindow, toastMessages } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import SearchTheApp from './SearchTheApp.svelte';
import { bindSearchTheApp } from './search-the-app.ts';

const keys = () =>
  /mac|iphone|ipad/i.test(navigator.platform) ? '{Meta>}k{/Meta}' : '{Control>}k{/Control}';

const start = async (canvas: HTMLElement) => {
  await startExample(
    canvas,
    searchWindow.bindSearchDialogs,
    toastMessages.bindToasts,
    bindSearchTheApp,
  );
  return within(canvas);
};

const opened = async (canvas: HTMLElement) => {
  await userEvent.keyboard(keys());
  const layer = within(canvas).getByRole('dialog', { name: 'Search the app' });
  await settled(layer);
  return { layer, inLayer: within(layer) };
};

const searched = async (layer: HTMLElement, text: string) => {
  await userEvent.type(within(layer).getByRole('combobox'), text);
  await waitFor(() => expect(within(layer).getByRole('status')).toHaveTextContent('Results: 1'));
};

export default {
  title: 'Compositions/Overlays/Examples/Search the app',
  id: 'components-search-the-app',
  component: SearchTheApp,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Press Cmd+K on a Mac and Ctrl+K elsewhere. Storybook uses the same keys for its own search. Click in the canvas first, so that it has the focus, or open the story alone in a new tab.',
      },
    },
  },
  beforeEach: keepPage,
};

export const Default = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Search the app' })).toBeVisible();
    await expect(canvas.queryByRole('dialog')).toBeNull();
  },
};

export const Open = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const { inLayer } = await opened(canvasElement);
    await userEvent.type(inLayer.getByRole('combobox'), 'malmo');
    await expect(inLayer.getAllByRole('option')).toHaveLength(2);
    await expect(inLayer.getByRole('combobox')).toHaveAttribute(
      'aria-activedescendant',
      inLayer.getByRole('option', { name: /Order 1040/ }).id,
    );
  },
};

export const GoesToAStore = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const { layer, inLayer } = await opened(canvasElement);
    await userEvent.click(inLayer.getByRole('button', { name: 'Stores' }));
    await searched(layer, 'upp');
    await userEvent.keyboard('{Enter}');
    await expect(layer).not.toBeVisible();
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Uppsala' })).toHaveFocus());
    canvas.getByRole('button', { name: 'Search the app' }).focus();
    await opened(canvasElement);
    await userEvent.keyboard('{Enter}');
    await expect(layer).not.toBeVisible();
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Uppsala' })).toHaveFocus());
  },
};

export const StartsAnAction = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const { layer } = await opened(canvasElement);
    await searched(layer, 'less');
    await userEvent.keyboard('{Enter}');
    await expect(canvas.queryByText('Closed this week')).not.toBeVisible();
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent('The cards show less'),
    );
    await expect(canvas.getByRole('button', { name: 'Search the app' })).toBeVisible();
  },
};
