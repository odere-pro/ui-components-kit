import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from '../src/test/browser-page.ts';
import type * as problemNote from './problem-note.ts';
import { noteOf } from './problem-note.ts';

type NoteWindow = Window & { testPage: typeof problemNote };

describe('noteOf', () => {
  it('reads the part and each problem of its props', () => {
    expect(noteOf('Composer: label: the text is empty; sendLabel: the text is empty')).toEqual({
      part: 'Composer',
      problems: ['label: the text is empty', 'sendLabel: the text is empty'],
    });
    expect(noteOf('TaskCard: texts.age: the text is empty')?.part).toBe('TaskCard');
    expect(noteOf('Menu: items[0].label: the text is empty')?.part).toBe('Menu');
  });

  it('leaves each other error in the red box of the framework', () => {
    expect(noteOf('Cannot read properties of null')).toBeUndefined();
    expect(noteOf('TypeError: a: b is not a function')).toBeUndefined();
    expect(noteOf('')).toBeUndefined();
  });
});

describe('the note in the error page of Storybook', () => {
  let page: TestPage['page'];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, close } = await openTestPage('../../.storybook/problem-note.ts'));
    const storybook = dirname(createRequire(import.meta.url).resolve('storybook/package.json'));
    const body = readFileSync(join(storybook, 'assets/server/base-preview-body.html'), 'utf8');
    await page.evaluate((html) => {
      document.body.innerHTML = html;
      (window as unknown as NoteWindow).testPage.showProblemsAsNote(document);
    }, body);
  }, 90_000);
  afterAll(() => close());

  const fail = (message: string) =>
    page.evaluate((text) => {
      const title = document.getElementById('error-message');
      if (title) title.textContent = text;
      document.body.className = 'sb-main-padded sb-show-errordisplay';
    }, message);
  const note = () => page.locator('[data-problem-note]');
  const native = () => page.locator('.sb-errordisplay_main').evaluate((box) => box.style.display);

  it('names the part and its problem, and gives them to a screen reader', async () => {
    await fail('Button: label: the text is empty');
    expect(await note().innerText()).toMatch(/Button waits .*\s+label: the text is empty/);
    expect(await native()).toBe('none');
    expect(await page.getByRole('status').textContent()).toContain('label: the text is empty');
  });

  it('shows the next problem in the same place', async () => {
    await fail('Badge: label: the text is empty');
    expect(await note().count()).toBe(1);
    expect(await note().innerText()).toContain('Badge');
  });

  it('goes away when the story draws again', async () => {
    await page.evaluate(() => (document.body.className = 'sb-main-padded sb-show-main'));
    expect(await note().count()).toBe(0);
    expect(await page.getByRole('status').textContent()).toBe('');
  });

  it('leaves another error in the page of Storybook', async () => {
    await fail('Cannot read properties of null');
    expect(await note().count()).toBe(0);
    expect(await native()).toBe('');
  });
});
