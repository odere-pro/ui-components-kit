import {
  appNavList,
  emptyStart,
  errorRetry,
  toastMessages,
} from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { answerAfter, heldAnswer } from '../../compositions/shared/fake-server.ts';
import {
  isUnderBadge,
  keepPage,
  startExample,
  toastSays,
  type Play,
} from '../../compositions/shared/story.ts';
import { hrefOf } from '../shared/app.ts';
import Overview from './Overview.tsx';
import { overview } from './overview-script.ts';

const start = async (canvas: HTMLElement, answer = answerAfter(1)) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    emptyStart.bindEmptyStates,
    errorRetry.bindErrorNotes,
    toastMessages.bindToasts,
    overview(answer),
  );
  return within(canvas);
};

export default {
  title: 'Examples/Overview',
  id: 'examples-overview',
  component: Overview,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByText('16 last week')).toBeVisible();
    await expect(canvas.getByText('64 the 4 weeks before')).not.toBeVisible();
    const table = canvas.getByRole('table', { name: 'Late orders' });
    await expect(within(table).getAllByRole('row')).toHaveLength(4);
    await isUnderBadge(canvas.getByText(/^Box M is out of stock in Lund/));
  },
};

export const LastFourWeeks = {
  name: 'Last 4 weeks',
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await userEvent.selectOptions(canvas.getByLabelText('Period'), 'Last 4 weeks');
    await expect(canvas.getByText('64 the 4 weeks before')).toBeVisible();
    await expect(canvas.getByText('16 last week')).not.toBeVisible();
  },
};

export const AgentHelps = {
  name: 'The agent helps',
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Move 12 boxes' }));
    await toastSays(canvasElement, '12 boxes are on the way from Malmö');
    await expect(canvas.getByRole('heading', { name: 'Late orders' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(canvas.getByRole('button', { name: 'Move 12 boxes' })).toHaveFocus();
  },
};

export const FirstDay = {
  args: { state: 'first-day' },
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'No orders yet' })).toBeVisible();
    await expect(canvas.queryByLabelText('Period')).not.toBeVisible();
    const pressed: string[] = [];
    canvas.getByRole('link', { name: 'New delivery' }).addEventListener('click', (event) => {
      event.preventDefault();
      pressed.push((event.currentTarget as HTMLAnchorElement).getAttribute('href') ?? '');
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Plan a delivery' }));
    await expect(pressed).toEqual([hrefOf('new-delivery')]);
    (document.activeElement as HTMLElement).blur();
  },
};

export const NoAnswer = {
  args: { state: 'no-answer' },
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByText(/did not answer/)).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Try again' })).toBeVisible();
  },
};

export const ReadsAgain = {
  args: { state: 'no-answer' },
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const canvas = await start(canvasElement, answer);
    const retry = canvas.getByRole('button', { name: 'Try again' });
    await userEvent.click(retry);
    await expect(retry).toBeDisabled();
    send();
    await waitFor(() => expect(canvas.getByLabelText('Period')).toBeVisible());
    await expect(canvas.getByRole('heading', { name: 'Overview' })).toHaveFocus();
  },
};
