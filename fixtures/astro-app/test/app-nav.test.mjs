import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, openBrowser, openPage } from './site.mjs';

const PHONE = { width: 390, height: 844 };
const TAB = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
const TAB_BACK = browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (options, run) => {
  const page = await openPage(browser, '/pattern/app-nav/', options);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const nav = page.locator('.ui-app-nav');
  const parts = {
    page,
    bar: page.locator('[data-slot="left"]'),
    button: nav.locator('button[aria-expanded]'),
    list: nav.locator('ul'),
    links: nav.locator('li > a'),
    end: nav.locator('[data-part="end"] > button'),
  };
  try {
    await run(parts);
    assert.deepEqual(errors, []);
  } finally {
    await page.context().close();
  }
};

const focused = (locator) => locator.evaluate((element) => element === document.activeElement);

const openWithKey = async ({ page, button, list }, key) => {
  await button.focus();
  await page.keyboard.press(key);
  assert.equal(await list.isVisible(), true, `${key} opens the list`);
  assert.equal(await button.getAttribute('aria-expanded'), 'true');
  assert.equal(await focused(button), true, 'the focus stays on the button');
};

const boxInView = async (page, locator, height) => {
  const box = await locator.boundingBox();
  assert.ok(box.y >= 55 && box.y + box.height <= height, `the row is at ${box.y}`);
  const top = await page.evaluate(
    ([x, y]) => document.elementFromPoint(x, y).closest('a')?.getAttribute('href'),
    [box.x + box.width / 2, box.y + box.height / 2],
  );
  assert.equal(top, await locator.getAttribute('href'));
};

describe('S-5 the list of the AppNav under the real keyboard, on a phone', () => {
  test('the button comes after the skip link and the side slot, and Enter and Space open and close the list', () =>
    visit({ viewport: PHONE }, async (parts) => {
      const { page, bar, button, list } = parts;
      for (const stop of [page.locator('.ui-frame > a'), bar, button]) {
        await page.keyboard.press(TAB);
        assert.equal(await focused(stop), true);
      }
      assert.equal(await list.isVisible(), false);
      for (const key of ['Enter', 'Space']) {
        await openWithKey(parts, key);
        await page.keyboard.press(key);
        assert.equal(await list.isVisible(), false, `${key} closes the list`);
      }
    }));

  test('Escape closes the list and gives the focus back to the button', () =>
    visit({ viewport: PHONE }, async (parts) => {
      const { page, button, list, links } = parts;
      await openWithKey(parts, 'Enter');
      await page.keyboard.press(TAB);
      await page.keyboard.press(TAB);
      assert.equal(await focused(links.nth(1)), true);
      await page.keyboard.press('Escape');
      assert.equal(await list.isVisible(), false);
      assert.equal(await focused(button), true);
    }));

  test('Tab goes through each link in view, then closes the list as it leaves', () =>
    visit({ viewport: PHONE }, async (parts) => {
      const { page, list, links, end } = parts;
      await openWithKey(parts, 'Enter');
      for (let index = 0; index < (await links.count()); index += 1) {
        await page.keyboard.press(TAB);
        assert.equal(await focused(links.nth(index)), true, `link ${index}`);
        await boxInView(page, links.nth(index), PHONE.height);
      }
      await page.keyboard.press(TAB);
      assert.equal(await focused(end), true);
      assert.equal(await list.isVisible(), true);
      await page.keyboard.press(TAB);
      assert.equal(await list.isVisible(), false);
      const inMain = () => page.evaluate(() => !!document.activeElement.closest('main'));
      assert.equal(await inMain(), true);
      await page.keyboard.press(TAB_BACK);
      assert.equal(await focused(end), true);
      assert.equal(await list.isVisible(), false);
    }));

  test('Enter on a link goes to its place and closes the list', () =>
    visit({ viewport: PHONE }, async (parts) => {
      const { page, list, links } = parts;
      await openWithKey(parts, 'Enter');
      await links.nth(8).focus();
      await page.keyboard.press('Enter');
      assert.equal(await list.isVisible(), false);
      assert.equal(new URL(page.url()).hash, '#store-9');
    }));
});

describe('S-5 the list of the AppNav on the page', () => {
  test('the list scrolls by itself, and the page behind it stays', () =>
    visit({ viewport: PHONE }, async ({ page, button, list }) => {
      await button.click();
      const { y, height } = await list.boundingBox();
      assert.ok(Math.abs(y - 55) < 1 && y + height <= PHONE.height + 0.5, `${y} and ${height}`);
      await list.evaluate((element) => element.scrollTo({ top: 200, behavior: 'instant' }));
      assert.equal(await list.evaluate((element) => element.scrollTop), 200);
      assert.equal(await page.evaluate(() => window.scrollY), 0);
    }));

  test('with the mouse, a link is followed, and Escape closes the list', () =>
    visit({ viewport: PHONE }, async ({ page, button, list, links }) => {
      for (const start of ['mouse', 'keyboard']) {
        if (start === 'mouse') await button.click();
        else {
          await button.focus();
          await page.keyboard.press('Enter');
        }
        await links.nth(4).click();
        assert.equal(new URL(page.url()).hash, '#store-5', start);
        assert.equal(await list.isVisible(), false, start);
        await page.evaluate(() => history.replaceState(null, '', location.pathname));
      }
      await button.click();
      await page.keyboard.press('Escape');
      assert.equal(await list.isVisible(), false);
      assert.equal(await focused(button), true);
      await button.click();
      await button.click();
      assert.equal(await list.isVisible(), false);
    }));

  test('a press beside the links keeps the list open', () =>
    visit({ viewport: PHONE }, async ({ page, button, list }) => {
      await button.click();
      await page.mouse.click(5, 200);
      assert.equal(await list.isVisible(), true);
    }));

  test('a press on the page closes the list', () =>
    visit({ viewport: { width: 700, height: 1400 } }, async ({ page, button, list }) => {
      await button.click();
      await page.mouse.click(350, 1390);
      assert.equal(await list.isVisible(), false);
    }));

  test('the bar moves no content when the script starts', () =>
    visit({ viewport: PHONE }, async ({ page, bar }) => {
      assert.equal((await bar.boundingBox()).height, 55);
      const top = await page.locator('h1').evaluate((title) => title.getBoundingClientRect().top);
      assert.ok(top > 55 && top < 200, `the title is at ${top}`);
    }));

  test('with no script the list is in the flow, and no button shows', () =>
    visit({ viewport: PHONE, javaScriptEnabled: false }, async ({ page, button, list, links }) => {
      assert.equal(await button.isVisible(), false);
      assert.equal(await links.last().isVisible(), true);
      const [rows, title] = [await list.boundingBox(), await page.locator('h1').boundingBox()];
      assert.ok(title.y >= rows.y + rows.height, `the title is at ${title.y}`);
    }));

  test('S-1 the side column shows the list and the name, and no button', () =>
    visit({ viewport: { width: 1440, height: 900 } }, async ({ page, button, links }) => {
      assert.equal(await button.isVisible(), false);
      assert.equal(await links.first().isVisible(), true);
      assert.equal(await page.locator('[data-part="app-name"]').isVisible(), true);
      assert.equal(await page.locator('[data-part="page-name"]').isVisible(), false);
    }));
});
