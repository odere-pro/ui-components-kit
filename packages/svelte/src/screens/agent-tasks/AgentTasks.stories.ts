import {
  appNavList,
  diffDecisions,
  emptyStart,
  errorRetry,
  filters,
  reviewFlow,
  summary,
  taskReview,
  toastMessages,
} from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { answerAfter, heldAnswer } from '../../compositions/shared/fake-server.ts';
import {
  isUnderBadge,
  keepPage,
  startExample,
  toastSays,
  type Play,
} from '../../compositions/shared/story.ts';
import AgentTasks from './AgentTasks.svelte';
import { agentTasks } from './agent-tasks.ts';

const start = async (canvas: HTMLElement, answer = answerAfter(2)) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    diffDecisions.bindInlineDiffs,
    emptyStart.bindEmptyStates,
    errorRetry.bindErrorNotes,
    filters.bindFilterBars,
    reviewFlow.bindReviewPanels,
    summary.bindSummaries,
    taskReview.bindTaskCards,
    toastMessages.bindToasts,
    agentTasks(answer),
  );
  const page = within(canvas);
  const card = (name: string) => within(page.getByRole('article', { name }));
  const press = (name: string | RegExp) => userEvent.click(page.getByRole('button', { name }));
  return { page, card, press };
};

const delivery = 'Show the day of the delivery';
const cart = 'Keep a cart for 30 days';
const photos = 'Make the photos load faster';

export default {
  title: 'Examples/Agent tasks',
  id: 'examples-agent-tasks',
  component: AgentTasks,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const { page, card, press } = await start(canvasElement);
    await expect(page.getAllByRole('article')).toHaveLength(6);
    await expect(card(photos).getByText('agent-5')).toBeVisible();
    await press('Waiting for input 2');
    await expect(page.getAllByRole('article')).toHaveLength(2);
    await expect(page.getByText('2 of 6 tasks')).toBeVisible();
    const all = page.getByRole('button', { name: 'All 6' });
    await userEvent.click(all);
    await expect(page.getAllByRole('article')).toHaveLength(6);
    all.blur();
  },
};

export const OpensAReview = {
  name: 'Opens a review',
  play: async ({ canvasElement }: Play) => {
    const { page, card, press } = await start(canvasElement);
    const open = card(delivery).getByRole('button', { name: 'Open the review' });
    await userEvent.click(open);
    await expect(page.getByRole('heading', { name: delivery })).toHaveFocus();
    await expect(page.queryByRole('article')).toBeNull();
    await press('Back to the tasks');
    await expect(open).toHaveFocus();
    await userEvent.click(open);
    await userEvent.click(page.getAllByRole('button', { name: 'Accept' })[0] ?? open);
    await expect(page.getByText('1 of 2 parts reviewed')).toBeVisible();
  },
};

export const CommitsTheChange = {
  name: 'Commits the change',
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const { page, card, press } = await start(canvasElement, answer);
    await userEvent.click(card(delivery).getByRole('button', { name: 'Open the review' }));
    await userEvent.click(page.getAllByRole('button', { name: 'Accept' })[0] ?? canvasElement);
    await press('Reject');
    await press('Commit');
    await toastSays(canvasElement, '1 part still needs a decision');
    await expect(page.getByText(/export const deliveryDay/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Accept' })).toHaveFocus();
    await press('Accept');
    await press('Commit');
    await expect(page.getByRole('button', { name: 'Commits 2 parts' })).toBeVisible();
    send();
    await toastSays(canvasElement, '2 parts committed to delivery-day');
    await expect(card(delivery).getByText('Done')).toBeVisible();
    await expect(card(delivery).getByRole('button')).toHaveFocus();
    await expect(page.getByRole('button', { name: 'Done 2' })).toBeVisible();
    await expect(page.getByText('2 done today')).toBeVisible();
  },
};

export const AgentAsks = {
  name: 'An agent asks',
  play: async ({ canvasElement }: Play) => {
    const { page, card } = await start(canvasElement);
    await userEvent.click(card(cart).getByRole('button', { name: 'Answer the question' }));
    await expect(page.getByRole('heading', { name: /cart of a guest stay/ })).toBeVisible();
    await isUnderBadge(page.getByText(/^A guest has no account/));
    await expect(page.getByRole('radio', { name: /30 days/ })).toBeChecked();
    await expect(page.getByRole('button', { name: 'Send the answer' })).toBeVisible();
  },
};

export const AgentHasAnError = {
  name: 'An agent has an error',
  play: async ({ canvasElement }: Play) => {
    const { page, card } = await start(canvasElement);
    await userEvent.click(card(photos).getByRole('button', { name: 'See the error' }));
    await expect(page.getByText(/The photo service did not answer/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  },
};

export const AgentsGoOn = {
  name: 'The agents go on',
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const { page, card, press } = await start(canvasElement, answer);
    await userEvent.click(card(cart).getByRole('button', { name: 'Answer the question' }));
    await userEvent.click(page.getByRole('radio', { name: '1 day, as now' }));
    await press('Send the answer');
    await expect(page.getByText('You answered: 1 day, as now')).toBeVisible();
    await expect(page.getByRole('heading', { name: cart })).toHaveFocus();
    await press('Back to the tasks');
    await expect(card(cart).getByText('Working')).toBeVisible();
    await press('Error 1');
    await userEvent.click(card(photos).getByRole('button', { name: 'See the error' }));
    await press('Try again');
    await expect(page.getByRole('heading', { name: photos })).toHaveFocus();
    await expect(page.getByText('Make the last 14 photos')).toBeVisible();
    send();
    await toastSays(canvasElement, 'agent-5 is ready for your review');
    await expect(page.getByRole('button', { name: 'Commit' })).toBeVisible();
    await press('Back to the tasks');
    await expect(card(photos).getByRole('button', { name: 'Open the review' })).toHaveFocus();
    await press('Error 0');
    await press('Show all tasks');
    await expect(page.getByRole('button', { name: 'All 6' })).toHaveFocus();
  },
};
