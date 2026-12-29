import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, groundOf, rgbOf } from './pixels.mjs';
import { openBrowser, openPage } from './site.mjs';

const THEMES = ['light', 'dark', 'classic-light', 'classic-dark'];
const WIDTHS = [1440, 880, 390];
const HEIGHT = 900;
const MESH = ".ui-page-title > [data-part='mesh']";
const HIDE_TEXT =
  'main * { color: transparent !important; text-decoration: none !important; transition: none !important }';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (theme, width, run) => {
  const viewport = { width, height: HEIGHT };
  const page = await openPage(browser, `/pattern/landing/${theme}/`, { viewport });
  try {
    await page.evaluate(() => document.fonts.ready);
    await run(page);
  } finally {
    await page.context().close();
  }
};

const textsOnTheMesh = (page) =>
  page.evaluate((selector) => {
    const end = document.querySelector(selector).getBoundingClientRect().bottom;
    const main = document.querySelector('main');
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    const found = [];
    while (walker.nextNode()) {
      const { parentElement: parent, data } = walker.currentNode;
      if (data.trim() === '' || !parent.checkVisibility()) continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const { x, y, width, height } = range.getBoundingClientRect();
      if (width < 4 || height < 4 || y > end) continue;
      const { color, fontSize } = getComputedStyle(parent);
      const place = parent.closest('.ui-card') ? 'card' : 'mesh';
      const clip = { x, y, width, height };
      found.push({
        text: data.trim(),
        colour: color,
        size: Number.parseFloat(fontSize),
        place,
        clip,
      });
    }
    return found;
  }, MESH);

const boxOf = (page, selector) => page.locator(selector).boundingBox();

describe('Q-10 the landing area with a tall mesh', () => {
  for (const theme of THEMES)
    for (const width of WIDTHS)
      test(`C-5 each text on the tall mesh keeps its contrast, ${theme}, ${width} px`, () =>
        visit(theme, width, async (page) => {
          const { height } = await boxOf(page, MESH);
          assert.ok(height >= HEIGHT, `the mesh has ${height} px`);
          await page.setViewportSize({ width, height: Math.ceil(height) + 400 });
          await page.addStyleTag({
            content: `${MESH} { block-size: ${height}px !important; }`,
          });
          const texts = await textsOnTheMesh(page);
          assert.ok(
            texts.some(({ place }) => place === 'card'),
            'no Card is on the mesh',
          );
          await page.addStyleTag({ content: HIDE_TEXT });
          for (const { text, colour, size, clip } of texts) {
            const { darkest, lightest } = await groundOf(page, clip);
            const lowest = Math.min(
              ...[darkest, lightest].map((pixel) => contrast(rgbOf(colour), pixel)),
            );
            const least = size < 24 ? 4.5 : 3;
            assert.ok(lowest >= least, `"${text}" has ${lowest.toFixed(2)}:1, not ${least}:1`);
          }
        }));

  test('Q-10 the mesh covers no text of the content', () =>
    visit('light', 1440, async (page) => {
      const heading = page.locator('.ui-part h2');
      const { y } = await heading.boundingBox();
      assert.ok(y < HEIGHT, `the title of the Part is at ${y} px, under the mesh`);
      const ink = rgbOf(await heading.evaluate((title) => getComputedStyle(title).color));
      const { darkest } = await groundOf(page, await heading.boundingBox());
      assert.ok(contrast(darkest, ink) < 1.1, `the title is ${darkest}, not ${ink}`);
    }));

  for (const width of WIDTHS)
    test(`Q-10 the mesh takes no press and no space, ${width} px`, () =>
      visit('light', width, async (page) => {
        const title = page.locator('.ui-page-title');
        const high = () => page.evaluate(() => document.documentElement.scrollHeight);
        const tall = await high();
        await title.evaluate((element) => element.removeAttribute('data-tall-mesh'));
        assert.equal(await high(), tall, 'the height of the page');
        await title.evaluate((element) => element.setAttribute('data-tall-mesh', ''));
        await page.locator('.ui-card a').first().click();
        assert.equal(new URL(page.url()).hash, '#order');
      }));

  test('L-4 the focus ring of the main slot is over the tall mesh and the content', () =>
    visit('light', 1440, async (page) => {
      const { x, width } = await boxOf(page, 'main');
      const sides = [x + 3, x + width - 3].map((left) => ({
        x: Math.floor(left),
        y: 600,
        width: 1,
        height: 1,
      }));
      const grounds = async () => {
        const seen = [];
        for (const side of sides) seen.push((await groundOf(page, side)).darkest);
        return seen;
      };
      const before = await grounds();
      await page.locator('main').evaluate((main) => main.focus({ focusVisible: true }));
      for (const [index, pixel] of (await grounds()).entries())
        assert.ok(contrast(pixel, before[index]) >= 3, `side ${index} has no ring`);
    }));
});
