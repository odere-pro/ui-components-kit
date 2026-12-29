import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as twoWayPage from './test/two-way-page.ts';

type TwoWayWindow = Window & { testPage: typeof twoWayPage };

describe('a Disclosure with bind:open', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./two-way-page.ts'));
  }, 90_000);
  afterAll(() => close());

  const now = () => page.evaluate(() => (window as unknown as TwoWayWindow).testPage.now());
  const isOpen = () => page.locator('details').evaluate((root: HTMLDetailsElement) => root.open);

  it.each([true, false, undefined])('starts with %s, and both sides change it', async (start) => {
    await page.evaluate(
      (first) => (window as unknown as TwoWayWindow).testPage.show('Disclosure', 'open', first),
      start,
    );
    expect(await isOpen()).toBe(start === true);
    await page.locator('summary').click();
    await expect.poll(now).toBe(start !== true);
    expect(await isOpen()).toBe(start !== true);
    await page.evaluate(
      (next) => (window as unknown as TwoWayWindow).testPage.give(next),
      start === true,
    );
    expect(await isOpen()).toBe(start === true);
    expect(faults).toEqual([]);
  });

  it('opens and closes with Enter and Space, and the focus stays on the label', async () => {
    await page.evaluate(() =>
      (window as unknown as TwoWayWindow).testPage.show('Disclosure', 'open', false),
    );
    await page.locator('summary').focus();
    for (const key of ['Enter', 'Space'])
      for (const open of [true, false]) {
        await page.keyboard.press(key);
        await expect.poll(now).toBe(open);
        expect(await isOpen()).toBe(open);
        expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('SUMMARY');
      }
    expect(faults).toEqual([]);
  });
});
