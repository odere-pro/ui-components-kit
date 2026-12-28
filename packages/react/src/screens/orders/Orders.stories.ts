import {
  appNavList,
  dialogOpening,
  emptyStart,
  menuList,
  popoverPanel,
  toastMessages,
} from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, toastSays, type Play } from '../../compositions/shared/story.ts';
import { orderHref } from '../shared/app.ts';
import Orders from './Orders.tsx';
import { bindOrders } from './orders-script.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    dialogOpening.bindDialogs,
    emptyStart.bindEmptyStates,
    menuList.bindMenus,
    popoverPanel.bindPopovers,
    toastMessages.bindToasts,
    bindOrders,
  );
  return within(canvas);
};

const countOf = (canvas: HTMLElement) => firstOf(canvas, '[data-count]');

const numbers = (canvas: HTMLElement) =>
  within(canvas)
    .queryAllByRole('rowheader')
    .map((cell) => cell.textContent);

const rowOf = (canvas: HTMLElement, number: string) =>
  within(firstOf(canvas, `tr[data-order="${number}"]`));

const triggerOf = (canvas: HTMLElement, number: string) =>
  within(canvas).getByRole('button', { name: `Actions of order ${number}` });

const pick = async (canvas: HTMLElement, number: string, entry: string) => {
  await userEvent.click(triggerOf(canvas, number));
  const menu = within(canvas).getByRole('menu', { name: `Actions of order ${number}` });
  await settled(menu);
  await userEvent.click(within(menu).getByRole('menuitem', { name: entry }));
};

const filterLate = async (canvas: HTMLElement) => {
  await userEvent.click(within(canvas).getByRole('button', { name: 'Filter' }));
  const panel = within(canvas).getByRole('dialog', { name: 'Filter' });
  await settled(panel);
  await userEvent.click(within(panel).getByLabelText('Late'));
};

const undo = (canvas: HTMLElement) =>
  userEvent.click(within(canvas).getByRole('button', { name: 'Undo' }));

export default {
  title: 'Examples/Orders',
  id: 'examples-orders',
  component: Orders,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(countOf(canvasElement)).toHaveTextContent('18 orders');
    await expect(numbers(canvasElement)).toHaveLength(18);
    for (const number of ['2184', '2178'])
      await expect(canvas.getByRole('link', { name: number })).toHaveAttribute(
        'href',
        orderHref(number),
      );
    await expect(canvas.getByLabelText('Choose order 2179')).toBeDisabled();
    for (const row of canvasElement.querySelectorAll('tr[data-order]'))
      await expect(row.getBoundingClientRect().height).toBe(55);
  },
};

export const LateOrders = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await filterLate(canvasElement);
    await expect(numbers(canvasElement)).toEqual(['2178', '2175', '2172']);
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByRole('button', { name: 'Filter' })).toHaveFocus();
    await expect(countOf(canvasElement)).toHaveTextContent('3 of 18 orders: Late');
    const all = canvas.getByLabelText('Choose all shown orders');
    await userEvent.click(canvas.getByLabelText('Choose order 2178'));
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    await expect(all).toBeChecked();
    await expect(all).not.toBePartiallyChecked();
    await expect(countOf(canvasElement)).toHaveTextContent('3 of 18 orders: Late. 3 chosen');
    await expect(canvas.getByRole('button', { name: 'Mark as sent' })).toBeVisible();
  },
};

export const MarkedAsSent = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const send = canvas.getByRole('button', { name: 'Mark as sent', hidden: true });
    await expect(send).not.toBeVisible();
    await userEvent.click(canvas.getByLabelText('Choose order 2184'));
    await userEvent.click(canvas.getByLabelText('Choose order 2181'));
    await userEvent.click(send);
    await expect(rowOf(canvasElement, '2184').getByText('Sent')).toBeVisible();
    await expect(rowOf(canvasElement, '2181').getByText('Sent')).toBeVisible();
    await expect(send).not.toBeVisible();
    await expect(triggerOf(canvasElement, '2184')).toHaveFocus();
    await toastSays(canvasElement, '2 orders are marked as sent');
    await undo(canvasElement);
    await expect(rowOf(canvasElement, '2184').getByText('New')).toBeVisible();
    await expect(countOf(canvasElement)).toHaveTextContent('18 orders. 2 chosen');
    await expect(canvas.getByLabelText('Choose all shown orders')).toBePartiallyChecked();
    await userEvent.click(canvas.getByRole('button', { name: 'Clear the choice' }));
    await expect(canvas.getByLabelText('Choose order 2184')).toHaveFocus();
    await expect(send).not.toBeVisible();
  },
};

export const AsksBeforeCancel = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await pick(canvasElement, '2182', 'Cancel the order');
    const dialog = canvas.getByRole('dialog', { name: 'Cancel order 2182?' });
    await settled(dialog);
    await userEvent.click(within(dialog).getByRole('button', { name: 'Keep the order' }));
    await expect(triggerOf(canvasElement, '2182')).toHaveFocus();
    await expect(rowOf(canvasElement, '2182').getByText('Packing')).toBeVisible();
    await pick(canvasElement, '2182', 'Cancel the order');
    await settled(dialog);
    await expect(dialog).toBeVisible();
  },
};

export const Cancelled = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await pick(canvasElement, '2182', 'Cancel the order');
    const dialog = canvas.getByRole('dialog', { name: 'Cancel order 2182?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel the order' }));
    await toastSays(canvasElement, 'Order 2182 is cancelled');
    await expect(triggerOf(canvasElement, '2182')).toHaveFocus();
    await expect(rowOf(canvasElement, '2182').getByText('Cancelled')).toBeVisible();
    await undo(canvasElement);
    await expect(rowOf(canvasElement, '2182').getByText('Packing')).toBeVisible();
    await expect(triggerOf(canvasElement, '2182')).toHaveFocus();
    await pick(canvasElement, '2184', 'Start packing');
    await expect(rowOf(canvasElement, '2184').getByText('Packing')).toBeVisible();
    await toastSays(canvasElement, 'Order 2184 is in packing');
  },
};

export const NothingFits = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const query = canvas.getByLabelText('Find an order or a store');
    await userEvent.type(query, 'malmo');
    await expect(numbers(canvasElement)).toEqual(['2182', '2176', '2170']);
    await filterLate(canvasElement);
    await userEvent.keyboard('{Escape}');
    const back = canvas.getByRole('button', { name: 'Show all orders' });
    await userEvent.click(back);
    await expect(query).toHaveFocus();
    await expect(numbers(canvasElement)).toHaveLength(18);
    await userEvent.type(query, '3000');
    await expect(back).toBeVisible();
    await expect(countOf(canvasElement)).toHaveTextContent('0 of 18 orders: “3000”');
  },
};
