import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import BudgetChart from './BudgetChart.svelte';
import { rows, steps } from './data.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas);
  return within(canvas);
};

export default {
  title: 'Compositions/Data/Examples/Budget chart',
  id: 'components-budget-chart',
  component: BudgetChart,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByText('Meets the target')).toBeVisible();
    const chart = firstOf<HTMLTableElement>(canvasElement, '.ui-bar-chart table');
    for (const { label, value } of steps)
      await expect(
        within(chart).getByRole('row', { name: new RegExp(`^${label}`) }),
      ).toHaveTextContent(`${String(value)} ms`);
    const table = canvas.getByRole('table', { name: /^Budget of each step/ });
    await expect(within(table).getAllByRole('row')).toHaveLength(rows.length + 2);
    await expect(within(table).getAllByRole('row').at(-1)).toHaveTextContent(/420\sms84%$/);
  },
};

export const OverTheTarget = {
  args: { measured: 610 },
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByText('Over the target')).toBeVisible();
    await expect(firstOf(canvasElement, '.ui-bar-chart table')).toHaveTextContent('610 ms');
  },
};
