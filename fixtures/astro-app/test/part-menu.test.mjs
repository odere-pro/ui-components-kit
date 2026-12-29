import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, openPage } from './site.mjs';

const MENU = 'On this page: Start';
const TOC = 'Sections of Start';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (width, run) => {
  const options = { viewport: { width, height: 900 }, javaScriptEnabled: false };
  const page = await openPage(browser, '/pattern/part-menu/', options);
  const { width: frame } = await page.locator('.ui-frame').boundingBox();
  await page.setViewportSize({ width: 2 * width - frame, height: 900 });
  try {
    await run(page);
  } finally {
    await page.context().close();
  }
};

const nav = (page, name) => page.getByRole('navigation', { name });
const trigger = (page) => page.locator('summary');

describe('the PartMenu on a page with no script', () => {
  test('DS-1 the keyboard opens the list, and a Link moves the focus to its section', () =>
    visit(390, async (page) => {
      await trigger(page).focus();
      await page.keyboard.press('Enter');
      await nav(page, MENU).waitFor();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await page.locator('#order:focus').waitFor();
      assert.equal(new URL(page.url()).hash, '#order');
      assert.ok(await nav(page, MENU).isVisible(), 'the list stays open');
    }));

  for (const width of [390, 1266])
    test(`L-1 at ${width} px the first Section is 34 px under what is above it`, () =>
      visit(width, async (page) => {
        const above = await page
          .locator(width === 390 ? 'details' : '#start > header')
          .boundingBox();
        const section = await page.locator('#count').boundingBox();
        assert.equal(section.y - above.y - above.height, 34);
      }));

  test('Q-1 at 1265 px the page has the PartMenu and not the Toc', () =>
    visit(1265, async (page) => {
      await trigger(page).click();
      assert.equal(await nav(page, MENU).count(), 1);
      assert.equal(await nav(page, TOC).count(), 0);
    }));

  test('Q-1 at 1266 px the page has the Toc, and the PartMenu has no place', () =>
    visit(1266, async (page) => {
      assert.equal(await nav(page, TOC).count(), 1);
      assert.equal(await trigger(page).boundingBox(), null);
      await page.locator('details').evaluate((menu) => menu.setAttribute('open', ''));
      assert.equal(await nav(page, MENU).count(), 0);
    }));
});
