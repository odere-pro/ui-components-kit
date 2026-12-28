import { tabs } from '@odere-pro/ui-components-kit-core';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a text or status component that stays on the page while its props change', () => {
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

  const copyButton = () => page.locator('.ui-copy-button > button');
  const copyLabel = () => page.locator('[data-ui-copy-label]');
  const liveText = () => page.locator('[data-ui-copy-live] > span');
  const showCode = (text: string | null, id?: string) => change({ code: { text, id } });
  const lastCopied = () =>
    page.evaluate(() => (window as unknown as ChangesWindow).testPage.copiedTexts().at(-1));
  const press = async () => {
    await copyButton().click();
    await expect.poll(() => copyLabel().textContent()).toBe('Copied');
  };

  it('a CopyButton shows a new label after a copy, and copies again', async () => {
    await show('CopyButton');
    await press();
    await change({ label: 'Copy it' });
    expect(await copyLabel().textContent()).toBe('Copy it');
    expect(await liveText().textContent()).toBe('');
    expect(await copyButton().getAttribute('data-state')).toBeNull();
    await press();
    expect(await lastCopied()).toBe('make check');
    expect(faults).toEqual([]);
  });

  it('an InlineCommand copies the new command and keeps the focus after the props change', async () => {
    await show('InlineCommand');
    const command = page.locator('button.ui-inline-command');
    await command.focus();
    await command.press('Enter');
    await expect.poll(lastCopied).toBe('make check');
    await expect.poll(() => command.getAttribute('data-state')).toBe('done');
    await change({ command: 'make test', label: 'Take', done: 'Taken' });
    expect(await command.getAttribute('data-state')).toBeNull();
    expect((await command.textContent())?.trim()).toBe('Take make test');
    expect(await command.evaluate((node) => node === document.activeElement)).toBe(true);
    await command.press('Enter');
    await expect.poll(lastCopied).toBe('make test');
    await expect.poll(() => page.locator('[data-part="live"]').textContent()).toBe('Taken');
    expect(faults).toEqual([]);
  });

  it('a CopyButton keeps its result when the same code block stays', async () => {
    await show('CopyButton');
    await press();
    await showCode('make check');
    expect(await copyLabel().textContent()).toBe('Copied');
    await showCode('make build');
    expect(await copyLabel().textContent()).toBe('Copied');
    await copyButton().click();
    await expect.poll(lastCopied).toBe('make build');
    expect(faults).toEqual([]);
  });

  it('a CopyButton follows a code block that goes away or comes', async () => {
    await show('CopyButton');
    await showCode('make test', 'other');
    await press();
    expect(await lastCopied()).toBe('make test');
    await showCode(null);
    await expect.poll(() => copyButton().isHidden()).toBe(true);
    await showCode('make docs');
    await expect.poll(() => copyButton().isVisible()).toBe(true);
    await press();
    expect(await lastCopied()).toBe('make docs');
    expect(faults).toEqual([]);
  });

  it('an EmptyState keeps its button when its props change', async () => {
    await show('EmptyState');
    await change({
      title: 'No files yet',
      level: 2,
      seal: true,
      buttonLabel: 'Add a file',
      icon: 'i',
    });
    expect(await page.getByRole('button', { name: 'Add a file' }).isVisible()).toBe(true);
    expect(faults).toEqual([]);
  });

  it('an ErrorNote binds a button that leaves and comes back', async () => {
    await show('ErrorNote');
    await change({ buttonLabel: undefined });
    expect(await page.locator('button').count()).toBe(0);
    await change({ buttonLabel: 'Try again' });
    await page.evaluate(() => {
      const heard = window as unknown as { retries: number };
      heard.retries = 0;
      document.body.addEventListener('retry', () => (heard.retries += 1));
    });
    await page.getByRole('button', { name: 'Try again' }).click();
    expect(await page.evaluate(() => (window as unknown as { retries: number }).retries)).toBe(1);
    expect(faults).toEqual([]);
  });

  const chip = (name: string) => page.getByRole('button', { name, exact: true });
  const pressed = (name: string) => chip(name).getAttribute('aria-pressed');
  const orders = () => page.locator('tbody th:visible').allTextContents();
  const count = () => page.locator('.ui-filter-bar > [role="status"]').textContent();

  it('a FilterBar keeps the pressed chip when the rows of the table change', async () => {
    await show('FilterBar');
    await chip('Fail').click();
    expect(await orders()).toEqual(['2']);
    await change({
      rows: [
        { order: '1', values: 'Fail' },
        { order: '2', values: 'Fail' },
        { order: '3', values: 'Pass' },
      ],
    });
    await expect.poll(orders).toEqual(['1', '2']);
    await expect.poll(count).toBe('2 of 3 rows in Orders');
    expect(await pressed('Fail')).toBe('true');
    await change({ label: 'By result' });
    expect(await pressed('Fail')).toBe('true');
    expect(await orders()).toEqual(['1', '2']);
    await change({ count: '{shown}/{total} in {caption}' });
    await expect.poll(count).toBe('3/3 in Orders');
    expect(await pressed('All')).toBe('true');
    expect(await pressed('Fail')).toBe('false');
    expect(faults).toEqual([]);
  });

  const modeButton = () => page.locator('.ui-mode-switch > button');
  const modeText = async () => [
    await modeButton().textContent(),
    await modeButton().getAttribute('aria-label'),
  ];
  const pageMode = () => page.evaluate(() => document.documentElement.dataset.mode);

  it('a ModeSwitch restores the mode, and binds again with the focus kept', async () => {
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.storeMode('light'));
    await show('ModeSwitch');
    expect(await pageMode()).toBe('light');
    expect(await modeText()).toEqual(['Light', 'Light: Switch to dark mode']);
    await modeButton().focus();
    await change({ dark: 'Night', light: 'Day', toDark: 'Go dark' });
    expect(await modeText()).toEqual(['Day', 'Day: Go dark']);
    expect(await modeButton().isVisible()).toBe(true);
    expect(await modeButton().evaluate((button) => button === document.activeElement)).toBe(true);
    await change({ shortcut: 'm' });
    await page.keyboard.press('m');
    expect(await pageMode()).toBe('dark');
    expect(await modeButton().textContent()).toBe('Night');
    expect(faults).toEqual([]);
  });

  const barValue = () => page.locator('progress').evaluate((bar: HTMLProgressElement) => bar.value);
  const barText = () => page.locator('[data-ui-progress-text]').textContent();
  const detailLine = () => page.locator('.ui-progress-bar > p').textContent();
  const scrollToEnd = () =>
    page.evaluate(() => (window as unknown as ChangesWindow).testPage.scrollToEnd());

  it('a ProgressBar follows a new template and a new max, or shows the fixed value', async () => {
    await show('ProgressBar');
    await scrollToEnd();
    await expect.poll(barText).toBe('100%');
    await change({ template: '{percent} percent' });
    expect(await barText()).toBe('100 percent');
    expect(await barValue()).toBe(100);
    await change({ max: 8 });
    expect(await barValue()).toBe(8);
    await change({ template: undefined, value: 4, text: '4 of 8' });
    expect([await barValue(), await barText()]).toEqual([4, '4 of 8']);
    await change({ value: 0, text: 'none' });
    expect([await barValue(), await barText()]).toEqual([0, 'none']);
    await change({ template: '{percent}%' });
    expect([await barValue(), await barText()]).toEqual([8, '100%']);
    expect(faults).toEqual([]);
  });

  it('a ProgressBar fills its counter again after a new detail', async () => {
    await show('ProgressBar', { detail: 'Start', detailTemplate: 'Part {part} of {total}' });
    await scrollToEnd();
    await expect.poll(detailLine).toBe('Part 2 of 2');
    await change({ detailTemplate: '{part}/{total}' });
    expect(await detailLine()).toBe('2/2');
    await change({ detail: 'Other' });
    expect(await detailLine()).toBe('2/2');
    await change({ detailTemplate: undefined, detail: 'Plain' });
    expect(await detailLine()).toBe('Plain');
    await change({ detail: 'Next' });
    expect(await detailLine()).toBe('Next');
    expect(faults).toEqual([]);
  });

  const focused = () =>
    page.evaluate(() => {
      const { activeElement, body } = document;
      return activeElement === body ? 'nothing' : activeElement?.textContent?.trim();
    });
  const focusOutside = () =>
    page.evaluate(() => (window as unknown as ChangesWindow).testPage.focusOutside());
  const rebinds = [
    ['CopyButton', {}, { label: 'Copy it' }, 'Copy it'],
    ['ErrorNote', { buttonLabel: 'Try again' }, { buttonLabel: 'Run it' }, 'Run it'],
    ['FilterBar', {}, { count: '{shown}/{total} rows, {caption}' }, 'All'],
    ['ModeSwitch', {}, { dark: 'Night', light: 'Night' }, 'Night'],
  ] as const;

  it.each(rebinds)('%s keeps the focus when it binds again', async (name, given, values, text) => {
    await show(name, given);
    await page.locator('button').first().focus();
    await change(values);
    expect(await focused()).toBe(text);
    expect(faults).toEqual([]);
  });

  it.each(rebinds)('%s leaves the focus on a control outside it', async (name, given, values) => {
    await show(name, given);
    await focusOutside();
    await change(values);
    expect(await focused()).toBe('Outside');
  });

  it('a component that comes back takes no focus from a control that the user chose', async () => {
    await show('CopyButton');
    await copyButton().focus();
    await change({ away: true });
    expect(await copyButton().isVisible()).toBe(false);
    await focusOutside();
    await change({ away: false });
    expect(await copyButton().isVisible()).toBe(true);
    expect(await focused()).toBe('Outside');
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

  it('a Disclosure keeps the state of the user until the app gives a new one', async () => {
    const isOpen = () => page.locator('details').evaluate((root: HTMLDetailsElement) => root.open);
    await show('Disclosure', { open: true });
    await page.locator('summary').focus();
    for (const [key, open] of [
      ['Enter', false],
      ['Space', true],
      ['Enter', false],
    ] as const) {
      await page.keyboard.press(key);
      expect([await isOpen(), await focused()]).toEqual([open, 'How the total is counted']);
    }
    await change({ label: 'How the store counts' });
    expect(await isOpen()).toBe(false);
    await change({ open: false });
    await change({ open: true });
    expect(await isOpen()).toBe(true);
    expect(faults).toEqual([]);
  });
});
