import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from '../src/test/browser-page.ts';
import type * as patternsPage from './patterns-page.tsx';

type PatternsWindow = Window & { testPage: typeof patternsPage };

describe('a pattern does the work of its user', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];
  const show = (name: patternsPage.Pattern) =>
    page.evaluate((own) => (window as unknown as PatternsWindow).testPage.show(own), name);

  beforeAll(async () => {
    const entry = new URL('./patterns-page.tsx', import.meta.url).href;
    ({ page, faults, close } = await openTestPage(entry));
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => void (faults.length = 0));

  it('agent-chat shows the message, the work of the agent and its answer', async () => {
    await show('AgentChat');
    const log = page.getByRole('log');
    await page.getByRole('textbox').fill('Count again');
    await page.getByRole('textbox').press('Enter');
    await expect.poll(() => log.textContent()).toContain('Count again');
    await expect
      .poll(() => page.getByRole('status').allTextContents())
      .toContain('agent-2 reads the orders');
    await expect.poll(() => log.textContent(), { timeout: 3000 }).toContain('I read "Count again"');
    expect(faults).toEqual([]);
  });

  it('agent-chat adds no answer after the user stops the agent', async () => {
    await show('AgentChat');
    await page.getByRole('textbox').fill('Count again');
    await page.getByRole('textbox').press('Enter');
    await page.getByRole('button', { name: 'Stop the agent' }).click();
    await expect.poll(() => page.locator('[data-working]').count()).toBe(0);
    await page.evaluate(() => new Promise((done) => setTimeout(done, 1100)));
    expect(await page.getByRole('log').getByRole('listitem').count()).toBe(3);
    expect(faults).toEqual([]);
  });

  it('agent-task-view opens the review of the task and moves the focus to its title', async () => {
    await show('AgentTaskView');
    await page.getByRole('button', { name: 'Open the review' }).first().click();
    const title = page.getByRole('heading', { name: 'Count only the open orders' });
    await expect.poll(() => title.evaluate((node) => node === document.activeElement)).toBe(true);
    expect(await page.getByRole('article').count()).toBe(0);
    await page.getByRole('button', { name: 'Commit' }).click();
    await expect.poll(() => page.getByText('Committed', { exact: true }).isVisible()).toBe(true);
    expect(faults).toEqual([]);
  });

  it('filter-a-table and app-screen show only the rows of the chip', async () => {
    await show('FilterATable');
    await page.getByRole('button', { name: 'Waiting' }).click();
    await expect.poll(() => page.locator('#orders-table tbody tr:visible').count()).toBe(2);
    await show('AppScreen');
    await page.getByRole('button', { name: 'Fail' }).click();
    await expect.poll(() => page.locator('#orders tbody tr:visible').count()).toBe(1);
    expect(faults).toEqual([]);
  });

  it('document-page changes the mode of the page', async () => {
    await show('DocumentPage');
    const mode = () => page.evaluate(() => document.documentElement.dataset.mode);
    const before = await mode();
    await page.getByRole('button', { name: /Switch to/ }).click();
    await expect.poll(mode).not.toBe(before);
    expect(faults).toEqual([]);
  });
});
