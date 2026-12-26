import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('S-6 a Frame that stays on the page while its props change', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.tsx'));
  }, 90_000);
  afterAll(() => close());

  const show = (name: changesPage.PartName) =>
    page.evaluate((part) => (window as unknown as ChangesWindow).testPage.show(part), name);
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );

  it('keeps the choice of the user when its props change, and binds a new column', async () => {
    const handle = (side: string) => page.locator(`[data-part="${side}-handle"]`);
    const toggle = page.locator('[data-part="left-toggle"] button');
    await show('Frame');
    await handle('left').press('End');
    await toggle.press('Enter');
    await change({ leftLabel: 'Parts' });
    expect(await handle('left').getAttribute('aria-label')).toBe('Parts');
    expect(await handle('left').getAttribute('aria-valuenow')).toBe('100');
    expect(await toggle.getAttribute('aria-expanded')).toBe('false');
    await toggle.press('Enter');
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    await change({ right: undefined });
    expect(await handle('right').count()).toBe(0);
    await change({ right: 'Back' });
    await handle('right').press('End');
    expect(await handle('right').getAttribute('aria-valuenow')).toBe('100');
    expect(faults).toEqual([]);
  });
});
