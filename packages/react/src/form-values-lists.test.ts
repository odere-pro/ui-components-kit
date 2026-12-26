import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as valuesPage from './test/form-values-page.tsx';

type ValuesWindow = Window & { testPage: typeof valuesPage };

describe('a group with a value of the app', () => {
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
  const box = (name: string) => page.locator('label', { hasText: name }).locator('input');
  const ticked = () =>
    page
      .locator('input')
      .evaluateAll((all) =>
        (all as HTMLInputElement[]).filter(({ checked }) => checked).map(({ value }) => value),
      );

  it.each(['CheckboxGroup', 'OptionGroup'] as const)(
    '%s takes null as no value, and gives no value before the user does',
    async (name) => {
      await show(name, 'value', null);
      expect(await now()).toBeNull();
      expect(await ticked()).toEqual([]);
      await give(null);
      expect(await heard()).toEqual([]);
      expect(faults).toEqual([]);
    },
  );

  it('OptionGroup gives the value of the option 1 time', async () => {
    await show('OptionGroup', 'value');
    expect(await now()).toBeUndefined();
    await box('South').check();
    expect(await now()).toBe('south');
    expect(await heard()).toEqual(['south|south']);
    await give('west');
    expect(await ticked()).toEqual(['west']);
    await give(undefined);
    expect(await ticked()).toEqual([]);
    await box('South').check();
    await reset();
    await eventually(now, undefined);
    await eventually(ticked, []);
    expect(faults).toEqual([]);
  });

  it('OptionGroup shows the old option when the app refuses the choice', async () => {
    await show('OptionGroup', 'refuse', 'south');
    await box('West').click();
    await eventually(ticked, ['south']);
    expect(await now()).toBe('south');
  });

  it('OptionGroup keeps the choice of the user with a defaultValue, and gives it to onChange', async () => {
    await show('OptionGroup', 'defaultValue', 'south');
    expect(await ticked()).toEqual(['south']);
    await box('West').check();
    expect(await ticked()).toEqual(['west']);
    expect(await heard()).toEqual(['west']);
    await reset();
    await eventually(ticked, ['south']);
    await eventually(heard, ['west', 'south']);
  });

  it('OptionGroup with no onChange shows the new value of the app', async () => {
    await show('OptionGroup', 'none', 'north');
    await box('South').check();
    expect(await ticked()).toEqual(['south']);
    await give('west');
    expect(await ticked()).toEqual(['west']);
    await reset();
    await eventually(ticked, ['west']);
    expect(faults).toEqual([]);
  });

  it('OptionGroup with no onChange and no first value takes the value of the app as its first value', async () => {
    await show('OptionGroup', 'none');
    await box('South').check();
    await give('west');
    await reset();
    await eventually(ticked, ['west']);
    expect(faults).toEqual([]);
  });

  it('CheckboxGroup gives the list in the order of the options, 1 time for each action', async () => {
    await show('CheckboxGroup', 'value', ['west']);
    await box('North').check();
    expect(await now()).toEqual(['north', 'west']);
    expect(await heard()).toEqual(['north|north,west']);
    await give(['north', 'south', 'west']);
    expect(await ticked()).toEqual(['north', 'south', 'west']);
    await box('West').uncheck();
    expect(await now()).toEqual(['north', 'south']);
    expect(await heard()).toHaveLength(2);
    await give([]);
    expect(await ticked()).toEqual([]);
    expect(faults).toEqual([]);
  });

  it('CheckboxGroup tells the app 1 time when the app stores the list in another order', async () => {
    await show('CheckboxGroup', 'reversed', ['west']);
    await box('North').check();
    expect(await heard()).toEqual(['north|north,west']);
    expect(await now()).toEqual(['west', 'north']);
    expect(await ticked()).toEqual(['north', 'west']);
    expect(faults).toEqual([]);
  });

  it('CheckboxGroup gives the first list back after a reset', async () => {
    await show('CheckboxGroup', 'value', ['west']);
    await box('North').check();
    await reset();
    await eventually(now, ['west']);
    await eventually(ticked, ['west']);
  });

  it('CheckboxGroup shows the old list when the app refuses the choice', async () => {
    await show('CheckboxGroup', 'refuse', ['west']);
    await box('North').click();
    await eventually(ticked, ['west']);
    expect(await now()).toEqual(['west']);
  });

  it('CheckboxGroup keeps the choice of the user with a defaultValue, and gives it to onChange', async () => {
    await show('CheckboxGroup', 'defaultValue', ['west']);
    await box('North').check();
    expect(await ticked()).toEqual(['north', 'west']);
    expect(await heard()).toEqual(['north,west']);
    await reset();
    await eventually(ticked, ['west']);
    await eventually(heard, ['north,west', 'west']);
  });

  it('CheckboxGroup with no onChange adds the new list of the app to the choice of the user', async () => {
    await show('CheckboxGroup', 'none', ['west']);
    await box('North').check();
    await give(['south']);
    expect(await ticked()).toEqual(['north', 'south']);
    await reset();
    await eventually(ticked, ['south']);
    expect(faults).toEqual([]);
  });

  const shown = () =>
    page
      .locator('input, textarea, select')
      .evaluateAll((all) =>
        (all as HTMLInputElement[])
          .filter(({ type, checked }) => checked || !/^(checkbox|radio)$/.test(type))
          .map(({ value }) => value),
      );

  it.each([
    ['Autocomplete', 'Oslo', ['Oslo']],
    ['CheckboxGroup', ['south'], ['south']],
    ['Field', 'Oslo', ['Oslo']],
    ['MultiSelect', ['south'], ['south']],
    ['Option', true, ['yes']],
    ['OptionGroup', 'south', ['south']],
    ['Select', 'south', ['south']],
    ['TextArea', 'Oslo', ['Oslo']],
  ] as const)(
    '%s with no onChange shows the first value that comes after a start with no value',
    async (name, value, expected) => {
      await show(name, 'none');
      await give(value);
      expect(await shown()).toEqual(expected);
      expect(faults).toEqual([]);
    },
  );

  it('Field with no onChange and no first value keeps the text of the user', async () => {
    await show('Field', 'none');
    await page.locator('input').fill('typed');
    await give('new');
    expect(await shown()).toEqual(['typed']);
  });
});
