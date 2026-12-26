import { appNavList, compose, previewDecisions, summary } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { answerAfter, heldAnswer } from '../../compositions/shared/fake-server.ts';
import { keepPage, startExample, type Play } from '../../compositions/shared/story.ts';
import Assistant from './Assistant.tsx';
import { assistant } from './assistant-script.ts';

const start = async (canvas: HTMLElement, answer = answerAfter(2)) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    compose.bindComposers,
    previewDecisions.bindChangePreviews,
    summary.bindSummaries,
    assistant(answer),
  );
  const page = within(canvas);
  return {
    page,
    chat: within(page.getByRole('log', { name: 'Messages' })),
    field: page.getByRole('textbox', { name: 'Message to agent-2' }),
  };
};

const failFirst = (answer: () => Promise<void>) => {
  let asked = false;
  return (): Promise<void> => {
    if (asked) return answer();
    asked = true;
    return Promise.reject(new Error('no answer'));
  };
};

export default {
  title: 'Examples/Assistant',
  id: 'examples-assistant',
  component: Assistant,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const { page, chat } = await start(canvasElement);
    await expect(within(chat.getByRole('table')).getAllByRole('row')).toHaveLength(4);
    await expect(page.getByRole('button', { name: 'Apply' })).toBeVisible();
    const line = chat.getByRole('button', { name: /^6 s/ });
    await userEvent.click(line);
    await expect(chat.getByRole('list', { name: '3 steps' })).toBeVisible();
    await userEvent.click(line);
    await expect(chat.queryByRole('list', { name: '3 steps' })).toBeNull();
    line.blur();
    const log = page.getByRole('log', { name: 'Messages' });
    log.scrollTop = log.scrollHeight;
  },
};

export const TheAgentWorks = {
  name: 'The agent works',
  play: async ({ canvasElement }: Play) => {
    let held = heldAnswer();
    const { page, chat, field } = await start(canvasElement, () => held.answer());
    await userEvent.type(field, 'When do the boxes arrive?{Enter}');
    await userEvent.click(page.getByRole('button', { name: 'Stop the agent' }));
    await expect(chat.getByText('You stopped agent-2. It changed nothing.')).toBeVisible();
    await expect(page.queryByText('agent-2 reads the orders')).toBeNull();
    await expect(field).toHaveFocus();
    held.send();
    await held.answer();
    await expect(chat.queryByText(/in the store on/)).toBeNull();
    held = heldAnswer();
    await userEvent.type(field, 'When does order 2178 arrive?{Enter}');
    await expect(page.getByText('agent-2 reads the orders')).toBeVisible();
    await expect(chat.getByText('When does order 2178 arrive?')).toBeInTheDocument();
  },
};

export const TheAgentAnswers = {
  name: 'The agent answers',
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const { page, chat, field } = await start(canvasElement, answer);
    await userEvent.type(field, 'Write a message to the customers{Enter}');
    await userEvent.type(field, 'One more{Enter}');
    await expect(field).toHaveValue('One more');
    await expect(chat.queryByText('One more')).toBeNull();
    await userEvent.clear(field);
    send();
    await waitFor(() => expect(chat.getByText(/Your order is late/)).toBeVisible());
    await expect(chat.getAllByText('Written by agent-2')).toHaveLength(3);
    await expect(page.queryByRole('button', { name: 'Stop the agent' })).toBeNull();
    await expect(field).toHaveFocus();
  },
};

export const NoAnswer = {
  name: 'No answer',
  play: async ({ canvasElement }: Play) => {
    const { chat, field } = await start(canvasElement, failFirst(answerAfter(2)));
    await userEvent.type(field, 'When do the boxes arrive?{Enter}');
    await expect(await chat.findByRole('button', { name: 'Try again' })).toBeVisible();
    await expect(field).toHaveFocus();
  },
};

export const TriesAgain = {
  name: 'Tries again',
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const { page, chat, field } = await start(canvasElement, failFirst(answer));
    await userEvent.type(field, 'When do the boxes arrive?{Enter}');
    await userEvent.click(await chat.findByRole('button', { name: 'Try again' }));
    await expect(chat.queryByText(/did not answer/)).toBeNull();
    await expect(field).toHaveFocus();
    await expect(page.getByText('agent-2 reads the orders')).toBeVisible();
    send();
    await waitFor(() => expect(chat.getByText(/in the store on/)).toBeVisible());
    await expect(chat.getAllByText('When do the boxes arrive?')).toHaveLength(1);
  },
};

export const AppliesTheChange = {
  name: 'Applies the change',
  play: async ({ canvasElement }: Play) => {
    const { page, chat } = await start(canvasElement);
    await userEvent.click(page.getByRole('button', { name: 'Apply' }));
    await expect(page.getByRole('heading', { name: 'Move 12 boxes from Malmö' })).toHaveFocus();
    await expect(page.queryByRole('button', { name: 'Apply' })).toBeNull();
    await expect(chat.getByText(/The 12 boxes leave Malmö today/)).toBeVisible();
  },
};
