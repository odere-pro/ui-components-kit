import { createRequire } from 'node:module';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { AgentStateProps } from '@odere-pro/ui-components-kit-core';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

const agentStateStyle = createRequire(import.meta.url).resolve(
  '@odere-pro/ui-components-kit-css/components/agent-state.css',
);

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('an agent part that a script and the props of the app change', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.tsx'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => {
    faults.length = 0;
  });

  const show = (name: changesPage.PartName) =>
    page.evaluate((part) => (window as unknown as ChangesWindow).testPage.show(part), name);
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );
  const setState = (value: AgentStateProps) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.setAgentState(given),
      value,
    );
  const texts = () => page.locator('.ui-agent-state > span:not([aria-hidden]):visible');
  const words = async () => (await page.locator('.ui-agent-state').innerText()).trim();

  it('an AgentState follows its props again after a call of a script', async () => {
    await show('AgentState');
    await page.addStyleTag({ path: agentStateStyle });
    await setState({ state: 'error', label: 'Stopped' });
    expect(await words()).toBe('Stopped');
    expect(await page.locator('.ui-agent-state > svg:visible').count()).toBe(1);
    expect(await texts().count()).toBe(1);
    await change({ state: 'done', label: 'Done', step: undefined });
    expect(await words()).toBe('Done');
    expect(await page.locator('.ui-agent-state > svg:visible').count()).toBe(0);
    expect(await texts().count()).toBe(1);
    await setState({ state: 'working', label: 'Works', step: 'Reads the file' });
    expect(await words()).toMatch(/^Works\s+Reads the file$/);
    await change({ state: 'working', label: 'Working', step: 'Writes the file' });
    expect(await words()).toMatch(/^Working\s+Writes the file$/);
    expect(await texts().count()).toBe(2);
    await change({ state: 'error', label: 'Error', step: undefined });
    expect(await words()).toBe('Error');
    expect(await texts().count()).toBe(1);
    expect(await page.locator('.ui-agent-state > svg:visible').count()).toBe(1);
    expect(faults).toEqual([]);
  });

  const titles = () => page.locator('#tasks h3:visible').allTextContents();
  const count = () => page.locator('.ui-filter-bar > [role="status"]').textContent();
  const find = () => page.locator('#find input');
  const chip = (name: string) => page.getByRole('button', { name, exact: true });

  it('a FilterBar keeps the chip and the search when the cards of the list change', async () => {
    await show('TaskList');
    await chip('Error').click();
    await find().pressSequentially('orders');
    expect(await titles()).toEqual(['Count the orders']);
    await change({
      tasks: [
        { id: 'count-orders', title: 'Count the orders', values: 'done' },
        { id: 'sort-orders', title: 'Sort the orders', values: 'error' },
        { id: 'print-orders', title: 'Print the orders', values: 'error' },
        { id: 'print-labels', title: 'Print the labels', values: 'error' },
      ],
    });
    await expect.poll(titles).toEqual(['Sort the orders', 'Print the orders']);
    await expect.poll(count).toBe('2 of 4 in Tasks');
    expect(await chip('Error').getAttribute('aria-pressed')).toBe('true');
    expect(await find().inputValue()).toBe('orders');
    await find().fill('labels');
    expect(await titles()).toEqual(['Print the labels']);
    await find().fill('');
    expect(await titles()).toHaveLength(3);
    await change({ tasks: [] });
    await expect.poll(count).toBe('0 of 0 in Tasks');
    expect(faults).toEqual([]);
  });

  it('a FilterBar searches again when a card of the list gets a new title', async () => {
    await show('TaskList');
    await find().pressSequentially('sort');
    expect(await titles()).toEqual(['Sort the orders']);
    await change({
      tasks: [
        { id: 'a', title: 'Sort the labels', values: 'error' },
        { id: 'b', title: 'Print the orders', values: 'done' },
      ],
    });
    await expect.poll(titles).toEqual(['Sort the labels']);
    await expect.poll(count).toBe('1 of 2 in Tasks');
    expect(faults).toEqual([]);
  });
});
