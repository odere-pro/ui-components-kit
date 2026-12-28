import { frame, searchDialog, searchWindow } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  keepSides,
  startSideControls,
} from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import SearchPlace from './SearchPlace.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = searchDialog;
const shortcut = () =>
  /mac|iphone|ipad/i.test(navigator.platform) ? '{Meta>}k{/Meta}' : '{Control>}k{/Control}';

const start = (canvas: HTMLElement) => {
  stopComponentScripts();
  canvas.style.inlineSize = '1440px';
  startSideControls(canvas);
  searchWindow.bindSearchDialogs(canvas);
  return firstOf<HTMLDialogElement>(canvas, 'dialog');
};

export default {
  title: 'Compositions/Overlays/SearchDialog (command palette)/In a page',
  id: 'components-searchdialog-in-a-page',
  component: SearchPlace,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepSides,
};

export const SlashKey = {
  args: { ...fixtures.slashKey, frame: frame.fixtures.leftOnly },
  play: async ({ canvasElement }: Play) => {
    const layer = start(canvasElement);
    const field = within(canvasElement).getByRole('textbox', { name: 'Name of the store' });
    await userEvent.type(field, 'a/b');
    await expect(field).toHaveValue('a/b');
    await expect(layer.open).toBe(false);
    field.blur();
    await userEvent.keyboard('/');
    await settled(layer);
    const input = within(layer).getByRole('combobox');
    await expect(input).toHaveFocus();
    await expect(input).toHaveValue('');
  },
};

export const OmitButton = {
  args: { ...fixtures.omitButton, frame: frame.fixtures.sideControls },
  play: async ({ canvasElement }: Play) => {
    const layer = start(canvasElement);
    const root = firstOf<HTMLElement>(canvasElement, '[data-ui-search-dialog]');
    await expect(root.querySelector(':scope > button')).toBeNull();
    const [inLeft, inMain] = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-ui-search-open]'),
    ];
    if (!inLeft || !inMain) throw new Error('The page has no 2 Buttons for the search');
    await userEvent.click(inLeft);
    await settled(layer);
    await userEvent.keyboard(shortcut());
    await expect(inLeft).toHaveFocus();
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Site' }));
    await expect(inLeft).not.toBeVisible();
    await userEvent.keyboard(shortcut());
    await settled(layer);
    await expect(layer.matches(':modal')).toBe(true);
    await userEvent.keyboard(shortcut());
    await userEvent.click(inMain);
    await settled(layer);
    await expect(within(layer).getByRole('combobox')).toHaveFocus();
    await userEvent.keyboard(shortcut());
    await expect(layer.open).toBe(false);
    await expect(inMain).toHaveFocus();
  },
};
