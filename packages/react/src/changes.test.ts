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

  const stopDefault = (event: string) =>
    page.evaluate((name) => (window as unknown as ChangesWindow).testPage.stopDefault(name), event);
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  const status = () => page.locator('[data-ui-status]').textContent();

  it('ChangePreview moves the focus to its title and says the decision of the app', async () => {
    await show('ChangePreview');
    await stopDefault('apply');
    await page.locator('button[data-value="apply"]').click();
    expect(await focused()).toBe('Apply');
    await change({ decision: 'accepted' });
    expect(await focused()).toBe('Count only the open orders');
    expect(await status()).toBe(
      await page
        .locator('[data-ui-word]')
        .textContent()
        .then((text) => text?.trim()),
    );
    expect(await status()).not.toBe('');
  });

  it('ChangePreview keeps the status when the app stores the decision of the user', async () => {
    await show('ChangePreview');
    await page.evaluate(() => {
      document.querySelector<HTMLElement>('button[data-value="apply"]')?.click();
      (window as unknown as ChangesWindow).testPage.change({ decision: 'accepted' });
    });
    await expect.poll(status).toBe('Applied');
    expect(await focused()).toBe('Count only the open orders');
    expect(faults).toEqual([]);
  });

  it('InlineDiff moves the focus to Undo of the hunk and says the decision of the app', async () => {
    await show('InlineDiff');
    await stopDefault('accept');
    await page.locator('button[data-value="accept"]').first().click();
    const hunks = (...given: (string | undefined)[]) =>
      page.evaluate(
        (decisions) => {
          const { testPage } = window as unknown as ChangesWindow;
          return testPage.change({
            hunks: testPage.hunksWith(...decisions.map((decision) => decision ?? undefined)),
          });
        },
        given.map((decision) => decision ?? null),
      );
    const onButton = () =>
      page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.value);
    await hunks('accepted', undefined);
    expect(await onButton()).toBe('undo');
    expect(await status()).not.toBe('');
    await hunks(undefined, undefined);
    expect(await onButton()).toBe('accept');
    await stopDefault('acceptAll');
    await page.locator('button[data-value="acceptAll"]').click();
    await hunks('accepted', 'accepted');
    expect(await onButton()).toBe('undo');
    expect(faults).toEqual([]);
  });

  it('ReviewPanel moves the focus to its title when the app closes it', async () => {
    await show('ReviewPanel');
    await stopDefault('commit');
    await page.locator('button[data-value="commit"]').click();
    await change({ closed: true });
    expect(await focused()).toBe('Count only the open orders');
    expect(await status()).toBe('Committed');
  });

  it('ReviewPanel marks 1 file, also after the user chose another one', async () => {
    const files = ['a.ts', 'b.ts', 'c.ts'].map((file) => ({ file, added: 1, removed: 0 }));
    await show('ReviewPanel', { files, currentFile: 'a.ts' });
    await page.locator('button[data-value="b.ts"]').click();
    await change({ currentFile: 'c.ts' });
    const marked = page.locator('[aria-current]');
    expect(await marked.count()).toBe(1);
    expect(await marked.getAttribute('data-value')).toBe('c.ts');
  });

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
});
