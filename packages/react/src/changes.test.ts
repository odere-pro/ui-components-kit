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
