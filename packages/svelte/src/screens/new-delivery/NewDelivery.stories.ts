import {
  appNavList,
  aura,
  autocompleteList,
  errorLinks,
  multiSelectPanel,
  sliderValue,
  toastMessages,
} from '@odere-pro/ui-components-kit-core';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { answerAfter, heldAnswer } from '../../compositions/shared/fake-server.ts';
import { keepPage, startExample, toastSays, type Play } from '../../compositions/shared/story.ts';
import NewDelivery from './NewDelivery.svelte';
import { steps } from './data.ts';
import { newDelivery } from './new-delivery.ts';

const atOnce = () => Promise.resolve();

const heldAt = (step: number) => {
  const { answer, send } = heldAnswer();
  let asked = 0;
  return { answer: () => ((asked += 1) < step ? atOnce() : answer()), send };
};

const start = async (
  canvas: HTMLElement,
  { agent = answerAfter(1), server = answerAfter(1) } = {},
) => {
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    aura.bindAgentAuras,
    autocompleteList.bindAutocompletes,
    errorLinks.bindErrorSummaries,
    multiSelectPanel.bindMultiSelects,
    sliderValue.bindSliders,
    toastMessages.bindToasts,
    newDelivery({ agent, server }),
  );
  return within(canvas);
};

type Canvas = ReturnType<typeof within>;

const summaryIn = (canvas: Canvas) => canvas.queryByRole('group', { name: /^Error: / });

const press = (canvas: Canvas, name: string) =>
  userEvent.click(canvas.getByRole('button', { name }));

const planText = (canvas: Canvas) =>
  within(canvas.getByRole('table', { name: 'The plan' }))
    .getAllByRole('cell')
    .map(({ textContent }) => textContent);

const fillIn = async (canvas: Canvas) => {
  await userEvent.selectOptions(canvas.getByLabelText('From (required)'), 'Malmö');
  await userEvent.selectOptions(canvas.getByLabelText('To (required)'), 'Lund');
  await fireEvent.input(canvas.getByLabelText('Day (required)'), {
    target: { value: '2026-12-21' },
  });
  await userEvent.type(canvas.getByLabelText('Boxes (required)'), '4');
  await userEvent.type(canvas.getByRole('combobox', { name: 'Item' }), 'box');
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
};

export default {
  title: 'Examples/New delivery',
  id: 'examples-new-delivery',
  component: NewDelivery,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(summaryIn(canvas)).toBeNull();
    await expect(planText(canvas)).toEqual(['Not set', 'Not set', 'Not set', 'Not set']);
  },
};

export const AgentWorks = {
  name: 'The agent fills in the form',
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement, { agent: heldAt(5).answer });
    await press(canvas, 'Let agent-2 fill in the form');
    const item = canvas.getByRole('combobox', { name: 'Item' });
    await waitFor(() => expect(item).toHaveAccessibleDescription('agent-2 writes the item'));
    await expect(canvasElement.querySelectorAll('.ui-agent-aura[data-working]')).toHaveLength(1);
    await expect(item.closest('.ui-agent-aura')).toHaveAttribute('data-working');
    await expect(canvas.getByLabelText('To (required)')).toHaveValue('Uppsala');
    await expect(canvas.getByRole('button', { name: 'Stop agent-2' })).toHaveFocus();
    await expect(canvas.getByRole('button', { name: 'Plan the delivery' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  },
};

export const AgentIsDone = {
  name: 'The agent is done',
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement, { agent: atOnce });
    const status = firstOf<HTMLElement>(canvasElement, '[data-result]');
    await expect(canvas.getAllByRole('status')).toContain(status);
    await expect(status).toBeEmptyDOMElement();
    await press(canvas, 'Let agent-2 fill in the form');
    await waitFor(() => expect(status).toHaveTextContent('agent-2 filled 11 fields'));
    await expect(status).toBeVisible();
    await expect(canvas.getAllByText('Filled by agent-2')).toHaveLength(steps.length);
    await expect(planText(canvas)).toEqual([
      'Malmö',
      'Uppsala',
      'Saturday 2026-12-19',
      '7 of 16 that fit',
    ]);
  },
};

export const StopsAndPutsBack = {
  name: 'The user stops the agent and puts back the old values',
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement, { agent: heldAt(4).answer });
    const [from, to, day, time] = ['From', 'To', 'Day', 'Time'].map((name) =>
      canvas.getByLabelText(`${name} (required)`),
    ) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement];
    await userEvent.selectOptions(from, 'Lund');
    await press(canvas, 'Let agent-2 fill in the form');
    await waitFor(() => expect(time).toHaveAccessibleDescription('agent-2 picks the time'));
    await press(canvas, 'Stop agent-2');
    await waitFor(() =>
      expect(canvas.getByText('You stopped agent-2. It filled 3 fields.')).toBeVisible(),
    );
    await expect(canvasElement.querySelector('.ui-agent-aura[data-working]')).toBeNull();
    await expect(time).toHaveValue('08:00');
    await expect(canvas.getByRole('button', { name: 'Put back my values' })).toHaveFocus();
    await expect(to).toHaveAccessibleDescription('Filled by agent-2 The trip ends here');
    await userEvent.selectOptions(to, 'Umeå');
    await expect(to).toHaveAccessibleDescription('The trip ends here');
    await press(canvas, 'Put back my values');
    await expect(from).toHaveValue('Lund');
    await expect(to).toHaveValue('Umeå');
    await expect(day).toHaveValue('');
    await expect(canvas.queryByText('Filled by agent-2')).toBeNull();
    await expect(
      canvas.getByRole('button', { name: 'Let agent-2 fill in the form' }),
    ).toHaveFocus();
  },
};

export const Invalid = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await fillIn(canvas);
    await userEvent.selectOptions(canvas.getByLabelText('To (required)'), 'Malmö');
    await userEvent.click(canvas.getByLabelText('Cold goods'));
    await press(canvas, 'Plan the delivery');
    const summary = canvas.getByRole('group', { name: 'Error: 2 fields need a change' });
    await waitFor(() => expect(summary).toHaveFocus());
    await expect(canvas.getByLabelText('To (required)')).toHaveAccessibleDescription(
      'Invalid. Choose a store that is not Malmö. The trip ends here',
    );
    await userEvent.click(
      within(summary).getByRole('link', {
        name: 'Kind of van: Cold goods need the cold van. Choose that van.',
      }),
    );
    await expect(canvas.getByLabelText('Small van, 12 boxes')).toHaveFocus();
  },
};

export const Sent = {
  play: async ({ canvasElement }: Play) => {
    const { answer, send } = heldAnswer();
    const canvas = await start(canvasElement, { server: answer });
    await fillIn(canvas);
    await expect(canvas.getByRole('combobox', { name: 'Item' })).toHaveValue('Box M');
    await expect(summaryIn(canvas)).toBeNull();
    await press(canvas, 'Plan the delivery');
    await expect(canvas.getByRole('button', { name: 'Planning' })).toHaveFocus();
    await expect(canvas.getByText('The app plans the delivery')).toBeVisible();
    send();
    await toastSays(canvasElement, 'The van leaves Malmö for Lund on 2026-12-21 at 08:00');
    await expect(canvas.getByRole('heading', { name: 'New delivery' })).toHaveFocus();
    await expect(canvas.getByLabelText('From (required)')).toHaveValue('');
  },
};
