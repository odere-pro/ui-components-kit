import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, openBrowser, openPage } from './site.mjs';

const WIDE = { width: 1440, height: 900 };
const LAPTOP = { width: 1000, height: 800 };
const PHONE = { width: 390, height: 844 };
const BAR = 55;
const TAB = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (options, run) => {
  const page = await openPage(browser, '/pattern/top-bar/', options);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const nav = page.locator('.ui-app-nav');
  try {
    await run({
      page,
      bar: page.locator('header[data-slot="top"]'),
      inBar: nav.locator('[data-part="list"] a:visible'),
      more: nav.locator('[data-part="more-button"]'),
      inMore: nav.locator('[data-part="more-list"] a:visible'),
      tools: nav.locator('[data-ui-mode] > button'),
    });
    assert.deepEqual(errors, []);
  } finally {
    await page.context().close();
  }
};

const focused = (locator) => locator.evaluate((element) => element === document.activeElement);
const sideways = (page) =>
  page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    if (scrollWidth <= clientWidth) return [];
    const wide = [...document.querySelectorAll('body *')]
      .filter((element) => element.getBoundingClientRect().right > clientWidth)
      .map((element) => `${element.localName} ${element.getBoundingClientRect().right}`);
    return [`${scrollWidth} of ${clientWidth}`, ...wide];
  });
const ALL = Array.from({ length: 9 }, (_, index) => `Warehouse ${index + 1}`);
const texts = async (links) => (await links.allInnerTexts()).map((text) => text.trim());

describe('S-1 the top bar of an app on a wide screen', () => {
  test('each link is in the bar or under More, 1 time, and the current link is in the bar', () =>
    visit({ viewport: WIDE }, async ({ page, bar, inBar, more, inMore }) => {
      for (const width of [1440, 1200, 1000, 900]) {
        await page.setViewportSize({ width, height: 800 });
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done())));
        const shown = await texts(inBar);
        assert.ok(shown.includes('Warehouse 9'), `the current link at ${width} px`);
        assert.equal((await bar.boundingBox()).height, BAR);
        assert.deepEqual(await sideways(page), [], `${width} px`);
        const rest = [];
        if (await more.isVisible()) {
          await more.click();
          rest.push(...(await texts(inMore)));
          await page.keyboard.press('Escape');
        }
        assert.deepEqual([...shown, ...rest].sort(), ALL, `${width} px`);
      }
    }));

  test('Tab goes through the skip link, the links, More with its list, and the tools', () =>
    visit({ viewport: LAPTOP }, async ({ page, inBar, more, inMore, tools }) => {
      const next = async (locator, what) => {
        await page.keyboard.press(TAB);
        assert.equal(await focused(locator), true, what);
      };
      await next(page.locator('.ui-frame > a'), 'the skip link');
      for (let index = 0; index < (await inBar.count()); index += 1)
        await next(inBar.nth(index), `link ${index}`);
      await next(more, 'the button More');
      await page.keyboard.press('Enter');
      assert.equal(await more.getAttribute('aria-expanded'), 'true');
      for (let index = 0; index < (await inMore.count()); index += 1)
        await next(inMore.nth(index), `link ${index} under More`);
      await next(tools, 'the mode switch');
      await next(page.locator('main a').first(), 'the first link of the page');
      assert.equal(await inMore.count(), 0, 'the list closes after the focus leaves it');
    }));

  test('Escape closes the list, and the focus goes back to More', () =>
    visit({ viewport: LAPTOP }, async ({ page, more, inMore }) => {
      await more.focus();
      await page.keyboard.press('Space');
      await page.keyboard.press(TAB);
      assert.equal(await focused(inMore.first()), true);
      await page.keyboard.press('Escape');
      assert.equal(await inMore.count(), 0);
      assert.equal(await focused(more), true);
    }));

  test('the bar stays at the top, and does not cover the target of a link', () =>
    visit({ viewport: LAPTOP }, async ({ page, bar }) => {
      await page.locator('main a').first().click();
      await page.waitForFunction(() => window.scrollY > 0);
      assert.equal((await bar.boundingBox()).y, 0);
      const top = await page
        .locator('#warehouse-7')
        .evaluate((target) => target.getBoundingClientRect().top);
      assert.ok(top >= BAR - 1, `the target is at ${top}`);
    }));

  test('Tab back to a control above the screen puts it under the bar, not behind it', () =>
    visit({ viewport: LAPTOP }, async ({ page }) => {
      const link = page.locator('main a').first();
      await page.locator('#warehouse-9').evaluate((target) => {
        target.tabIndex = -1;
        target.focus();
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
      await page.keyboard.press(browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab');
      assert.equal(await focused(link), true);
      await page.waitForFunction(() => document.activeElement.getBoundingClientRect().top >= 0);
      const top = await link.evaluate((target) => target.getBoundingClientRect().top);
      assert.ok(top >= BAR - 1, `the link is at ${top}`);
    }));

  test('with no script the bar scrolls to the side, and the page does not', () =>
    visit({ viewport: LAPTOP, javaScriptEnabled: false }, async ({ page, bar, inBar, more }) => {
      assert.equal(await more.isVisible(), false);
      assert.equal(await inBar.count(), ALL.length);
      assert.equal((await bar.boundingBox()).height, BAR);
      assert.deepEqual(await sideways(page), []);
      const list = page.locator('[data-part="list"]');
      assert.ok(await list.evaluate((element) => element.scrollWidth > element.clientWidth));
    }));
});

describe('S-5 the top bar of an app on a phone', () => {
  test('the menu holds each link, and the tools stay in the bar', () =>
    visit({ viewport: PHONE }, async ({ page, bar, inBar, more, tools }) => {
      const menu = page.locator('[data-part="menu-button"]');
      assert.equal(await inBar.count(), 0);
      assert.equal(await more.isVisible(), false);
      assert.equal(await tools.isVisible(), true);
      assert.equal((await bar.boundingBox()).height, BAR);
      await menu.click();
      assert.deepEqual(await texts(inBar), ALL);
      await page.setViewportSize({ width: 320, height: 640 });
      assert.deepEqual(await sideways(page), []);
    }));

  test('with no script each link is in the flow, above the content', () =>
    visit({ viewport: PHONE, javaScriptEnabled: false }, async ({ page, inBar }) => {
      assert.equal(await inBar.count(), ALL.length);
      const [last, title] = [
        await inBar.last().boundingBox(),
        await page.locator('h1').boundingBox(),
      ];
      assert.ok(title.y >= last.y + last.height, `the title is at ${title.y}`);
    }));
});
