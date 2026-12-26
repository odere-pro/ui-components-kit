import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a part of an agent that gets the choice of the app', () => {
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

  const show = (name: changesPage.PartName, given = {}) =>
    page.evaluate(
      ([part, args]) => (window as unknown as ChangesWindow).testPage.show(part, args),
      [name, given] as const,
    );
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );
  const stopDefault = (event: string) =>
    page.evaluate((name) => (window as unknown as ChangesWindow).testPage.stopDefault(name), event);
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  const status = () => page.locator('[data-ui-status]').textContent();

  it('ChangePreview moves the focus to its title and says the decision of the app', async () => {
    await show('ChangePreview');
    await stopDefault('apply');
    await page.locator('button[data-value="apply"]').click();
    expect(await focused()).toBe('Apply');
    await change({ decision: 'accepted' });
    expect(await focused()).toBe('Count only the open orders');
    expect(await status()).toBe(
      await page
        .locator('[data-ui-word]')
        .textContent()
        .then((text) => text?.trim()),
    );
    expect(await status()).not.toBe('');
  });

  it('ChangePreview keeps the status when the app stores the decision of the user', async () => {
    await show('ChangePreview');
    await page.evaluate(() => {
      document.querySelector<HTMLElement>('button[data-value="apply"]')?.click();
      (window as unknown as ChangesWindow).testPage.change({ decision: 'accepted' });
    });
    await expect.poll(status).toBe('Applied');
    expect(await focused()).toBe('Count only the open orders');
    expect(faults).toEqual([]);
  });

  it('InlineDiff moves the focus to Undo of the hunk and says the decision of the app', async () => {
    await show('InlineDiff');
    await stopDefault('accept');
    await page.locator('button[data-value="accept"]').first().click();
    const hunks = (...given: (string | undefined)[]) =>
      page.evaluate(
        (decisions) => {
          const { testPage } = window as unknown as ChangesWindow;
          return testPage.change({
            hunks: testPage.hunksWith(...decisions.map((decision) => decision ?? undefined)),
          });
        },
        given.map((decision) => decision ?? null),
      );
    const onButton = () =>
      page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.value);
    await hunks('accepted', undefined);
    expect(await onButton()).toBe('undo');
    expect(await status()).not.toBe('');
    await hunks(undefined, undefined);
    expect(await onButton()).toBe('accept');
    await stopDefault('acceptAll');
    await page.locator('button[data-value="acceptAll"]').click();
    await hunks('accepted', 'accepted');
    expect(await onButton()).toBe('undo');
    expect(faults).toEqual([]);
  });

  it('ReviewPanel moves the focus to its title when the app closes it', async () => {
    await show('ReviewPanel');
    await stopDefault('commit');
    await page.locator('button[data-value="commit"]').click();
    await change({ closed: true });
    expect(await focused()).toBe('Count only the open orders');
    expect(await status()).toBe('Committed');
  });

  it('ReviewPanel marks 1 file, also after the user chose another one', async () => {
    const files = ['a.ts', 'b.ts', 'c.ts'].map((file) => ({ file, added: 1, removed: 0 }));
    await show('ReviewPanel', { files, currentFile: 'a.ts' });
    await page.locator('button[data-value="b.ts"]').click();
    await change({ currentFile: 'c.ts' });
    const marked = page.locator('[aria-current]');
    expect(await marked.count()).toBe(1);
    expect(await marked.getAttribute('data-value')).toBe('c.ts');
  });
});
