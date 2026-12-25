import { reviewFlow, summary, taskReview } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import AgentsPage from './AgentsPage.svelte';
import { bindCases } from './case.ts';
import { bindAgentParts } from './review.ts';

type Play = { canvasElement: HTMLElement };

const start = (canvasElement: HTMLElement) => {
  stopComponentScripts();
  bindCases(canvasElement);
  const root = canvasElement.querySelector<HTMLElement>('[data-agent-case]');
  if (root === null) throw new Error('The page has no case');
  const page = within(root);
  const press = (name: string | RegExp) => userEvent.click(page.getByRole('button', { name }));
  return { root, page, press };
};

const stepIs = (page: ReturnType<typeof within>, number: number) =>
  expect(page.getByText(`Step ${String(number)} of 10`)).toBeVisible();

const isOff = async (button: HTMLElement, off: boolean) => {
  await expect(button).toHaveAttribute('aria-disabled', String(off));
  await expect(button).toBeEnabled();
};

const field = (page: ReturnType<typeof within>) =>
  page.getByRole('textbox', { name: 'Message to the agent' });

export default {
  title: 'Guide/09 Agents',
  component: AgentsPage,
  parameters: { layout: 'fullscreen' },
};

export const Page = {};

export const NextStepPlaysTheCase = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { page, press } = start(canvasElement);
    await stepIs(page, 1);
    await expect(field(page)).toHaveValue(
      'The weekly report counts closed orders too. Count only the open orders.',
    );
    await press('Next step');
    await stepIs(page, 2);
    await expect(page.getByText('agent-2 reads the report')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next step' })).toHaveFocus();
    for (const number of [3, 4, 5, 6]) {
      await press('Next step');
      await stepIs(page, number);
    }
    await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
    for (const number of [7, 8]) {
      await press('Next step');
      await stepIs(page, number);
    }
    await expect(page.queryByRole('button', { name: 'Try again' })).toBeNull();
    await press('Next step');
    await expect(page.getAllByText('Applied')[0]).toBeVisible();
    await press('Next step');
    await stepIs(page, 10);
    const next = page.getByRole('button', { name: 'Next step' });
    await expect(next).toHaveFocus();
    await isOff(next, true);
    await userEvent.keyboard('{Enter}');
    await stepIs(page, 10);
    await press('Play');
    await stepIs(page, 10);
    await expect(page.getByRole('button', { name: 'Play' })).toHaveFocus();
    await expect(page.getAllByRole('status')[0]?.innerText).toBe(
      'Step 10 of 10\n\nThe case closes',
    );
    await expect(page.queryByRole('list', { name: '5 steps' })).toBeNull();
    await press(/^1 min 1 s.+ Steps$/);
    await expect(page.getByRole('list', { name: '5 steps' })).toBeVisible();
    await press('Start again');
    await stepIs(page, 1);
    await expect(page.getByText('The chat is empty. Write a task to start.')).toBeVisible();
  },
};

export const TheUserPlaysTheCase = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { page, press } = start(canvasElement);
    await userEvent.clear(field(page));
    await userEvent.type(field(page), 'Leave out <b>closed</b> orders{Enter}');
    await stepIs(page, 2);
    await expect(page.getByText('Leave out <b>closed</b> orders')).toBeInTheDocument();
    await press('Next step');
    await userEvent.type(field(page), 'One more thing{Enter}');
    await stepIs(page, 3);
    await expect(field(page)).toHaveValue('One more thing');
    await expect(page.getByText(/The agent does not need a message now/)).toBeVisible();
    await userEvent.clear(field(page));
    await press('Next step');
    await press('Send');
    await stepIs(page, 5);
    await press('Next step');
    await press('Try again');
    await stepIs(page, 7);
    await expect(field(page)).toHaveFocus();
    await press('Next step');
    await press('Discard');
    await stepIs(page, 8);
    await expect(page.getAllByText('Discarded')[0]).toBeVisible();
    await isOff(page.getByRole('button', { name: 'Next step' }), true);
    await press('Start again');
    await stepIs(page, 1);
    await isOff(page.getByRole('button', { name: 'Next step' }), false);
  },
};

export const ThePartsAnswer = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    bindAgentParts(canvasElement);
    summary.bindSummaries(canvasElement);
    taskReview.bindTaskCards(canvasElement);
    reviewFlow.bindReviewPanels(canvasElement);
    const page = within(canvasElement);
    const region = { name: 'Count only the open orders' };
    await expect(page.queryByRole('region', region)).toBeNull();
    const words = page.getAllByText('agent-2 writes a title');
    await expect(words[0]).toBeVisible();
    await userEvent.click(page.getByRole('checkbox', { name: 'The agent works' }));
    await expect(
      words.filter((part) => part.checkVisibility({ visibilityProperty: true })),
    ).toEqual([]);
    await expect(canvasElement.querySelector('[data-aura-example] [data-working]')).toBeNull();
    await userEvent.click(page.getByRole('button', { name: 'Open the review' }));
    const panel = page.getByRole('region', region);
    await expect(within(panel).getByRole('heading')).toHaveFocus();
    await userEvent.click(within(panel).getByRole('button', { name: /src\/report\.test\.ts/ }));
    await expect(within(panel).getByText(/expect\(total\(week\)\)/)).toBeVisible();
    await expect(page.queryByRole('list', { name: '5 steps, example' })).toBeNull();
    await userEvent.click(page.getByRole('button', { name: /Steps, example/ }));
    await expect(page.getByRole('list', { name: '5 steps, example' })).toBeVisible();
  },
};
