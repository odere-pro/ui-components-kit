import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a form control with a script that stays on the page while its props change', () => {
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

  const slid = async () => [
    await page.locator('input').inputValue(),
    await page.locator('output').textContent(),
    await page.locator('input').getAttribute('aria-valuetext'),
  ];

  it('Slider shows the value of the user after a new valueLabel and a lower max', async () => {
    await show('Slider');
    await page.locator('input').focus();
    await page.keyboard.press('ArrowRight');
    await change({ valueLabel: '{value} miles' });
    expect(await slid()).toEqual(['11', '11 miles', '11 miles']);
    await change({ max: 10 });
    expect(await slid()).toEqual(['10', '10 miles', '10 miles']);
    expect(faults).toEqual([]);
  });

  it('Slider with no onChange shows a new value that comes with new limits', async () => {
    await show('Slider');
    await change({ value: 0.3, max: 1, step: 0.1 });
    expect(await slid()).toEqual(['0.3', '0.3 km', '0.3 km']);
    expect(faults).toEqual([]);
  });

  it.each(['undefined', 'null'])(
    'Slider keeps its value when the app gives %s after a value',
    async (given) => {
      await show('Slider');
      await change({ value: 30 });
      await change({ value: given === 'null' ? null : undefined });
      expect(await slid()).toEqual(['30', '30 km', '30 km']);
      expect(faults).toEqual([]);
    },
  );

  it.each(['undefined', 'null'])(
    'Checkbox sends "on" again when the app gives %s after a value',
    async (given) => {
      await show('Checkbox', { value: '2184' });
      expect(await page.locator('input').inputValue()).toBe('2184');
      await change({ value: given === 'null' ? null : undefined });
      expect(await page.locator('input').getAttribute('value')).toBeNull();
      expect(await page.locator('input').inputValue()).toBe('on');
      await change({ value: '2185' });
      expect(await page.locator('input').inputValue()).toBe('2185');
      expect(faults).toEqual([]);
    },
  );

  it('Autocomplete takes a new autocomplete, and gives the native list back', async () => {
    await show('Autocomplete');
    const input = await page.locator('input').elementHandle();
    const attribute = (name: string) => input?.getAttribute(name);
    const list = await page.locator('datalist').getAttribute('id');
    expect(await attribute('autocomplete')).toBe('off');
    expect(await attribute('list')).toBeNull();
    await change({ autocomplete: 'address-level2' });
    expect(await attribute('autocomplete')).toBe('address-level2');
    expect(await attribute('list')).toBeNull();
    await change({ autocomplete: undefined });
    expect(await attribute('autocomplete')).toBe('off');
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.leave());
    expect(await attribute('list')).toBe(list);
    expect(await attribute('autocomplete')).toBeNull();
    expect(faults).toEqual([]);
  });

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
    expect(await box.isChecked()).toBe(false);
    expect(await isValid()).toBe(false);
    expect(faults).toEqual([]);
  });
});
