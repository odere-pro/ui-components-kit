import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as twoWayPage from './test/two-way-page.ts';

type TwoWayWindow = Window & { testPage: typeof twoWayPage };

describe('a form control with bind', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./two-way-page.ts'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => {
    faults.length = 0;
  });

  const show = (name: twoWayPage.PartName, way: twoWayPage.Way, start?: unknown) =>
    page.evaluate(
      ([part, bind, first]) => (window as unknown as TwoWayWindow).testPage.show(part, bind, first),
      [name, way, start] as const,
    );
  const now = () => page.evaluate(() => (window as unknown as TwoWayWindow).testPage.now());
  const give = (next: unknown) =>
    page.evaluate((value) => (window as unknown as TwoWayWindow).testPage.give(value), next);
  const add = (item: string) =>
    page.evaluate((value) => (window as unknown as TwoWayWindow).testPage.add(value), item);
  const reset = () => page.getByRole('button', { name: 'Reset' }).click();
  const eventually = (read: () => Promise<unknown>, value: unknown) =>
    expect.poll(read, { timeout: 3000 }).toEqual(value);
  const text = () => page.locator('[data-part="control"]').inputValue();
  const box = (name: string) => page.locator('label', { hasText: name }).locator('input');
  const ticked = () =>
    page
      .locator('input')
      .evaluateAll((all) =>
        (all as HTMLInputElement[]).filter(({ checked }) => checked).map(({ value }) => value),
      );
  const summary = async () => (await page.locator('[data-part="summary"]').textContent())?.trim();
  const openPanel = () => page.locator('button[data-part="control"]').click();

  describe.each(['Field', 'TextArea'] as const)('%s', (name) => {
    it('gives the text of the user to the app, and shows the text of the app', async () => {
      await show(name, 'value', 'first');
      expect(await text()).toBe('first');
      await page.locator('[data-part="control"]').fill('typed');
      expect(await now()).toBe('typed');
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
    });

    it('starts with no value', async () => {
      await show(name, 'value');
      expect(await text()).toBe('');
      await page.locator('[data-part="control"]').fill('typed');
      expect(await now()).toBe('typed');
      await give(undefined);
      expect(await text()).toBe('');
    });
  });

  it.each([
    ['Field', 'value'],
    ['OptionGroup', 'value'],
    ['CheckboxGroup', 'values'],
    ['Checkbox', 'checked'],
  ] as const)(
    '%s takes null as no value, and gives no value before the user does',
    async (name, way) => {
      await show(name, way, null);
      expect(await now()).toBeNull();
      expect(await ticked()).toEqual([]);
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
  });

  it('Field with no bind keeps the text of the user, as before', async () => {
    await show('Field', 'none', 'first');
    await page.locator('input').fill('typed');
    expect(await now()).toBe('first');
    expect(await text()).toBe('typed');
    await give('second');
    expect(await text()).toBe('typed');
    await reset();
    await eventually(text, 'second');
  });

  it('Autocomplete gives the option, also when the user wrote it with another case', async () => {
    await show('Autocomplete', 'value', 'Oslo');
    await page.locator('input').fill('malmo');
    expect(await now()).toBe('malmo');
    await page.locator('input').blur();
    await eventually(now, 'Malmö');
    await page.locator('input').fill('o');
    await page.getByRole('option', { name: 'Oslo' }).click();
    expect(await now()).toBe('Oslo');
    await give('Malmö');
    expect(await text()).toBe('Malmö');
  });

  it('Autocomplete takes its error away when the app gives a value of the list', async () => {
    const error = page.locator('[data-part="message"]:visible');
    const problem = () =>
      page.locator('input').evaluate((input: HTMLInputElement) => input.validationMessage);
    await show('Autocomplete', 'value', 'Oslo');
    await page.locator('input').fill('Pariss');
    await page.locator('input').blur();
    await eventually(() => error.count(), 1);
    await give('Rome');
    expect(await error.count()).toBe(1);
    await give('Malmö');
    expect([await text(), await problem(), await error.count()]).toEqual(['Malmö', '', 0]);
    expect(await page.locator('input').getAttribute('aria-invalid')).toBeNull();
    expect(faults).toEqual([]);
  });

  it('Select gives the option that shows, also when the app gave none', async () => {
    await show('Select', 'value');
    expect(await now()).toBe('north');
    await page.locator('select').selectOption('west');
    expect(await now()).toBe('west');
    await give('south');
    expect(await text()).toBe('south');
    await page.locator('select').selectOption('west');
    await reset();
    await eventually(text, 'south');
    await eventually(now, 'south');
  });

  it('Slider gives a number and keeps its text in step', async () => {
    const shown = async () => (await page.locator('output').textContent())?.trim();
    await show('Slider', 'value', 10);
    await page.locator('input').focus();
    await page.keyboard.press('ArrowRight');
    expect(await now()).toBe(11);
    expect(await shown()).toBe('11 km');
    await give(10);
    expect([await text(), await shown()]).toEqual(['10', '10 km']);
    expect(await page.locator('input').getAttribute('aria-valuetext')).toBe('10 km');
    await page.keyboard.press('End');
    expect(await now()).toBe(100);
    await reset();
    await eventually(now, 10);
    await eventually(shown, '10 km');
  });

  it('Slider keeps its last value when the app gives no value', async () => {
    await show('Slider', 'value', 10);
    await page.locator('input').focus();
    await page.keyboard.press('ArrowRight');
    await give(undefined);
    expect(await text()).toBe('11');
    await page.keyboard.press('ArrowRight');
    expect(await now()).toBe(12);
    await give(20);
    expect(await text()).toBe('20');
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
  });

  it('Option gives false when the user chooses another option of the group', async () => {
    await page.evaluate(() =>
      (window as unknown as TwoWayWindow).testPage.show('Option', 'checked', false),
    );
    await page.evaluate(() => {
      const other = document.createElement('input');
      Object.assign(other, { type: 'radio', name: 'town', id: 'other' });
      document.querySelector('form')?.append(other);
    });
    await box('Town').check();
    expect(await now()).toBe(true);
    await page.locator('#other').check();
    expect(await now()).toBe(false);
    await give(true);
    expect(await box('Town').isChecked()).toBe(true);
  });

  it('OptionGroup gives the value of the option', async () => {
    await show('OptionGroup', 'value');
    expect(await now()).toBeUndefined();
    await box('South').check();
    expect(await now()).toBe('south');
    await give('west');
    expect(await ticked()).toEqual(['west']);
    await give(undefined);
    expect(await ticked()).toEqual([]);
    await box('South').check();
    await reset();
    await eventually(now, undefined);
  });

  it('CheckboxGroup gives the list in the order of the options', async () => {
    await show('CheckboxGroup', 'values', ['west']);
    await box('North').check();
    expect(await now()).toEqual(['north', 'west']);
    await add('south');
    expect(await ticked()).toEqual(['north', 'south', 'west']);
    await box('West').uncheck();
    expect(await now()).toEqual(['north', 'south']);
    await give([]);
    expect(await ticked()).toEqual([]);
  });

  it.each(['CheckboxGroup', 'MultiSelect'] as const)(
    '%s lets the user untick a box that the app ticked',
    async (name) => {
      await show(name, 'values', []);
      if (name === 'MultiSelect') await openPanel();
      await give(['north', 'south', 'west']);
      await box('North').uncheck();
      await box('South').uncheck();
      await eventually(now, ['west']);
      await eventually(ticked, ['west']);
      expect(faults).toEqual([]);
    },
  );

  it('CheckboxGroup gives the first list back after a reset', async () => {
    await show('CheckboxGroup', 'values', ['west']);
    await box('North').check();
    await reset();
    await eventually(now, ['west']);
    await eventually(ticked, ['west']);
  });

  it('MultiSelect keeps its summary, its panel and its check in step', async () => {
    await show('MultiSelect', 'values', ['north']);
    await openPanel();
    await box('South').check();
    expect(await now()).toEqual(['north', 'south']);
    expect(await page.locator('[data-part="panel"]').isVisible()).toBe(true);
    expect(await summary()).toBe('2 towns');
    await give(['west']);
    expect(await ticked()).toEqual(['west']);
    expect(await summary()).toBe('West');
    const isValid = () =>
      page.locator('form').evaluate((form: HTMLFormElement) => form.checkValidity());
    expect(await isValid()).toBe(true);
    await give([]);
    expect(await summary()).toBe('None');
    expect(await isValid()).toBe(false);
    expect(faults).toEqual([]);
  });

  it('MultiSelect gives the first list back after a reset', async () => {
    await show('MultiSelect', 'values', ['north']);
    await openPanel();
    await box('South').check();
    await page.keyboard.press('Escape');
    await reset();
    await eventually(now, ['north']);
    await eventually(summary, 'North');
  });
});
