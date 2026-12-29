import { optionGroup, searchDialog, tabs } from '@odere-pro/ui-components-kit-core';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.ts';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a component that stays on the page while its props change', () => {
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
  const stopDefault = (event: string) =>
    page.evaluate((name) => (window as unknown as ChangesWindow).testPage.stopDefault(name), event);
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  const status = () => page.locator('[data-ui-status]').textContent();

  it('MultiSelect keeps the panel open and the focus when the app stores the new values', async () => {
    const options = [
      { value: 'a', label: 'North' },
      { value: 'b', label: 'South' },
    ];
    await show('MultiSelect', { options, values: [], required: true, requiredMessage: 'Choose' });
    await page.locator('button[data-part="control"]').click();
    const box = page.getByRole('checkbox', { name: 'North' });
    await box.check();
    await change({ options: options.map((option) => ({ ...option })), values: ['a'] });
    expect(await box.evaluate((input) => input === document.activeElement)).toBe(true);
    expect(await page.locator('[data-part="panel"]').isVisible()).toBe(true);
    expect((await page.locator('[data-part="summary"]').textContent())?.trim()).toBe('North');
    const isValid = () => box.evaluate((input: HTMLInputElement) => input.checkValidity());
    expect(await isValid()).toBe(true);
    await change({ values: [] });
    expect(await box.isChecked()).toBe(true);
    expect(await isValid()).toBe(true);
    await box.uncheck();
    expect(await isValid()).toBe(false);
    expect(faults).toEqual([]);
  });

  it.each(['undefined', 'null'])(
    'Checkbox sends "on" again when the app gives %s after a value',
    async (given) => {
      await show('Checkbox', { value: '2184' });
      const box = page.locator('input');
      expect(await box.inputValue()).toBe('2184');
      await change({ value: given === 'null' ? null : undefined });
      expect(await box.getAttribute('value')).toBeNull();
      expect(await box.inputValue()).toBe('on');
      await change({ value: '2185' });
      expect(await box.inputValue()).toBe('2185');
      expect(faults).toEqual([]);
    },
  );

  it('OptionGroup shows the choice of the app after a new name and new options', async () => {
    await show('OptionGroup');
    const { options } = optionGroup.fixtures.default;
    await change({ name: 'plan', value: 'day', options });
    expect(await page.locator('input:checked').inputValue()).toBe('day');
    await change({ name: 'other', value: 'week' });
    expect(await page.locator('input:checked').inputValue()).toBe('week');
    expect(faults).toEqual([]);
  });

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

  it('a form part shows the new message of the app after a message of a script', async () => {
    await show('Field');
    const message = page.locator('[data-part="message"]');
    const say = (text: string) =>
      page.evaluate(
        (given) => (window as unknown as ChangesWindow).testPage.setMessage(given),
        text,
      );
    await say('');
    expect(await message.isVisible()).toBe(false);
    await change({ message: 'The server has this name.' });
    expect(await message.innerText()).toContain('The server has this name.');
    expect(await page.locator('input').getAttribute('aria-invalid')).toBe('true');
    await say('Too short.');
    await change({ message: 'Too long.' });
    expect(await message.innerText()).toMatch(/Invalid\.\s+Too long\./);
  });

  it('a form part keeps the space before a new message of the app', async () => {
    await show('Field');
    await change({ message: 'Too long.' });
    const text = await page.locator('[data-part="message"]').textContent();
    expect(text).toMatch(/Invalid\.\s+Too long\./);
  });

  it('BarChart gives its root to an attachment of the app', async () => {
    await page.evaluate(() =>
      (window as unknown as ChangesWindow).testPage.showWithAttachment('BarChart'),
    );
    expect(await page.locator('.ui-bar-chart[data-attached]').count()).toBe(1);
  });

  it('Tooltip describes the control that the app draws again', async () => {
    await show('Tooltip');
    await change({ turn: 2 });
    const control = page.getByRole('button', { name: 'Copy 2' });
    await expect.poll(() => control.getAttribute('aria-describedby')).toMatch(/tooltip/);
    await page.keyboard.press('Tab');
    await expect.poll(() => page.getByRole('tooltip').isVisible()).toBe(true);
  });

  it('SearchDialog stays open while its filters change, and shows them after it closes', async () => {
    const filters = searchDialog.fixtures.default.filters ?? [];
    await show('SearchDialog');
    const trigger = page.locator('[data-ui-search-dialog] > button');
    await trigger.click();
    await page.locator('dialog input').fill('ord');
    await change({ filters: [...filters, { label: 'Tasks', value: 'tasks' }] });
    expect(await page.locator('dialog').isVisible()).toBe(true);
    expect(await page.locator('dialog input').inputValue()).toBe('ord');
    await page.locator('dialog button[data-value="dismiss"]').click();
    await expect
      .poll(() => page.locator('[data-part="filters"] button').count())
      .toBe(filters.length + 1);
    await expect
      .poll(() => trigger.evaluate((button) => button === document.activeElement))
      .toBe(true);
    await trigger.click();
    await page.getByRole('button', { name: 'Tasks' }).click();
    expect(await page.getByRole('button', { name: 'Tasks' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
    expect(faults).toEqual([]);
  });

  it('the example of the WorkSummary shows and hides its log with a click', async () => {
    await show('WorkSummaryExample');
    const log = page.getByRole('list', { name: 'Steps of the agent' });
    expect(await log.isVisible()).toBe(false);
    await page.locator('.ui-work-summary').click();
    expect(await log.isVisible()).toBe(true);
    await page.locator('.ui-work-summary').click();
    expect(await log.isVisible()).toBe(false);
    expect(faults).toEqual([]);
  });

  it('a Kbd shows the keys of a Mac on a Mac, also when macKeys comes, changes and goes', async () => {
    await page.evaluate(() =>
      Object.defineProperty(navigator, 'platform', { configurable: true, get: () => 'MacIntel' }),
    );
    const signs = () => page.locator('.ui-kbd kbd:visible').allTextContents();
    await show('Kbd');
    expect(await signs()).toEqual(['Ctrl', 'K']);
    await change({ macKeys: ['⌘', 'K'], macLabel: 'Command K' });
    expect(await signs()).toEqual(['⌘', 'K']);
    await change({ keys: ['Ctrl', 'J'], macKeys: ['⌘', 'J'] });
    expect(await signs()).toEqual(['⌘', 'J']);
    await change({ macKeys: undefined, macLabel: undefined });
    expect(await signs()).toEqual(['Ctrl', 'J']);
    await page.evaluate(() => Reflect.deleteProperty(navigator, 'platform'));
    expect(faults).toEqual([]);
  });

  it('a Pager keeps the focus and the element of the pressed page, and shows a new size', async () => {
    await show('Pager');
    const six = page.getByRole('button', { name: 'Page 6' });
    await six.click();
    await six.evaluate((button) => (button.dataset.kept = ''));
    await change({ page: 6, loading: true });
    await change({ page: 6, range: '501 to 600 of 1,140', loading: false });
    expect(await page.locator('[data-kept]:focus').getAttribute('aria-current')).toBe('page');
    expect(await page.locator('li').allTextContents()).toHaveLength(9);
    await page.getByRole('button', { name: 'Next' }).click();
    await change({ page: 12 });
    expect((await focused())?.trim()).toBe('Next');
    await page.locator('select').selectOption('200');
    await change({ page: 3, pages: 6, size: 200 });
    expect(await page.locator('select').inputValue()).toBe('200');
    await change({ size: 50 });
    expect(await page.locator('select').inputValue()).toBe('50');
    expect(faults).toEqual([]);
  });

  it('Tabs keep the focus and the choice of the user when the app gives new items', async () => {
    const items = tabs.fixtures.closable?.items ?? [];
    const currentTab = () => page.locator('[aria-selected="true"]').textContent();
    await show('Tabs', { current: undefined });
    await page.getByRole('tab', { name: 'Prices' }).click();
    await change({ items: [...items, { value: 'costs', label: 'Costs', panel: 'file-costs' }] });
    expect([await focused(), (await currentTab())?.trim()]).toEqual(['Prices', 'Prices']);
    await change({ current: 'stores' });
    expect((await currentTab())?.trim()).toBe('Stores');
    await change({ items: items.filter(({ value }) => value !== 'stores'), current: undefined });
    expect((await currentTab())?.trim()).toBe('Returns');
    expect(await page.locator('[role="tab"][tabindex="0"]').count()).toBe(1);
    expect(faults).toEqual([]);
  });
});
