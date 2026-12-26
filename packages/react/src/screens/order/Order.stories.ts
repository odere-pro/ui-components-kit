import { appNavList, aura, emptyStart, toastMessages } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { answerAfter, heldAnswer } from '../../compositions/shared/fake-server.ts';
import { keepPage, startExample, type Play } from '../../compositions/shared/story.ts';
import { hrefOf } from '../shared/app.ts';
import Order from './Order.tsx';
import { orderPage } from './order-script.ts';

const start = async (canvas: HTMLElement, answer = answerAfter(1)) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    aura.bindAgentAuras,
    emptyStart.bindEmptyStates,
    toastMessages.bindToasts,
    orderPage(answer),
  );
  return within(canvas);
};

const take = async (canvas: HTMLElement) => {
  const { answer, send } = heldAnswer();
  const page = await start(canvas, answer);
  await userEvent.click(page.getByRole('button', { name: 'Move 12 boxes' }));
  return { page, send };
};

const taken = async (canvas: HTMLElement) => {
  const { page, send } = await take(canvas);
  send();
  await waitFor(() =>
    expect(page.getByRole('heading', { name: '12 boxes are on the way' })).toHaveFocus(),
  );
  await waitFor(() => expect(page.getByText('12 boxes are on the way from Malmö')).toBeVisible());
  await settled(firstOf(canvas, '.ui-toast'));
  return page;
};

export default {
  title: 'Examples/Order',
  id: 'examples-order',
  component: Order,
  args: { number: '2178' },
  argTypes: { number: { control: 'text', description: 'The number of the order' } },
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement, args }: Play & { args: { number: string } }) => {
    const canvas = await start(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: `Order ${args.number}`, level: 1 }),
    ).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Back to the orders' })).toHaveAttribute(
      'href',
      hrefOf('orders'),
    );
  },
};

export const AgentWorks = {
  name: 'The agent works',
  play: async ({ canvasElement }: Play) => {
    const { page } = await take(canvasElement);
    await expect(page.getByRole('row', { name: /^Total/ })).toHaveTextContent('748');
    await expect(page.getByText('Packed. Waits for box M')).toBeVisible();
    await expect(page.getByText('Box M sent from Malmö')).not.toBeVisible();
    await expect(firstOf(canvasElement, '[data-work]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Move 12 boxes' })).toHaveFocus();
    await expect(page.getByRole('button', { name: 'Not now' })).toBeDisabled();
    await expect(page.getByText('Late')).toBeVisible();
  },
};

export const BoxOnTheWay = {
  name: 'The box is on the way',
  play: async ({ canvasElement }: Play) => {
    const canvas = await taken(canvasElement);
    await expect(canvas.getByText('Packing')).toBeVisible();
    await expect(canvas.getByText('Late')).not.toBeVisible();
    await expect(canvas.getByText('Box M sent from Malmö')).toBeVisible();
  },
};

export const Undone = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await taken(canvasElement);
    const move = canvas.getByRole('button', { name: 'Move 12 boxes', hidden: true });
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(move).toHaveFocus();
    await expect(canvas.getByText('Late')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Not now' }));
    await expect(canvas.getByRole('heading', { name: 'The proposal waits' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Show the proposal' }));
    await expect(canvas.getByRole('button', { name: 'Not now' })).toHaveFocus();
    await expect(canvas.queryByRole('button', { name: 'Undo' })).toBeNull();
  },
};

export const NoteSaved = {
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const canvas = await start(canvasElement, answer);
    await userEvent.type(canvas.getByLabelText('Note for the team'), 'Pack this order first.');
    await userEvent.click(canvas.getByRole('button', { name: 'Save the note' }));
    await expect(canvas.getByText('The app saves the note')).toBeVisible();
    send();
    await waitFor(() => expect(canvas.getByText('The note is saved')).toBeVisible());
    await expect(canvas.getByRole('button', { name: 'Save the note' })).toHaveFocus();
  },
};

export const PackedAndSent = {
  args: { number: '2184' },
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.queryByText('Take box M from Malmö')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Start packing' }));
    await expect(canvas.getByText('Packing')).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'The van comes today' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Mark as sent' }));
    await expect(canvas.getByText('Sent')).toBeVisible();
    await waitFor(() => expect(canvas.getByText('Order 2184 is marked as sent')).toBeVisible());
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(canvas.getByText('Packing')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Mark as sent' })).toHaveFocus();
  },
};

export const SentOrder = {
  args: { number: '2177' },
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByText('Sent')).toBeVisible();
    await expect(canvas.getByRole('row', { name: /^Winter coat/ })).toHaveTextContent('580');
    await expect(within(canvas.getByRole('article')).queryByRole('button')).toBeNull();
    await expect(canvas.queryByText(/^The customer,/)).toBeNull();
  },
};

export const NoSuchOrder = {
  args: { number: '3000' },
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'There is no order 3000' })).toBeVisible();
    const pressed: string[] = [];
    canvas.getByRole('link', { name: 'Back to the orders' }).addEventListener('click', (event) => {
      event.preventDefault();
      pressed.push((event.currentTarget as HTMLAnchorElement).getAttribute('href') ?? '');
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Show all orders' }));
    await expect(pressed).toEqual([hrefOf('orders')]);
  },
};
