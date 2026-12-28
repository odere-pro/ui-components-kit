import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('Q-9 the drawing of a Figure changes while its window is open, and after it closes', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.tsx'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(async () => {
    faults.length = 0;
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.show('Figure'));
  });

  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );
  const opener = () => page.getByRole('button', { name: 'Open large' });
  const open = async () => {
    await opener().click();
    await page.locator('[data-part="view"] > svg').waitFor({ state: 'attached' });
  };
  const drawings = () =>
    page.locator('svg[aria-labelledby="steps-title"]').evaluateAll((all) =>
      all.map((svg) => ({
        text: svg.textContent.trim(),
        place: svg.parentElement?.dataset.part,
      })),
    );
  const isOpen = () => page.locator('dialog').evaluate((layer: HTMLDialogElement) => layer.open);
  const holdsFocus = () => opener().evaluate((button) => button === document.activeElement);

  it('draws the new content in the window, and then in the page', async () => {
    await open();
    expect(await drawings()).toEqual([{ text: 'Step 1', place: 'view' }]);
    await change({ turn: 2 });
    expect(await drawings()).toEqual([{ text: 'Step 2', place: 'view' }]);
    expect(await isOpen()).toBe(true);
    await page.keyboard.press('Escape');
    expect(await isOpen()).toBe(false);
    expect(await drawings()).toEqual([{ text: 'Step 2', place: 'place' }]);
    expect(await holdsFocus()).toBe(true);
    await change({ turn: 3 });
    expect(await drawings()).toEqual([{ text: 'Step 3', place: 'place' }]);
    expect(faults).toEqual([]);
  });

  it('opens with the keyboard, and the close button gives the focus back', async () => {
    await opener().focus();
    await page.keyboard.press('Enter');
    expect(await isOpen()).toBe(true);
    await page.keyboard.press('Enter');
    expect(await isOpen()).toBe(false);
    expect(await holdsFocus()).toBe(true);
    expect(faults).toEqual([]);
  });

  it('keeps the open button and the window after new labels and a new caption', async () => {
    await open();
    await change({ caption: 'Figure 4: the 4 steps.', closeLabel: 'Close the window' });
    expect(await page.getByRole('dialog', { name: 'Figure 4: the 4 steps.' }).count()).toBe(1);
    await page.getByRole('button', { name: 'Close the window' }).click();
    expect(await opener().isVisible()).toBe(true);
    expect(faults).toEqual([]);
  });

  it('puts the drawing in the page when the app takes openLabel away', async () => {
    await open();
    await change({ openLabel: undefined });
    expect(await page.locator('dialog').count()).toBe(0);
    expect((await drawings()).map(({ text }) => text)).toEqual(['Step 1']);
    await change({ openLabel: 'Open large' });
    await open();
    expect(await drawings()).toEqual([{ text: 'Step 1', place: 'view' }]);
    expect(faults).toEqual([]);
  });
});
