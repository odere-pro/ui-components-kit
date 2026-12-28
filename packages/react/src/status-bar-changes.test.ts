import { statusBar } from '@odere-pro/ui-components-kit-core';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a StatusBar that stays on the page while its items change', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.tsx'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(async () => {
    faults.length = 0;
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.show('StatusBar'));
  });

  const items = statusBar.fixtures.default.items;
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );
  const watchRegion = () =>
    page.locator('[role="status"]').evaluate((region) => {
      const heard: string[] = [];
      new MutationObserver(() => heard.push(region.textContent?.trim() ?? '')).observe(region, {
        characterData: true,
        childList: true,
        subtree: true,
      });
      Object.assign(window, { heard });
    });
  const heard = () => page.evaluate(() => (window as unknown as { heard: string[] }).heard);

  it('keeps the focus on a Button whose text changes', async () => {
    await page.getByRole('button', { name: 'Log' }).focus();
    await change({
      items: items.map((item) =>
        item.value === 'log' ? { ...item, label: 'Log: 2 faults', expanded: true } : item,
      ),
    });
    const button = page.getByRole('button', { name: 'Log: 2 faults' });
    expect(await button.evaluate((node) => node === document.activeElement)).toBe(true);
    expect(await button.getAttribute('aria-expanded')).toBe('true');
    expect(faults).toEqual([]);
  });

  it('gives a screen reader only the text of announce, 1 time', async () => {
    await watchRegion();
    for (const label of ['Import: 1 of 3 files', 'Import: 2 of 3 files'])
      await change({ items: [{ label }, ...items.slice(1)] });
    expect(await heard()).toEqual([]);
    await change({ announce: 'Import done' });
    await change({ items: [{ label: 'Nothing runs' }, ...items.slice(1)] });
    expect(await heard()).toEqual(['Import done']);
    expect(faults).toEqual([]);
  });
});
