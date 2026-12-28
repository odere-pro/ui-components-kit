import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { steps } from './screens/new-delivery/data.ts';
import { addButtonStyle, openTestPage, type TestPage } from './test/browser-page.ts';
import type * as screensPage from './test/screens-page.tsx';

type ScreensWindow = Window & { testPage: typeof screensPage };
type Values = Record<string, string>;

describe('a screen in StrictMode, after its script changed the page', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./screens-page.tsx'));
    await addButtonStyle(page);
    await page.clock.install();
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => {
    faults.length = 0;
  });

  const show = (name: screensPage.ScreenName, values: Values = {}) =>
    page.evaluate(
      ([screen, given]) => (window as unknown as ScreensWindow).testPage.show(screen, given),
      [name, values] as const,
    );
  const drawAgain = (values: Values = {}) =>
    page.evaluate((given) => (window as unknown as ScreensWindow).testPage.draw(given), values);
  const leave = () => page.evaluate(() => (window as unknown as ScreensWindow).testPage.leave());
  const press = (name: string) => page.getByRole('button', { name, exact: true }).click();
  const wait = (seconds: number) => page.clock.runFor(seconds * 1000);
  const toast = async () => {
    await wait(0.1);
    return page.locator('.ui-toast [role="status"]').textContent();
  };

  const formValues = () =>
    page.evaluate(() => {
      const form = document.querySelector('form');
      return form ? [...new FormData(form)].map(([name, value]) => [name, String(value)]) : [];
    });

  afterEach(async () => {
    expect(await leave()).toBe(0);
    await wait(5);
    expect(faults).toEqual([]);
  });

  it('Overview reads the numbers again, and a new `state` starts the screen again', async () => {
    await show('Overview', { state: 'no-answer' });
    const numbers = page.locator('[data-numbers]');
    await press('Try again');
    expect(await numbers.isVisible()).toBe(false);
    await drawAgain({ state: 'no-answer' });
    await wait(1);
    await expect.poll(() => numbers.isVisible()).toBe(true);
    await drawAgain({ state: 'first-day' });
    expect(await numbers.isVisible()).toBe(false);
    await drawAgain({ state: 'ready' });
    await page.getByLabel('Period').selectOption({ index: 1 });
    expect(await page.locator('[data-period]').nth(0).isVisible()).toBe(false);
    expect(await page.locator('[data-period]').nth(1).isVisible()).toBe(true);
  });

  it('Orders keeps a new state and the filter when React draws again', async () => {
    await show('Orders');
    const row = page.locator('tr[data-order="2184"]');
    const badge = row.locator('.ui-badge:not([hidden])');
    await row.getByRole('checkbox').check();
    await press('Mark as sent');
    expect(await badge.textContent()).toBe('Sent');
    await page.getByLabel('Find an order or a store').fill('2184');
    await drawAgain();
    expect(await badge.textContent()).toBe('Sent');
    expect(await page.locator('tbody tr:not([hidden])').count()).toBe(1);
    await press('Undo');
    expect(await badge.textContent()).toBe('New');
  });

  it('Order goes on 1 time for each press, and a new `number` starts the new order', async () => {
    await show('Order', { number: '2184' });
    const stage = page.locator('.order-state:not([hidden])');
    await press('Start packing');
    expect(await stage.getAttribute('data-stage')).toBe('packing');
    await drawAgain({ number: '2184' });
    expect(await stage.getAttribute('data-stage')).toBe('packing');
    await drawAgain({ number: '2183' });
    expect(await stage.getAttribute('data-stage')).toBe('new');
    await press('Start packing');
    expect(await toast()).toBe('Order 2183 is in packing');
    await drawAgain({ number: '2178' });
    expect(await stage.getAttribute('data-stage')).toBe('late later');
    await press('Move 12 boxes');
    await wait(1);
    await expect.poll(() => stage.getAttribute('data-stage')).toBe('moved');
    await press('Undo the move');
    expect(await stage.getAttribute('data-stage')).toBe('late later');
    await press('Move 12 boxes');
  });

  it('AgentTasks replaces the state of an agent that React drew', async () => {
    await show('AgentTasks');
    const card = page.locator('li[data-task]:has([data-state="error"])');
    const id = await card.getAttribute('data-task');
    const state = page.locator(`[data-view="${String(id)}"] .agent-task-line .ui-agent-state`);
    await card.getByRole('button').click();
    await press('Try again');
    expect(await state.getAttribute('data-state')).toBe('working');
    await drawAgain();
    expect(await state.getAttribute('data-state')).toBe('working');
    expect(await state.count()).toBe(1);
    await wait(2);
    await expect.poll(() => state.getAttribute('data-state')).not.toBe('working');
    await press('Back to the tasks');
    expect(await page.locator('[data-board]').isVisible()).toBe(true);
  });

  it('Assistant adds each message 1 time to the list that React drew', async () => {
    await show('Assistant');
    const messages = page.locator('[data-messages] > ol > li');
    const start = await messages.count();
    const ask = async (text: string) => {
      await page.getByRole('textbox').fill(text);
      await press('Send');
    };
    await ask('Which orders are late?');
    expect(await messages.count()).toBe(start + 1);
    expect(await messages.last().textContent()).toContain('Which orders are late?');
    await drawAgain();
    expect(await messages.count()).toBe(start + 1);
    await wait(2);
    await wait(2);
    await expect.poll(() => messages.count()).toBe(start + 2);
    await ask('And today?');
    await press('Stop the agent');
    expect(await messages.count()).toBe(start + 4);
    await ask('Again?');
  });

  it('WeeklyReport is approved, and a new `state` draws the draft again', async () => {
    await show('WeeklyReport', { state: 'draft' });
    const approval = page.locator('[data-approval]');
    await press('Approve the report');
    expect(await approval.textContent()).toContain('Approved by');
    expect(await toast()).toBe('The stores get the report now');
    await drawAgain({ state: 'draft' });
    expect(await approval.textContent()).toContain('Approved by');
    await drawAgain({ state: 'approved' });
    await drawAgain({ state: 'draft' });
    expect(await approval.textContent()).toBe('Not approved');
    await press('Approve the report');
    expect(await approval.textContent()).toContain('Approved by');
  });

  it('NewDelivery keeps the values of the agent in each form control', async () => {
    await show('NewDelivery');
    const before = await formValues();
    await press('Let agent-2 fill in the form');
    const result = page.locator('[data-result]');
    for (const { name } of steps) {
      expect(await page.locator('[data-field][data-working]').getAttribute('data-field')).toBe(
        name,
      );
      await wait(1);
    }
    await expect.poll(() => result.textContent()).toContain('agent-2 filled 11 fields');
    const filled = await formValues();
    expect(Object.fromEntries(filled)).toMatchObject({
      from: 'Malmö',
      to: 'Uppsala',
      day: '2026-12-19',
      boxes: '7',
    });
    await drawAgain();
    expect(await formValues()).toEqual(filled);
    await press('Put back my values');
    expect(await formValues()).toEqual(before);
    await drawAgain();
    expect(await formValues()).toEqual(before);
    await press('Let agent-2 fill in the form');
  });

  it('NewDelivery goes back to the first values after it is sent', async () => {
    await show('NewDelivery');
    const before = await formValues();
    await page.getByLabel('Cold goods').check();
    await page.getByLabel(/^Cold van/).check();
    await page.getByLabel('From (required)').selectOption('Malmö');
    await page.getByLabel('To (required)').selectOption('Lund');
    await page.getByLabel('Day (required)').fill('2026-12-21');
    await page.getByLabel('Boxes (required)').fill('4');
    const item = page.getByRole('combobox', { name: 'Item' });
    await item.fill('Box M');
    await item.press('Tab');
    await press('Plan the delivery');
    await wait(1);
    await expect.poll(toast).toBe('The van leaves Malmö for Lund on 2026-12-21 at 08:00');
    await drawAgain();
    expect(await formValues()).toEqual(before);
  });
});
