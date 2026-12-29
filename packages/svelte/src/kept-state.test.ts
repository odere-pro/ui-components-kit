import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.ts';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a component keeps the state of its script and the focus of the user', () => {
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
  const focused = () =>
    page.evaluate(() => {
      const { activeElement: held } = document;
      const part = held?.closest<HTMLElement>('[data-id]')?.dataset.id ?? '';
      return `${held?.tagName ?? ''} ${part}`.trim();
    });
  const attribute = (selector: string, name: string) =>
    page.locator(selector).first().getAttribute(name);

  const regions = (north: string) => [
    { value: 'a', label: north },
    { value: 'b', label: 'South' },
  ];

  it('MultiSelect stays open with its focus after new labels and texts', async () => {
    await show('MultiSelect', {
      options: regions('North'),
      values: [],
      countLabel: '{count} regions',
      required: true,
      requiredMessage: 'Choose',
    });
    await page.locator('button[data-part="control"]').click();
    await page.getByRole('checkbox', { name: 'North' }).check();
    await change({
      options: regions('North (3)'),
      countLabel: '{count} places',
      noneLabel: 'No place',
      requiredMessage: 'Choose 1 place',
    });
    const box = page.getByRole('checkbox', { name: 'North (3)' });
    expect(await box.evaluate((input) => input === document.activeElement)).toBe(true);
    expect(await page.locator('[data-part="panel"]').isVisible()).toBe(true);
    const summary = async () => (await page.locator('[data-part="summary"]').textContent())?.trim();
    expect(await summary()).toBe('North (3)');
    await page.getByRole('checkbox', { name: 'South' }).check();
    await box.uncheck();
    await page.getByRole('checkbox', { name: 'South' }).uncheck();
    expect(await summary()).toBe('No place');
    expect(await box.evaluate((input: HTMLInputElement) => input.validationMessage)).toBe(
      'Choose 1 place',
    );
    expect(faults).toEqual([]);
  });

  const city = {
    options: ['Oslo', 'Rome'],
    optionsOnly: true,
    unknownMessage: 'Choose a city of the list.',
    invalidLabel: 'Invalid.',
    help: 'The city of the store',
  };
  const writeWrong = async (text: string) => {
    await page.locator('input').fill(text);
    await page.locator('input').press('Tab');
    await expect.poll(() => page.locator('[data-ui-unknown] > span').isVisible()).toBe(true);
  };
  const unknownId = () => attribute('[data-part="message"][data-ui-unknown]', 'id');

  it('Autocomplete keeps the link to its error when the message and the help change', async () => {
    await show('Autocomplete', city);
    await writeWrong('Pariss');
    const id = await unknownId();
    for (const values of [
      { message: 'Write a city.' },
      { help: undefined },
      { message: undefined },
    ]) {
      await change(values);
      expect((await attribute('input', 'aria-describedby'))?.split(' ')[0]).toBe(id);
      expect(await attribute('input', 'aria-invalid')).toBe('true');
      expect(await page.locator('[data-part="message"]:visible').count()).toBe(1);
    }
    expect(faults).toEqual([]);
  });

  it('Autocomplete takes its error away when the app gives the text as an option', async () => {
    await show('Autocomplete', city);
    await writeWrong('Pariss');
    await change({ options: ['Oslo', 'Pariss'] });
    const input = page.locator('input');
    expect(await input.evaluate((control: HTMLInputElement) => control.validationMessage)).toBe('');
    expect(await page.locator('[data-part="message"]:visible').count()).toBe(0);
    expect(await attribute('input', 'aria-invalid')).toBeNull();
    expect(faults).toEqual([]);
  });

  it('Tooltip keeps its hint next to a new description of the control', async () => {
    await show('Tooltip', { describedBy: 'first' });
    const hint = await attribute('[role="tooltip"]', 'id');
    const describedBy = () => attribute('.ui-tooltip > button', 'aria-describedby');
    expect(await describedBy()).toBe(`first ${hint}`);
    await page.locator('.ui-tooltip > button').hover();
    await change({ describedBy: 'second' });
    await expect.poll(describedBy).toBe(`second ${hint}`);
    expect(await page.locator('[role="tooltip"]').isVisible()).toBe(true);
    await change({ describedBy: undefined });
    await expect.poll(describedBy).toBe(hint);
    expect(faults).toEqual([]);
  });

  const hunksWith = (...decisions: (string | undefined)[]) =>
    page.evaluate(
      (given) =>
        (window as unknown as ChangesWindow).testPage.hunksWith(
          ...given.map((decision) => decision ?? undefined),
        ),
      decisions,
    );

  it('InlineDiff says the count of each decision, also of the user', async () => {
    await show('InlineDiff', { hunks: await hunksWith(undefined, undefined) });
    await page.locator('[data-id="h1"] button[data-value="accept"]').click();
    await change({ hunks: await hunksWith(undefined, 'accepted') });
    const said = await page.locator('.ui-inline-diff > [data-ui-status]').textContent();
    expect(said).toMatch(/2 \S+ 2/);
    expect(faults).toEqual([]);
  });

  it('InlineDiff says the newest count when the app decides in the moment of the click', async () => {
    await show('InlineDiff', { hunks: await hunksWith(undefined, undefined) });
    const said = await page.evaluate(async () => {
      const { change: give, hunksWith: decide } = (window as unknown as ChangesWindow).testPage;
      document.querySelector<HTMLElement>('[data-id="h1"] button[data-value="accept"]')?.click();
      give({ hunks: decide(undefined, 'accepted') });
      for (let frame = 0; frame < 3; frame += 1) await new Promise(requestAnimationFrame);
      return document.querySelector('.ui-inline-diff > [data-ui-status]')?.textContent;
    });
    expect(said).toMatch(/2 \S+ 2/);
    expect(faults).toEqual([]);
  });

  it('InlineDiff gives the focus to the next hunk when the app takes a hunk away', async () => {
    const [one, two, three] = await hunksWith(undefined, undefined, undefined);
    await show('InlineDiff', { hunks: [one, two, three] });
    await page.locator('[data-id="h2"] button[data-value="accept"]').focus();
    await change({ hunks: [one, three] });
    await expect.poll(focused).toBe('BUTTON h3');
    await change({ hunks: [one] });
    await expect.poll(focused).toBe('BUTTON h1');
    expect(faults).toEqual([]);
  });

  const files = (...names: string[]) => names.map((file) => ({ file, added: 1, removed: 0 }));
  const marked = () =>
    page
      .locator('.ui-review-panel li > button[aria-current]')
      .evaluateAll((all) => all.map((one) => (one as HTMLElement).dataset.value));

  it('ReviewPanel keeps the mark on the file that the user chose', async () => {
    await show('ReviewPanel', { files: files('b.ts', 'c.ts'), currentFile: undefined });
    expect(await marked()).toEqual(['b.ts']);
    await change({ files: files('a.ts', 'b.ts', 'c.ts') });
    expect(await marked()).toEqual(['a.ts']);
    await page.locator('button[data-value="c.ts"]').click();
    await change({ files: files('0.ts', 'a.ts', 'c.ts') });
    expect(await marked()).toEqual(['c.ts']);
    await change({ files: files('0.ts', 'a.ts') });
    expect(await marked()).toEqual(['0.ts']);
    await change({ currentFile: 'a.ts' });
    expect(await marked()).toEqual(['a.ts']);
    expect(faults).toEqual([]);
  });

  it('ReviewPanel gives the focus to its title when the app takes the file away', async () => {
    await show('ReviewPanel', { files: files('a.ts', 'b.ts'), currentFile: undefined });
    await page.locator('button[data-value="b.ts"]').focus();
    await change({ files: files('a.ts') });
    await expect.poll(focused).toBe('H3');
    expect(faults).toEqual([]);
  });

  it('Slider keeps its last value when the app gives no value', async () => {
    await show('Slider');
    await change({ value: 30 });
    await change({ value: undefined });
    const input = page.locator('input');
    expect(await input.inputValue()).toBe('30');
    expect((await page.locator('output').textContent())?.trim()).toBe('30 km');
    await change({ value: 40 });
    expect(await input.inputValue()).toBe('40');
    expect(faults).toEqual([]);
  });

  it('Toast shows the same message again after the app cleared it', async () => {
    await show('Toast', { message: 'Saved', actionLabel: undefined });
    const toast = page.locator('.ui-toast');
    for (let turn = 0; turn < 2; turn += 1) {
      await expect.poll(() => toast.getAttribute('data-open')).toBe('');
      await page.locator('button[data-value="dismiss"]').click();
      expect(await toast.getAttribute('data-open')).toBeNull();
      await change({ message: undefined });
      await change({ message: 'Saved' });
    }
    await expect
      .poll(() => page.locator('.ui-toast > [role="status"]').textContent())
      .toBe('Saved');
    expect(faults).toEqual([]);
  });

  it('CardGrid keeps the chart in a card after a move, and follows a new list of the page', async () => {
    const list = (...values: string[]) => values.map((value) => ({ value, label: value }));
    const order = () =>
      page
        .locator('[data-part="cell"]')
        .evaluateAll((all) => all.map((one) => (one as HTMLElement).dataset.value));
    await show('CardGrid', { items: list('sales', 'orders', 'stock') });
    const chart = await page.locator('.ui-bar-chart').elementHandle();
    const later = page.locator('[data-value="sales"] [data-part="later"]');
    await later.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    expect(await order()).toEqual(['orders', 'stock', 'sales']);
    expect(await later.evaluate((button) => button === document.activeElement)).toBe(true);
    expect(await later.getAttribute('aria-disabled')).toBe('true');
    const isKept = () =>
      page.locator('.ui-bar-chart').evaluate((now, before) => now === before, chart);
    expect(await isKept()).toBe(true);
    await change({ items: list('stock', 'sales', 'orders') });
    expect(await order()).toEqual(['stock', 'sales', 'orders']);
    expect(await isKept()).toBe(true);
    await page.locator('[data-value="stock"] [data-part="remove"]').click();
    expect(await order()).toEqual(['sales', 'orders']);
    expect(faults).toEqual([]);
  });

  it('TagField keeps the entries of the user, and follows new values of the page', async () => {
    await show('TagField');
    const entries = () => page.locator('[data-part="entry"] > button').allInnerTexts();
    const field = page.locator('input[data-part="control"]');
    await field.fill('Lund');
    await field.press('Enter');
    const list = ['Deliveries', 'Returns', 'Opening hours', 'Lund'];
    expect(await entries()).toEqual(list);
    await change({ help: 'A new help text', required: true });
    expect(await entries()).toEqual(list);
    expect(await field.evaluate((input) => (input as HTMLInputElement).required)).toBe(false);
    expect(await field.inputValue()).toBe('');
    await change({ values: ['Stock'], name: 'word' });
    expect(await entries()).toEqual(['Stock']);
    const names = () =>
      page
        .locator('input')
        .evaluateAll((all) => all.map((input) => (input as HTMLInputElement).name));
    expect(await names()).toEqual(['', 'word']);
    await change({ help: 'One more help text' });
    expect(await names()).toEqual(['', 'word']);
    expect(await field.getAttribute('value')).toBe('Stock');
    expect(await field.inputValue()).toBe('');
    await page.locator('[data-part="entry"] > button').click();
    expect(await field.evaluate((input) => input === document.activeElement)).toBe(true);
    expect(await field.evaluate((input) => (input as HTMLInputElement).required)).toBe(true);
    expect(faults).toEqual([]);
  });
});
