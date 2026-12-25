import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.ts';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a component that gets a new change after the user decided on the old one', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.ts'));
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
  const press = (value: string) => page.locator(`button[data-value="${value}"]:visible`).click();
  const shownButtons = () => page.locator('button[data-value]:visible').count();
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  const status = () => page.locator('[data-ui-status]').textContent();
  const line = (text: string) => [{ change: 'added', text }];

  describe('ChangePreview', () => {
    const first = { title: 'Change 1', file: 'a.ts', lines: line('one') };

    it('asks again, and keeps the focus on its title', async () => {
      await show('ChangePreview', first);
      await press('apply');
      expect(await shownButtons()).toBe(0);
      await change({ title: 'Change 2', lines: line('two') });
      expect(await shownButtons()).toBe(2);
      expect(await page.locator('[data-ui-word]').isVisible()).toBe(false);
      expect(await page.locator('[data-decision]').count()).toBe(0);
      expect(await status()).toBe('');
      expect(await focused()).toBe('Change 2');
      await press('discard');
      expect(await page.locator('[data-decision="rejected"]').count()).toBe(1);
      expect(faults).toEqual([]);
    });

    it('keeps the decision when the app gives an equal change', async () => {
      await show('ChangePreview', first);
      await press('apply');
      await change({ ...first, lines: line('one') });
      expect(await shownButtons()).toBe(0);
      expect(await page.locator('[data-decision="accepted"]').count()).toBe(1);
    });

    it('leaves the focus where it is when it is not in the part', async () => {
      await show('ChangePreview', first);
      await press('apply');
      await page.evaluate(() => (document.activeElement as HTMLElement).blur());
      await change({ title: 'Change 2' });
      expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
    });
  });

  describe('ReviewPanel', () => {
    const files = [{ file: 'a.ts', added: 1, removed: 0 }];

    it('opens again for a new task, and keeps the focus on its title', async () => {
      await show('ReviewPanel', { task: 'Task 1', files });
      await press('commit');
      expect(await shownButtons()).toBe(0);
      await change({ task: 'Task 2', files: [{ ...files[0], file: 'b.ts' }] });
      expect(await shownButtons()).toBe(2);
      expect(await page.locator('[data-ui-changes][hidden]').count()).toBe(0);
      expect(await page.locator('[data-closed]').count()).toBe(0);
      expect(await status()).toBe('');
      expect(await focused()).toBe('Task 2');
      expect(faults).toEqual([]);
    });

    it('stays closed when the app gives the equal files', async () => {
      await show('ReviewPanel', { task: 'Task 1', files });
      await press('commit');
      await expect.poll(status).toBe('Committed');
      await change({ files: files.map((file) => ({ ...file })) });
      expect(await shownButtons()).toBe(0);
      expect(await status()).toBe('Committed');
    });
  });

  describe('InlineDiff', () => {
    const hunk = (id: string, text: string) => ({ id, lines: line(text) });
    const decided = () =>
      page
        .locator('[data-ui-hunk]')
        .evaluateAll((parts) => parts.map((part) => (part as HTMLElement).dataset.decision));

    it('asks again for a new hunk with the same id, and keeps the other decision', async () => {
      await show('InlineDiff', { file: 'a.ts', hunks: [hunk('h1', 'one'), hunk('h2', 'two')] });
      await page.locator('button[data-value="accept"]').first().click();
      await page.locator('button[data-value="reject"]').last().click();
      expect(await decided()).toEqual(['accepted', 'rejected']);
      await change({ hunks: [hunk('h1', 'one'), hunk('h2', 'new')] });
      expect(await decided()).toEqual(['accepted', undefined]);
      expect(await page.locator('button[data-value="accept"]:visible').count()).toBe(1);
      expect(await page.locator('button[data-value="acceptAll"]').isEnabled()).toBe(true);
      expect(await page.evaluate(() => (document.activeElement as HTMLElement).dataset.value)).toBe(
        'accept',
      );
      expect(faults).toEqual([]);
    });

    it('asks again for each hunk of another file', async () => {
      await show('InlineDiff', { file: 'a.ts', hunks: [hunk('h1', 'one'), hunk('h2', 'two')] });
      await press('acceptAll');
      await change({ file: 'b.ts' });
      expect(await decided()).toEqual([undefined, undefined]);
    });
  });
});

describe('the text of a MultiSelect equals the boxes that the form sends', () => {
  let page: TestPage['page'];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, close } = await openTestPage('./changes-page.ts'));
  }, 90_000);
  afterAll(() => close());

  const options = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
  ];
  const given = { options, name: 'store', noneLabel: 'No store', countLabel: '{count} stores' };
  const summary = async () =>
    (await page.locator('[data-part="summary"]').textContent())?.trim() ?? '';
  const sent = () =>
    page
      .locator('input[type="checkbox"]')
      .evaluateAll((boxes) =>
        boxes.flatMap((box) =>
          (box as HTMLInputElement).checked ? [(box as HTMLInputElement).value] : [],
        ),
      );

  it.each([
    ['an equal empty list', []],
    ['another choice', ['a']],
    ['the same choice', ['b']],
  ])('after the user ticks Beta and the app gives %s', async (_, values) => {
    await page.evaluate(
      (args) =>
        (window as unknown as ChangesWindow).testPage.show('MultiSelect', { ...args, values: [] }),
      given,
    );
    await page.locator('button[data-part="control"]').click();
    await page.getByRole('checkbox', { name: 'Beta' }).check();
    await page.evaluate(
      (next) => (window as unknown as ChangesWindow).testPage.change({ values: next }),
      values,
    );
    const boxes = await sent();
    expect(boxes).toContain('b');
    expect(await summary()).toBe(boxes.length === 1 ? 'Beta' : '2 stores');
  });
});
