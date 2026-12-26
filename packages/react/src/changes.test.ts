import { searchDialog } from '@odere-pro/ui-components-kit-core';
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
  const composer = () =>
    page.locator('.ui-composer').evaluate((form: HTMLFormElement) => ({
      words: form.querySelector('[data-ui-working] > span')?.textContent,
      stop: form.querySelector<HTMLElement>('button[data-value="stop"]')?.hidden === false,
      text: form.querySelector('textarea')?.value,
    }));

  it('Composer shows the words and Stop while an agent works, and keeps the text', async () => {
    const text = 'Count the orders';
    await show('Composer');
    await page.locator('textarea').fill(text);
    expect(await composer()).toEqual({ words: '', stop: false, text });
    await change({ working: 'agent-2 reads' });
    expect(await composer()).toEqual({ words: 'agent-2 reads', stop: true, text });
    await change({ working: undefined });
    expect(await composer()).toEqual({ words: '', stop: false, text });
    await change({ working: 'agent-2 counts' });
    expect(await composer()).toEqual({ words: 'agent-2 counts', stop: true, text });
    expect(faults).toEqual([]);
  });

  it('Composer moves the focus from Stop to the field when the agent stops', async () => {
    await show('Composer', { working: 'agent-2 reads' });
    const stop = page.locator('button[data-value="stop"]');
    await stop.focus();
    expect(await stop.evaluate((button) => button === document.activeElement)).toBe(true);
    await change({ working: undefined });
    expect(
      await page.locator('textarea').evaluate((field) => field === document.activeElement),
    ).toBe(true);
    expect(faults).toEqual([]);
  });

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

  it('Tooltip describes the control that the app draws again', async () => {
    await show('Tooltip');
    await change({ turn: 2 });
    const control = page.getByRole('button', { name: 'Copy 2' });
    await expect.poll(() => control.getAttribute('aria-describedby')).toMatch(/tooltip/);
    await page.keyboard.press('Tab');
    await expect.poll(() => page.getByRole('tooltip').isVisible()).toBe(true);
    expect(faults).toEqual([]);
  });

  it('Tooltip still shows its hint after a new render with a new text', async () => {
    await show('Tooltip');
    await change({ text: 'Copies the name of this run' });
    await page.keyboard.press('Tab');
    await expect.poll(() => page.getByRole('tooltip').isVisible()).toBe(true);
    expect(await page.getByRole('tooltip').textContent()).toBe('Copies the name of this run');
    expect(faults).toEqual([]);
  });

  it('Popover stays open after a new render with new children, and Escape closes it', async () => {
    await show('Popover');
    const trigger = page.locator('[data-ui-popover] > button');
    const panel = page.locator('[data-part="panel"]');
    await trigger.click();
    await change({ turn: 2 });
    expect(await panel.isVisible()).toBe(true);
    expect(await panel.innerText()).toContain('Step 2');
    expect(await trigger.getAttribute('aria-expanded')).toBe('true');
    await page.keyboard.press('Escape');
    await expect.poll(() => panel.isVisible()).toBe(false);
    await expect
      .poll(() => trigger.evaluate((button) => button === document.activeElement))
      .toBe(true);
    expect(faults).toEqual([]);
  });

  it('Menu chooses an entry that comes while the list is open', async () => {
    await show('Menu');
    await page.locator('[data-ui-menu] > button').click();
    const items = ['copy', 'pin', 'delete', 'share'].map((value) => ({ value, label: value }));
    await change({ items });
    expect(await page.getByRole('menu').isVisible()).toBe(true);
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await expect
      .poll(() => page.evaluate(() => (window as unknown as ChangesWindow).testPage.chosenValues()))
      .toEqual(['share']);
    expect(faults).toEqual([]);
  });

  const searchTrigger = () => page.locator('[data-ui-search-dialog] > button');
  const searchField = () => page.locator('dialog input');
  const options = () => page.locator('[role="option"] [data-part="name"]');
  const status = () => page.locator('dialog [role="status"]');
  const stores = () => [
    { label: 'Stores', items: [{ label: 'Uppsala', value: 'store-9', icon: 'home' }] },
  ];

  const searchRemote = async (text: string) => {
    await show('SearchDialog', searchDialog.fixtures.remote);
    await searchTrigger().click();
    await searchField().fill(text);
    await expect.poll(() => status().textContent()).toBe('Loading the results');
  };

  it('SearchDialog stays open while its filters change, and shows them after it closes', async () => {
    const filters = searchDialog.fixtures.default.filters ?? [];
    await show('SearchDialog');
    await searchTrigger().click();
    await searchField().fill('ord');
    await change({ filters: [...filters, { label: 'Tasks', value: 'tasks' }] });
    expect(await page.locator('dialog').isVisible()).toBe(true);
    expect(await searchField().inputValue()).toBe('ord');
    await page.locator('dialog button[data-value="dismiss"]').click();
    await expect
      .poll(() => page.locator('[data-part="filters"] button').count())
      .toBe(filters.length + 1);
    await expect
      .poll(() => searchTrigger().evaluate((button) => button === document.activeElement))
      .toBe(true);
    await searchTrigger().click();
    await page.getByRole('button', { name: 'Tasks' }).click();
    expect(await page.getByRole('button', { name: 'Tasks' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
    expect(faults).toEqual([]);
  });

  it('SearchDialog shows the new results of the app, with their icons', async () => {
    await searchRemote('up');
    await change({ groups: stores() });
    await expect.poll(() => options().allTextContents()).toEqual(['Uppsala']);
    expect(await page.locator('[role="option"] svg').count()).toBe(1);
    await expect.poll(() => status().textContent()).toBe('Results: 1');
    expect(faults).toEqual([]);
  });

  it('SearchDialog shows the results again from a new array with the same content', async () => {
    await searchRemote('up');
    await change({ groups: stores() });
    await expect.poll(() => options().allTextContents()).toEqual(['Uppsala']);
    await searchField().fill('upp');
    await expect.poll(() => options().count()).toBe(0);
    await change({ groups: stores() });
    await expect.poll(() => options().allTextContents()).toEqual(['Uppsala']);
    expect(faults).toEqual([]);
  });

  it('SearchDialog keeps the marked result after a new array with the same content', async () => {
    await show('SearchDialog');
    await searchTrigger().click();
    await page.keyboard.press('ArrowDown');
    const marked = await page.locator('[role="option"][aria-selected="true"]').elementHandle();
    await change({ groups: searchDialog.fixtures.default.groups });
    expect(
      await marked?.evaluate((node) => [node.isConnected, node.getAttribute('aria-selected')]),
    ).toEqual([true, 'true']);
    expect(faults).toEqual([]);
  });

  it('SearchDialog leaves the page with no error after a script wrote its results', async () => {
    await searchRemote('up');
    await change({ groups: stores() });
    await expect.poll(() => options().count()).toBe(1);
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.leave());
    expect(await page.locator('[data-ui-search-dialog]').count()).toBe(0);
    expect(faults).toEqual([]);
  });

  const toast = () => page.locator('[data-ui-toast]');
  const nextFrames = () =>
    page.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    );

  it('Toast shows a new message, and closes when the message goes', async () => {
    await show('Toast');
    await expect.poll(() => message().textContent()).toBe('Run stopped');
    await change({ message: 'Link copied' });
    await expect.poll(() => message().textContent()).toBe('Link copied');
    await change({ message: undefined });
    await expect.poll(() => message().textContent()).toBe('');
    expect(await toast().getAttribute('data-open')).toBeNull();
    expect(faults).toEqual([]);
  });

  it('Toast that the user closed stays closed after a new render with the same message', async () => {
    await show('Toast');
    await expect.poll(() => message().textContent()).toBe('Run stopped');
    await page.locator('[data-value="dismiss"]').click();
    await change({ message: 'Run stopped', closeLabel: 'Shut' });
    await nextFrames();
    expect(await message().textContent()).toBe('');
    expect(await toast().getAttribute('data-open')).toBeNull();
    expect(await page.locator('[data-value="dismiss"]').textContent()).toBe('Shut');
    expect(faults).toEqual([]);
  });

  it('Toast leaves the page with no error after a script wrote its text', async () => {
    await show('Toast');
    await expect.poll(() => message().textContent()).toBe('Run stopped');
    await change({ message: 'Link copied', actionLabel: 'Open' });
    await expect.poll(() => message().textContent()).toBe('Link copied');
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.leave());
    await nextFrames();
    expect(await toast().count()).toBe(0);
    expect(faults).toEqual([]);
  });
});
