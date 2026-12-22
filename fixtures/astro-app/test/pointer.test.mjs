import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, openPage } from './site.mjs';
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
  'a row of a ProgressLog': {
    selector: '.ui-progress-log summary',
    rest: { background: 'rgba(0, 0, 0, 0)' },
    hover: { background: FILL },
    held: { background: FILL },
  },
  'a WorkSummary': {
    selector: '.ui-work-summary',
    rest: { text: '--ui-color-muted' },
    hover: { text: '--ui-color-text' },
    held: { text: '--ui-color-text' },
  },
  'a Field': same('.ui-field input:enabled:not([aria-invalid])', {
    cursor: 'text',
    edge: '--ui-color-subtle',
  }),
  'a disabled Field': same('.ui-field input:disabled', {
    cursor: 'default',
    edge: '--ui-color-subtle',
  }),
  'a Checkbox': same('.ui-checkbox:has(:enabled)', { cursor: 'pointer', opacity: '1' }),
  'a disabled Checkbox': same('.ui-checkbox:has(:disabled)', { cursor: 'default', opacity: '0.4' }),
};

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const lookOf = (target, wanted) =>
  target.evaluate((element, look) => {
    const { backgroundColor, borderTopColor, color, cursor, filter, opacity, textDecorationColor } =
      getComputedStyle(element);
    const probe = document.createElement('i');
    element.parentElement.append(probe);
    const colourOf = (value) => {
      const token = getComputedStyle(probe).getPropertyValue(value).trim();
      if (!CSS.supports('color', token)) throw new Error(`no colour token "${value}"`);
      probe.style.color = `var(${value})`;
      return getComputedStyle(probe).color;
    };
    const actual = {
      background: backgroundColor,
      cursor,
      edge: borderTopColor,
      filter,
      line: textDecorationColor,
      opacity,
      text: color,
    };
    const pairs = Object.entries(look).map(([key, value]) => [
      key,
      actual[key],
      value.startsWith('--') ? colourOf(value) : value,
    ]);
    probe.remove();
    return pairs;
  }, wanted);

const assertLook = async (target, wanted, state) => {
  for (const [key, actual, expected] of await lookOf(target, wanted))
    assert.equal(actual, expected, `${state}: ${key}`);
};

for (const mode of ['light', 'dark'])
  describe(`the real pointer, ${mode}`, () => {
    let page;
    before(async () => {
      page = await openPage(browser, '/media/', { reducedMotion: 'reduce' });
      await page.evaluate((value) => (document.documentElement.dataset.mode = value), mode);
    });
    after(() => page.context().close());

    for (const [name, { selector, rest, hover, held }] of Object.entries(looks))
      test(`${name} shows rest, hover and held`, async () => {
        const target = page.locator(selector).filter({ visible: true }).first();
        await target.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        await assertLook(target, rest, 'rest');
        await target.hover();
        await assertLook(target, hover, 'hover');
        await page.mouse.down();
        await assertLook(target, held, 'held');
        await page.mouse.move(0, 0);
        await page.mouse.up();
        await assertLook(target, rest, 'rest again');
      });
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
