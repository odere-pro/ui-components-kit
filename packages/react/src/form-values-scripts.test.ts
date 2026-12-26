import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as valuesPage from './test/form-values-page.tsx';

type ValuesWindow = Window & { testPage: typeof valuesPage };

describe('a form control that a script of core also writes', () => {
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
  const input = () => page.locator('[data-part="control"]');
  const text = () => input().inputValue();

  describe('Slider', () => {
    const shown = async () => (await page.locator('output').textContent())?.trim();
    const said = () => input().getAttribute('aria-valuetext');
    const all = async () => [await text(), await shown(), await said()];
    const press = async (key: string) => {
      await input().focus();
      await page.keyboard.press(key);
    };

    it('gives a number 1 time and keeps its text in step', async () => {
      await show('Slider', 'value', 10);
      await press('ArrowRight');
      expect(await now()).toBe(11);
      expect(await heard()).toEqual(['11|11']);
      expect(await shown()).toBe('11 km');
      await give(10);
      expect(await all()).toEqual(['10', '10 km', '10 km']);
      await press('End');
      expect(await now()).toBe(100);
      await reset();
      await eventually(now, 10);
      await eventually(all, ['10', '10 km', '10 km']);
      expect(faults).toEqual([]);
    });

    it('shows the old value when the app refuses the new one', async () => {
      await show('Slider', 'refuse', 10);
      await press('ArrowRight');
      await eventually(all, ['10', '10 km', '10 km']);
      expect(await now()).toBe(10);
    });

    it('keeps its value when the app gives null after a value', async () => {
      await show('Slider', 'value', 10);
      await give(null);
      expect(await all()).toEqual(['10', '10 km', '10 km']);
      expect(faults).toEqual([]);
    });

    it('keeps the value of the user with a defaultValue, and gives it to onChange', async () => {
      await show('Slider', 'defaultValue', 10);
      await press('ArrowRight');
      expect(await all()).toEqual(['11', '11 km', '11 km']);
      expect(await heard()).toEqual(['11']);
      await reset();
      await eventually(all, ['10', '10 km', '10 km']);
      await eventually(heard, ['11', '10']);
    });

    it('with no onChange keeps the value of the user', async () => {
      await show('Slider', 'none', 10);
      await press('ArrowRight');
      await give(20);
      expect(await all()).toEqual(['11', '11 km', '11 km']);
      await reset();
      await eventually(all, ['20', '20 km', '20 km']);
      expect(faults).toEqual([]);
    });
  });

  describe('Autocomplete', () => {
    const write = async (typed: string) => {
      await input().fill(typed);
      await input().press('Tab');
    };

    it('gives the option, also when the user wrote it with another case', async () => {
      await show('Autocomplete', 'value', 'Oslo');
      await input().fill('malmo');
      expect(await now()).toBe('malmo');
      await input().blur();
      await eventually(now, 'Malmö');
      expect(await heard()).toEqual(['malmo|malmo', 'Malmö|Malmö']);
      await input().fill('o');
      await page.getByRole('option', { name: 'Oslo' }).click();
      expect(await now()).toBe('Oslo');
      expect((await heard()).slice(2)).toEqual(['o|o', 'Oslo|Oslo']);
      await give('Malmö');
      expect(await text()).toBe('Malmö');
      expect(faults).toEqual([]);
    });

    it('shows the old text when the app refuses the new one', async () => {
      await show('Autocomplete', 'refuse', 'Oslo');
      await write('malmo');
      await eventually(text, 'Oslo');
      expect(await now()).toBe('Oslo');
    });

    it('takes null as no value, and gives no value before the user does', async () => {
      await show('Autocomplete', 'value', null);
      expect(await text()).toBe('');
      expect(await now()).toBeNull();
      expect(await heard()).toEqual([]);
      await give(null);
      expect(faults).toEqual([]);
    });

    it('keeps the text of the user with a defaultValue, and gives it to onChange', async () => {
      await show('Autocomplete', 'defaultValue', 'Oslo');
      await write('malmo');
      await eventually(text, 'Malmö');
      expect(await heard()).toEqual(['malmo', 'Malmö']);
      await reset();
      await eventually(text, 'Oslo');
      await eventually(heard, ['malmo', 'Malmö', 'Oslo']);
    });

    it('gives the first text back after a reset of the form, also to the app', async () => {
      await show('Autocomplete', 'value', 'Oslo');
      await write('malmo');
      await reset();
      await eventually(text, 'Oslo');
      await eventually(now, 'Oslo');
    });

    it('with no onChange keeps the text of the user', async () => {
      await show('Autocomplete', 'none', 'Oslo');
      await write('malmo');
      await give('Oslo');
      expect(await text()).toBe('Malmö');
      await reset();
      await eventually(text, 'Oslo');
      expect(faults).toEqual([]);
    });
  });

  describe('MultiSelect', () => {
    const box = (name: string) => page.getByRole('checkbox', { name });
    const panel = () => page.locator('[data-part="panel"]');
    const open = () => page.locator('button[data-part="control"]').click();
    const summary = () => page.locator('[data-part="summary"]').textContent();
    const ticked = () =>
      page
        .locator('input')
        .evaluateAll((boxes) =>
          (boxes as HTMLInputElement[]).filter((one) => one.checked).map((one) => one.value),
        );
    const isValid = () =>
      page.locator('form').evaluate((form: HTMLFormElement) => form.checkValidity());

    it('keeps its summary, its panel and its check in step, and tells the app 1 time', async () => {
      await show('MultiSelect', 'value', ['north']);
      await open();
      await box('South').check();
      expect(await now()).toEqual(['north', 'south']);
      expect(await heard()).toEqual(['south|north,south']);
      expect(await panel().isVisible()).toBe(true);
      expect(await summary()).toBe('2 towns');
      await give(['west']);
      expect(await ticked()).toEqual(['west']);
      expect(await summary()).toBe('West');
      expect(await isValid()).toBe(true);
      await give([]);
      expect(await summary()).toBe('None');
      expect(await isValid()).toBe(false);
      expect(faults).toEqual([]);
    });

    it('shows the old list when the app refuses the choice', async () => {
      await show('MultiSelect', 'refuse', ['north']);
      await open();
      await box('South').click();
      await eventually(ticked, ['north']);
      await eventually(summary, 'North');
      expect(await now()).toEqual(['north']);
    });

    it('takes null as no value, and gives no value before the user does', async () => {
      await show('MultiSelect', 'value', null);
      expect(await now()).toBeNull();
      expect(await ticked()).toEqual([]);
      expect(await summary()).toBe('None');
      await give(null);
      expect(await heard()).toEqual([]);
      expect(await isValid()).toBe(false);
      expect(faults).toEqual([]);
    });

    it('keeps the choice of the user with a defaultValue, and gives it to onChange', async () => {
      await show('MultiSelect', 'defaultValue', ['north']);
      await open();
      await box('South').check();
      expect(await ticked()).toEqual(['north', 'south']);
      expect(await summary()).toBe('2 towns');
      expect(await heard()).toEqual(['north,south']);
      await page.keyboard.press('Escape');
      await reset();
      await eventually(ticked, ['north']);
      await eventually(summary, 'North');
      await eventually(heard, ['north,south', 'north']);
    });

    it('gives the first list back after a reset', async () => {
      await show('MultiSelect', 'value', ['north']);
      await open();
      await box('South').check();
      await page.keyboard.press('Escape');
      await reset();
      await eventually(now, ['north']);
      await eventually(summary, 'North');
    });

    it('with no onChange shows a summary of the boxes after a new list of the app', async () => {
      await show('MultiSelect', 'none', ['north']);
      await open();
      await box('South').check();
      await give(['west']);
      expect(await ticked()).toEqual(['south', 'west']);
      expect(await summary()).toBe('2 towns');
      expect(await isValid()).toBe(true);
      await page.keyboard.press('Escape');
      await reset();
      await eventually(ticked, ['west']);
      await eventually(summary, 'West');
      expect(faults).toEqual([]);
    });
  });
});
