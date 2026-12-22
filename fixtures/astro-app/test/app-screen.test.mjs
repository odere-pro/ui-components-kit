import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, groundOf, rgbOf } from './pixels.mjs';
import { openBrowser, openPage } from './site.mjs';

const THEMES = ['light', 'dark', 'classic-light', 'classic-dark'];
const WIDTHS = [1440, 900, 390];
const TEXTS = [
  { selector: '.ui-page-title > h1', least: () => 4.5 },
  { selector: '.ui-page-title > .ui-lead', least: (phone) => (phone ? 4.5 : 3) },
];

const near = (one, other) => one.every((value, index) => Math.abs(value - other[index]) < 3);

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (theme, width, run) => {
  const viewport = { width, height: 900 };
  const page = await openPage(browser, `/pattern/app-screen/${theme}/`, { viewport });
  try {
    await page.evaluate(() => document.fonts.ready);
    await run(page);
  } finally {
    await page.context().close();
  }
};

const textOf = async (page, selector) => {
  const text = page.locator(selector);
  const colour = rgbOf(await text.evaluate((element) => getComputedStyle(element).color));
  await text.evaluate((element) => element.style.setProperty('visibility', 'hidden'));
  return { colour, ground: await groundOf(page, await text.boundingBox()) };
};

describe('the pattern app screen', () => {
  for (const theme of THEMES)
    for (const width of WIDTHS)
      test(`S-2 each pixel of the mesh keeps the contrast of the text, ${theme}, ${width} px`, () =>
        visit(theme, width, async (page) => {
          const phone = width < 880;
          for (const { selector, least } of TEXTS) {
            const { colour, ground } = await textOf(page, selector);
            const lowest = Math.min(
              ...[ground.darkest, ground.lightest].map((pixel) => contrast(colour, pixel)),
            );
            assert.ok(lowest >= least(phone), `${selector} has ${lowest.toFixed(2)}:1`);
          }
          const { ground } = await textOf(page, TEXTS[0].selector);
          await page.addStyleTag({ content: '.ui-page-title svg { display: none; }' });
          const { ground: plain } = await textOf(page, TEXTS[0].selector);
          const grain = ground.step - plain.step;
          assert.equal(grain > 0.2, !phone, `the grain has a step of ${grain.toFixed(2)}`);
        }));

  for (const width of WIDTHS)
    test(`L-4 the focus ring of the main slot is in full view over the mesh, ${width} px`, () =>
      visit('light', width, async (page) => {
        const skip = page.locator('.ui-frame > a');
        await skip.focus();
        await page.keyboard.press('Enter');
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        const { ring, boxes } = await page.evaluate(() => {
          const main = document.querySelector('main');
          const { left, right } = main.getBoundingClientRect();
          const title = document.querySelector('.ui-page-title').getBoundingClientRect();
          const middle = title.top + title.height / 2;
          const style = getComputedStyle(document.documentElement);
          const probe = document.createElement('i');
          probe.style.color = style.getPropertyValue('--ui-color-focus');
          document.body.append(probe);
          const colour = getComputedStyle(probe).color;
          probe.remove();
          const box = (x, y) => ({ x: Math.floor(x), y: Math.floor(y), width: 1, height: 1 });
          const centre = (left + right) / 2;
          return {
            ring: colour,
            boxes: [box(left + 3, middle), box(right - 3, middle), box(centre, title.top + 3)],
          };
        });
        assert.ok(await page.locator('main').evaluate((main) => main.matches(':focus-visible')));
        for (const [index, box] of boxes.entries()) {
          const { darkest: pixel } = await groundOf(page, box);
          assert.ok(near(pixel, rgbOf(ring)), `side ${index}: ${pixel}, not ${ring}`);
        }
      }));
});
