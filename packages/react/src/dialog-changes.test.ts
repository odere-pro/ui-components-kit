import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('Q-9 the prop open of a Dialog changes', () => {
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

  const show = (given: object) =>
    page.evaluate(
      (props) => (window as unknown as ChangesWindow).testPage.show('Dialog', { ...props }),
      given,
    );
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );
  const isOpen = () => page.locator('dialog').evaluate((root: HTMLDialogElement) => root.open);

  it('opens and closes the window with the prop', async () => {
    await show({ open: false });
    expect(await isOpen()).toBe(false);
    await change({ open: true });
    expect(await isOpen()).toBe(true);
    expect(await page.locator('dialog:modal').count()).toBe(1);
    await change({ open: false });
    expect(await isOpen()).toBe(false);
    expect(faults).toEqual([]);
  });

  it('closes with Escape, and opens again when the app sets the prop again', async () => {
    await show({ open: true });
    expect(await isOpen()).toBe(true);
    await page.keyboard.press('Escape');
    expect(await isOpen()).toBe(false);
    await change({ title: 'Send the new report?' });
    expect(await isOpen()).toBe(false);
    await change({ open: false });
    await change({ open: true });
    expect(await isOpen()).toBe(true);
    expect(faults).toEqual([]);
  });
});
