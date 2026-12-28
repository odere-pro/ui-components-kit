import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as formPartsPage from './test/form-parts-page.ts';

type PartsWindow = Window & { testPage: typeof formPartsPage };

describe('the parts of a form in an app that changes them', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./form-parts-page.ts'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(async () => {
    faults.length = 0;
    await page.evaluate(() => (window as unknown as PartsWindow).testPage.show());
  });

  const now = () => page.evaluate(() => (window as unknown as PartsWindow).testPage.now());
  const set = (next: Partial<formPartsPage.FormPartsState>) =>
    page.evaluate((values) => (window as unknown as PartsWindow).testPage.set(values), next);
  const input = (name: string) => page.locator(`[name="${name}"]`);
  const line = (name: string) =>
    page.locator('.ui-field', { has: input(name) }).locator('[data-part="filled"]');
  const described = (name: string) =>
    input(name).evaluate((control) =>
      (control.getAttribute('aria-describedby') ?? '')
        .split(' ')
        .map((id) => document.getElementById(id)?.textContent?.trim()),
    );
  const isSome = (name: string) =>
    input(name).evaluate((box) => (box as HTMLInputElement).indeterminate);
  const focused = () =>
    page.evaluate(
      () => document.activeElement?.getAttribute('name') ?? document.activeElement?.className,
    );
  const press = (name: string) => page.getByRole('button', { name }).click();
  const eventually = (read: () => Promise<unknown>, value: unknown) =>
    expect.poll(read, { timeout: 3000 }).toEqual(value);
  const SUMMARY = 'ui-error-summary';
  const BOTH = ['Filled by agent-2', 'Help'];

  it.each(['held', 'free'])(
    'K-4 %s: the line goes when the user changes the value',
    async (name) => {
      expect(await line(name).isVisible()).toBe(true);
      expect(await described(name)).toEqual(BOTH);
      await input(name).fill('6');
      await eventually(() => line(name).isVisible(), false);
      await eventually(() => described(name), ['Help']);
      expect(await input(name).inputValue()).toBe('6');
      if (name === 'held') expect(await now()).toMatchObject({ value: '6', filled: '' });
      expect(faults).toEqual([]);
    },
  );

  it('K-4 the line comes back when the agent fills the field again', async () => {
    await input('held').fill('6');
    await eventually(() => line('held').isVisible(), false);
    await set({ value: '9', filled: 'Filled by agent-2' });
    await eventually(() => line('held').isVisible(), true);
    expect(await input('held').inputValue()).toBe('9');
    await eventually(() => described('held'), BOTH);
    await set({ filled: undefined });
    await eventually(() => line('held').count(), 0);
    expect(await described('held')).toEqual(['Help']);
  });

  it('K-4 the line comes back with the first value after a reset', async () => {
    await input('free').fill('6');
    await eventually(() => line('free').isVisible(), false);
    await press('Reset');
    await eventually(() => line('free').isVisible(), true);
    expect(await input('free').inputValue()).toBe('7');
    expect(await described('free')).toEqual(BOTH);
  });

  it('K-4 a click takes the dash away, and the app can set it again', async () => {
    expect(await isSome('held-all')).toBe(true);
    await input('held-all').click();
    await eventually(() => input('held-all').isChecked(), true);
    expect(await isSome('held-all')).toBe(false);
    expect(await now()).toMatchObject({ all: true, some: false });
    await set({ all: false, some: true });
    await eventually(() => isSome('held-all'), true);
    expect(await input('held-all').isChecked()).toBe(false);
    await set({ some: false });
    await eventually(() => isSome('held-all'), false);
    expect(faults).toEqual([]);
  });

  it('K-4 a box with no state in the app shows the dash again after a reset', async () => {
    await input('free-all').click();
    expect(await isSome('free-all')).toBe(false);
    await press('Reset');
    await eventually(() => isSome('free-all'), true);
    expect(await input('free-all').isChecked()).toBe(false);
  });

  it('K-4 the app gets the line back after a reset', async () => {
    await input('held').fill('6');
    await eventually(async () => (await now())?.filled, '');
    await press('Reset');
    await eventually(async () => (await now())?.filled, 'Filled by agent-2');
    await eventually(() => line('held').isVisible(), true);
  });

  it('K-5 a send with errors gives the focus to the summary, and a link gives it to the field', async () => {
    const summary = page.locator('.ui-error-summary');
    expect(await summary.isVisible()).toBe(false);
    await press('Send');
    await eventually(focused, SUMMARY);
    expect(await summary.isVisible()).toBe(true);
    await page.getByRole('link', { name: 'Held: Write 6 or less.' }).click();
    expect(await focused()).toBe('held');
    await press('Send');
    await eventually(focused, SUMMARY);
    await set({ errors: [] });
    expect(await summary.isVisible()).toBe(false);
    expect(faults).toEqual([]);
  });

  it('K-5 the focus waits for the answer of a server, and stays with a user who writes', async () => {
    const found = [{ name: 'free', text: 'Free: Write 6 or less.' }];
    await set({ found: [] });
    await press('Send');
    expect(await focused()).not.toBe(SUMMARY);
    await set({ errors: found });
    await eventually(focused, SUMMARY);
    await set({ errors: [] });
    await press('Send');
    await input('free').fill('8');
    await set({ errors: found });
    await eventually(() => page.locator('.ui-error-summary').isVisible(), true);
    expect(await focused()).toBe('free');
  });
});
