import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a component that stays on the page while its props change', () => {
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
  const say = (text: string) =>
    page.evaluate((given) => (window as unknown as ChangesWindow).testPage.setMessage(given), text);
  const message = () => page.locator('[data-part="message"]');

  it('a form part shows the new message of the app after a message of a script', async () => {
    await show('Field');
    await say('');
    expect(await message().isVisible()).toBe(false);
    await change({ message: 'The server has this name.' });
    expect(await message().innerText()).toContain('The server has this name.');
    expect(await page.locator('input').getAttribute('aria-invalid')).toBe('true');
    await say('Too short.');
    await change({ message: 'Too long.' });
    expect(await message().innerText()).toMatch(/Invalid\.\s+Too long\./);
    expect(faults).toEqual([]);
  });

  it('a form part keeps the space before a new message of the app', async () => {
    await show('Field');
    await change({ message: 'Too long.' });
    expect(await message().textContent()).toMatch(/Invalid\.\s+Too long\./);
  });

  it.each([
    ['no message', { message: undefined }, 0],
    ['no word', { invalidLabel: undefined, message: 'Too long.' }, 1],
    ['no word and no message', { invalidLabel: undefined, message: undefined }, 0],
  ])(
    'a form part goes to %s after a message of a script, and leaves the page with no error',
    async (_, values, count) => {
      await show('Field');
      await say('Too short.');
      await change(values);
      expect(await message().filter({ visible: true }).count()).toBe(count);
      await page.evaluate(() => (window as unknown as ChangesWindow).testPage.leave());
      expect(await page.locator('input').count()).toBe(0);
      expect(faults).toEqual([]);
    },
  );

  const copyButton = () => page.locator('.ui-copy-button > button');
  const copyLabel = () => page.locator('[data-ui-copy-label]');
  const liveText = () => page.locator('[data-ui-copy-live] > span');
  const showCode = (code: string | undefined, key?: string) =>
    page.evaluate(
      ([text, id]) => (window as unknown as ChangesWindow).testPage.showCode(text, id),
      [code, key] as const,
    );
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
    await showCode(undefined);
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

  it('a new ref gets the root, and the behaviour stays bound', async () => {
    const seen = await page.evaluate(() =>
      (window as unknown as ChangesWindow).testPage.openWithNewRef(),
    );
    expect(seen.slice(0, 2)).toEqual(['first gone', 'second DIALOG']);
    expect(seen.slice(-2)).toEqual(['open true', 'bound ']);
    expect(faults).toEqual([]);
  });

  it('a ref object holds the root, and holds nothing after the component leaves', async () => {
    const seen = await page.evaluate(() =>
      (window as unknown as ChangesWindow).testPage.refObject(),
    );
    expect(seen).toEqual(['DIALOG', 'null']);
  });
});
