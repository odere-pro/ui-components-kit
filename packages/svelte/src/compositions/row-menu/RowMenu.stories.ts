import { menuList, toastMessages } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import RowMenu from './RowMenu.svelte';
import { bindRowMenu } from './row-menu.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas, menuList.bindMenus, toastMessages.bindToasts, bindRowMenu);
  return within(canvas);
};

const rowOf = (canvas: HTMLElement, number: string) =>
  within(canvas).getByRole('row', { name: new RegExp(`^${number}`) });

const triggerOf = (canvas: HTMLElement, number: string) =>
  within(canvas).getByRole('button', { name: `Actions of order ${number}` });

const opened = async (canvas: HTMLElement, number: string) => {
  await userEvent.click(triggerOf(canvas, number));
  const list = within(canvas).getByRole('menu', { name: `Actions of order ${number}` });
  await settled(list);
  return within(list);
};

const orderOf = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll<HTMLElement>('tr[data-order]')].map((row) => row.dataset.order);

export default {
  title: 'Compositions/Overlays/Examples/Row menu',
  id: 'components-row-menu',
  component: RowMenu,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const trigger = triggerOf(canvasElement, '1040');
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    const list = within(canvasElement).getByRole('menu');
    await settled(list);
    await expect(list).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
    await expect(within(canvasElement).queryByRole('menu')).toBeNull();
    for (const row of canvasElement.querySelectorAll('tr[data-order]'))
      await expect(row.getBoundingClientRect().height).toBe(55);
  },
};

export const Open = {
  play: async ({ canvasElement }: Play) => {
    await start(canvasElement);
    const menu = await opened(canvasElement, '1041');
    await expect(menu.getByRole('menuitem', { name: 'Mark as sent' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  },
};

export const Changed = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const menu = await opened(canvasElement, '1040');
    await userEvent.click(menu.getByRole('menuitem', { name: 'Mark as sent' }));
    await expect(within(rowOf(canvasElement, '1040')).getByText('Sent')).toBeVisible();
    await expect(triggerOf(canvasElement, '1040')).toHaveFocus();
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent('Order 1040 is marked as sent'),
    );
    await settled(firstOf(canvasElement, '.ui-toast'));
  },
};

export const Undone = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const before = orderOf(canvasElement);
    triggerOf(canvasElement, '1039').focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    await expect(orderOf(canvasElement)[0]).toBe('1039');
    await expect(triggerOf(canvasElement, '1039')).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(orderOf(canvasElement)).toEqual(before);
    await userEvent.click((await opened(canvasElement, '1039')).getByText('Cancel the order'));
    await expect(within(rowOf(canvasElement, '1039')).getByText('Cancelled')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(within(rowOf(canvasElement, '1039')).getByText('Waiting')).toBeVisible();
  },
};
