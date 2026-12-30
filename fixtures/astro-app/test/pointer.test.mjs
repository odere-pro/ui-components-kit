import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, openPage } from './site.mjs';
import { assertLook } from './look.mjs';
import { scrollTo } from './scripts.mjs';

const FILL = '--ui-color-fill-quiet';
const QUIET = '.ui-button:not([data-seal], [aria-pressed="true"])';
const same = (selector, look) => ({ selector, rest: look, hover: look, held: look });
const looks = {
  'a quiet Button': {
    selector: `${QUIET}:enabled`,
    rest: { background: FILL },
    hover: { background: `${FILL}-hover` },
    held: { background: `${FILL}-pressed` },
  },
  'a seal Button': {
    selector: '.ui-button[data-seal]:enabled',
    rest: { background: '--ui-color-seal', filter: 'none' },
    hover: { background: '--ui-color-seal', filter: 'brightness(1.06)' },
    held: { background: '--ui-color-seal', filter: 'brightness(0.94)' },
  },
  'a pressed Button': {
    selector: '.ui-button[aria-pressed="true"]:enabled',
    rest: { background: '--ui-color-text' },
    hover: { background: '--ui-color-text' },
    held: { background: '--ui-color-text' },
  },
  'a disabled Button': {
    selector: `${QUIET}:disabled`,
    rest: { background: FILL },
    hover: { background: FILL },
    held: { background: FILL },
  },
  'a Link': {
    selector: '.ui-link[data-sample="Link"]',
    rest: { line: '--ui-color-seal' },
    hover: { line: '--ui-color-strong' },
    held: { line: '--ui-color-strong' },
  },
  'a link of an AppNav': {
    selector: '.ui-app-nav a:not([aria-current])',
    rest: { background: 'rgba(0, 0, 0, 0)', text: '--ui-color-muted' },
    hover: { background: FILL, text: '--ui-color-text' },
    held: { background: FILL, text: '--ui-color-text' },
  },
  'the current link of an AppNav': {
    selector: '.ui-app-nav a[aria-current="page"]',
    rest: { background: '--ui-color-page', text: '--ui-color-text' },
    hover: { background: '--ui-color-page', text: '--ui-color-text' },
    held: { background: '--ui-color-page', text: '--ui-color-text' },
  },
  'a row of a ProgressLog': {
    selector: '.ui-progress-log summary',
    rest: { background: 'rgba(0, 0, 0, 0)' },
    hover: { background: FILL },
    held: { background: FILL },
  },
  'a row of a Table': {
    selector: '.ui-table tbody > tr:not([data-part="detail-row"])',
    rest: { background: 'rgba(0, 0, 0, 0)' },
    hover: { background: '--ui-color-surface' },
    held: { background: '--ui-color-surface' },
  },
  'a column name that sorts': {
    selector: '.ui-table th:not([aria-sort]) > [data-ui-sort]:enabled:not([aria-disabled])',
    rest: { text: '--ui-color-muted' },
    hover: { text: '--ui-color-text' },
    held: { text: '--ui-color-text' },
  },
  'a row name that chooses its row': {
    selector: '.ui-table [data-ui-choose-row]:enabled',
    rest: { line: '--ui-color-seal' },
    hover: { line: '--ui-color-strong' },
    held: { line: '--ui-color-strong' },
  },
  'a closed WorkSummary': {
    selector: '.ui-work-summary[aria-expanded="false"]',
    rest: { background: 'rgba(0, 0, 0, 0)', text: '--ui-color-muted' },
    hover: { background: 'rgba(0, 0, 0, 0)', text: '--ui-color-text' },
    held: { background: 'rgba(0, 0, 0, 0)', text: '--ui-color-text' },
  },
  'an open WorkSummary': same('.ui-work-summary[aria-expanded="true"]', {
    background: '--ui-color-text',
    text: '--ui-color-page',
  }),
  'a Field': same('.ui-field input:enabled:not([aria-invalid])', {
    cursor: 'text',
    edge: '--ui-color-subtle',
  }),
  'a TextArea': same('.ui-text-area textarea:enabled:not([aria-invalid])', {
    cursor: 'text',
    edge: '--ui-color-subtle',
  }),
  'a FileField': same('.ui-file-field input:enabled:not([aria-invalid])', {
    cursor: 'pointer',
    edge: '--ui-color-subtle',
  }),
  'the button of a FileField': {
    selector: '.ui-file-field input:enabled:not([aria-invalid])',
    pseudo: '::file-selector-button',
    rest: { background: FILL },
    hover: { background: `${FILL}-hover` },
    held: { background: `${FILL}-pressed` },
  },
  'the button of a disabled FileField': {
    ...same('.ui-file-field input:disabled', { background: FILL }),
    pseudo: '::file-selector-button',
  },
  'a Slider': same('.ui-slider input:enabled', { cursor: 'pointer', opacity: '1' }),
  'a disabled Slider': same('.ui-slider input:disabled', { cursor: 'default' }),
  'a Select': same('.ui-select select:enabled:not([aria-invalid])', {
    cursor: 'pointer',
    edge: '--ui-color-subtle',
  }),
  'a MultiSelect': same('.ui-multi-select button:enabled:not([data-invalid])', {
    cursor: 'pointer',
    edge: '--ui-color-subtle',
  }),
  'a disabled Select': same('.ui-select select:disabled', { cursor: 'default', opacity: '1' }),
  'a disabled Field': same('.ui-field input:disabled', {
    cursor: 'default',
    edge: '--ui-color-subtle',
  }),
  'a Checkbox': same('.ui-checkbox:has(:enabled)', { cursor: 'pointer', opacity: '1' }),
  'a disabled Checkbox': same('.ui-checkbox:has(:disabled)', { cursor: 'default', opacity: '0.4' }),
  'an Option': same('.ui-option:has(:enabled)', { cursor: 'pointer', opacity: '1' }),
  'a disabled Option': same('.ui-option:has(:disabled)', { cursor: 'default', opacity: '0.4' }),
  'a Composer': same('.ui-composer textarea', { cursor: 'text' }),
};

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

for (const mode of ['light', 'dark'])
  describe(`the real pointer, ${mode}`, () => {
    let page;
    before(async () => {
      page = await openPage(browser, '/media/', { reducedMotion: 'reduce' });
      await page.evaluate((value) => (document.documentElement.dataset.mode = value), mode);
    });
    after(() => page.context().close());

    for (const [name, { selector, pseudo, rest, hover, held }] of Object.entries(looks))
      test(`${name} shows rest, hover and held`, async () => {
        const target = page.locator(selector).filter({ visible: true }).first();
        await target.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        await assertLook(target, rest, 'rest', pseudo);
        await target.hover();
        await assertLook(target, hover, 'hover', pseudo);
        await page.mouse.down();
        await assertLook(target, held, 'held', pseudo);
        await page.mouse.move(0, 0);
        await page.mouse.up();
        await assertLook(target, rest, 'rest again', pseudo);
      });
  });

for (const mode of ['light', 'dark'])
  test(`an entry of an open Menu shows rest, hover and held, ${mode}`, async () => {
    const page = await openPage(browser, '/overlays/', { reducedMotion: 'reduce' });
    await page.evaluate((value) => (document.documentElement.dataset.mode = value), mode);
    await page.locator('#more > button').click();
    const none = 'rgba(0, 0, 0, 0)';
    for (const [value, hover, held] of [
      ['copy', FILL, `${FILL}-pressed`],
      ['pin', none, none],
    ]) {
      const target = page.locator(`#more [data-value="${value}"]`);
      await page.mouse.move(0, 0);
      await assertLook(target, { background: none }, `${value}, rest`);
      await target.hover();
      await assertLook(target, { background: hover }, `${value}, hover`);
      await page.mouse.down();
      await assertLook(target, { background: held }, `${value}, held`);
      await page.mouse.move(0, 0);
      await page.mouse.up();
    }
    await page.context().close();
  });

for (const mode of ['light', 'dark'])
  test(`the close button of a Dialog shows rest, hover and held, ${mode}`, async () => {
    const page = await openPage(browser, '/media/', { reducedMotion: 'reduce' });
    await page.evaluate((value) => (document.documentElement.dataset.mode = value), mode);
    const root = page.locator('.ui-dialog[data-close-only]').first();
    await root.evaluate((dialog) => dialog.showModal());
    const target = root.locator(':scope > [data-value="dismiss"]');
    for (const [state, act, fill] of [
      ['rest', () => page.mouse.move(0, 0), FILL],
      ['hover', () => target.hover(), `${FILL}-hover`],
      ['held', () => page.mouse.down(), `${FILL}-pressed`],
    ]) {
      await act();
      await assertLook(target, { background: '--ui-color-surface' }, state);
      await assertLook(target, { background: fill }, `${state}, fill`, '::before');
    }
    await page.context().close();
  });

for (const mode of ['light', 'dark'])
  test(`a result of an open SearchDialog shows rest, hover and held, ${mode}`, async () => {
    const page = await openPage(browser, '/plain/SearchDialog/', { reducedMotion: 'reduce' });
    await page.evaluate((value) => (document.documentElement.dataset.mode = value), mode);
    const root = page.locator('[data-sample="SearchDialog"]').first();
    await root.locator(':scope > button').click();
    const target = root.locator('[data-part="result"]').first();
    for (const [state, act, background, text] of [
      ['rest', () => page.mouse.move(0, 0), 'rgba(0, 0, 0, 0)', '--ui-color-muted'],
      ['hover', () => target.hover(), FILL, '--ui-color-text'],
      ['held', () => page.mouse.down(), `${FILL}-pressed`, '--ui-color-text'],
    ]) {
      await act();
      await assertLook(target, { background }, state);
      for (const part of ['context', 'end'])
        await assertLook(target.locator(`[data-part="${part}"]`), { text }, `${state}, ${part}`);
    }
    await page.context().close();
  });

test('a finger gets taller results in the SearchDialog than a mouse, and no hints', async () => {
  for (const [hasTouch, height] of [
    [false, 34],
    [true, 55],
  ]) {
    const page = await openPage(browser, '/plain/SearchDialog/', { hasTouch, isMobile: hasTouch });
    const root = page.locator('[data-sample="SearchDialog"]').first();
    await root.locator(':scope > button').click();
    const box = await root.locator('[data-part="result"]').first().boundingBox();
    assert.equal(Math.round(box.height), height);
    assert.equal(await root.locator('[data-part="hints"]').isVisible(), !hasTouch);
    await page.context().close();
  }
});

test('a finger gets taller rows in the Toc and the PartNav than a mouse', async () => {
  const rowsWith = async (options) => {
    const page = await openPage(browser, '/pattern/document/', options);
    await scrollTo(page, 'start-install');
    const sizes = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.blockSize = 'var(--ui-height-large)';
      document.body.append(probe);
      const large = probe.getBoundingClientRect().height;
      const lowest = (selector) =>
        Math.min(
          ...[...document.querySelectorAll(selector)]
            .map((row) => row.getBoundingClientRect().height)
            .filter((height) => height > 0),
        );
      return { large, toc: lowest('.ui-toc li'), partNav: lowest('.ui-part-nav li') };
    });
    await page.context().close();
    return sizes;
  };
  const mouse = await rowsWith({});
  const finger = await rowsWith({ hasTouch: true, isMobile: true });
  for (const name of ['toc', 'partNav']) {
    assert.ok(finger[name] >= finger.large, `${name}: ${finger[name]} px`);
    assert.ok(mouse[name] < mouse.large, `${name} with a mouse: ${mouse[name]} px`);
  }
});

test('the sign after a title shows with the pointer on the title, and always for a finger', async () => {
  const shown = (link) => link.evaluate((element) => getComputedStyle(element).opacity);
  for (const [hasTouch, rest] of [
    [false, '0'],
    [true, '1'],
  ]) {
    const page = await openPage(browser, '/pattern/document/', { hasTouch, isMobile: hasTouch });
    const title = page.locator('#start-install > h3');
    await page.mouse.move(0, 0);
    assert.equal(await shown(title.locator('a')), rest);
    await title.hover();
    assert.equal(await shown(title.locator('a')), '1');
    await page.context().close();
  }
});
