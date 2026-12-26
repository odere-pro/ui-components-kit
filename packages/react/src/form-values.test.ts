import { renderToString } from 'react-dom/server';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import * as valuesPage from './test/form-values-page.tsx';

type ValuesWindow = Window & { testPage: typeof valuesPage };

describe('a form control with a value of the app', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./form-values-page.tsx'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => {
    faults.length = 0;
  });

  const show = (name: valuesPage.PartName, way: valuesPage.Way, start?: unknown) =>
    page.evaluate(
      ([part, how, first]) => (window as unknown as ValuesWindow).testPage.show(part, how, first),
      [name, way, start] as const,
    );
  const now = () => page.evaluate(() => (window as unknown as ValuesWindow).testPage.now());
  const heard = () => page.evaluate(() => (window as unknown as ValuesWindow).testPage.heard());
  const give = (next: unknown) =>
    page.evaluate((value) => (window as unknown as ValuesWindow).testPage.give(value), next);
  const reset = () => page.getByRole('button', { name: 'Reset' }).click();
  const eventually = (read: () => Promise<unknown>, value: unknown) =>
    expect.poll(read, { timeout: 3000 }).toEqual(value);
  const text = () => page.locator('[data-part="control"]').inputValue();
  const box = (name: string) => page.locator('label', { hasText: name }).locator('input');

  describe.each(['Field'] as const)('%s', (name) => {
    it('gives the text of the user to the app 1 time, and shows the text of the app', async () => {
      await show(name, 'value', 'first');
      expect(await text()).toBe('first');
      await page.locator('[data-part="control"]').fill('typed');
      await page.locator('[data-part="control"]').blur();
      expect(await now()).toBe('typed');
      expect(await heard()).toEqual(['typed|typed']);
      expect(await text()).toBe('typed');
      await give('set');
      expect(await text()).toBe('set');
      await give('');
      expect(await text()).toBe('');
      expect(faults).toEqual([]);
    });

    it('gives the first value back after a reset of the form, also to the app', async () => {
      await show(name, 'value', 'first');
      await page.locator('[data-part="control"]').fill('typed');
      await reset();
      await eventually(text, 'first');
      await eventually(now, 'first');
      expect((await heard()).at(-1)).toBe('first|first');
    });

    it('starts with no value', async () => {
      await show(name, 'value');
      expect(await text()).toBe('');
      await page.locator('[data-part="control"]').fill('typed');
      expect(await now()).toBe('typed');
      await give(undefined);
      expect(await text()).toBe('');
    });

    it('keeps the text of the user with a defaultValue, and gives it to onChange', async () => {
      await show(name, 'defaultValue', 'first');
      expect(await text()).toBe('first');
      await page.locator('[data-part="control"]').fill('typed');
      expect(await text()).toBe('typed');
      expect(await heard()).toEqual(['typed']);
      await reset();
      await eventually(text, 'first');
      await eventually(heard, ['typed', 'first']);
    });
  });

  it.each([
    ['Field', 'value'],
    ['Checkbox', 'checked'],
  ] as const)(
    '%s takes null as no value, and gives no value before the user does',
    async (name, way) => {
      await show(name, way, null);
      expect(await now()).toBeNull();
      expect(await page.locator('input:checked').count()).toBe(0);
      await give(null);
      expect(faults).toEqual([]);
    },
  );

  it('Field shows the value that the app made of the text, and keeps the caret', async () => {
    await show('Field', 'upper', 'AB');
    const input = page.locator('input');
    await input.focus();
    await page.keyboard.press('Home');
    await page.keyboard.type('x');
    await eventually(text, 'XAB');
    expect(await now()).toBe('XAB');
    expect(await input.evaluate((shown: HTMLInputElement) => shown.selectionStart)).toBe(1);
  });

  it('Field shows the old value when the app refuses the text', async () => {
    await show('Field', 'refuse', 'first');
    await page.locator('input').fill('typed');
    await eventually(text, 'first');
    expect(await now()).toBe('first');
    await page.locator('input').fill('typed');
    await eventually(text, 'first');
  });

  it('Field shows the value that the app gives later', async () => {
    await show('Field', 'late', 'first');
    await page.locator('input').fill('typed');
    await eventually(now, 'typed');
    await eventually(text, 'typed');
  });

  it('Field with no onChange keeps the text of the user', async () => {
    await show('Field', 'none', 'first');
    await give('new');
    expect(await text()).toBe('new');
    await page.locator('input').fill('typed');
    expect(await now()).toBe('new');
    expect(await text()).toBe('typed');
    await give('second');
    expect(await text()).toBe('typed');
    await reset();
    await eventually(text, 'second');
  });

  it('Field gives the app the text that the user wrote before the page was ready', async () => {
    const html = renderToString(valuesPage.pageOf('Field', 'value', 'first'));
    await page.evaluate(
      ([server, typed]) =>
        (window as unknown as ValuesWindow).testPage.hydrateAfterTyping(server, typed),
      [html, 'typed'] as const,
    );
    expect(await text()).toBe('typed');
    expect(await now()).toBe('typed');
    expect(faults).toEqual([]);
  });

  it('Checkbox gives true and false', async () => {
    await show('Checkbox', 'checked', false);
    await box('Town').check();
    expect(await now()).toBe(true);
    await give(false);
    expect(await box('Town').isChecked()).toBe(false);
    await box('Town').check();
    await reset();
    await eventually(now, false);
    expect(faults).toEqual([]);
  });
});
