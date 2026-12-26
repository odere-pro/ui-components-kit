import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, visit } from './site.mjs';

const WIDE = { viewport: { width: 1440, height: 900 } };
const CONTROLS = '.ui-frame > :is([data-part$="-handle"], [data-part$="-toggle"])';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const part = (page, selector) => page.locator(`.ui-frame > ${selector}`).first();
const widthOf = async (page) => Math.round((await part(page, 'aside').boundingBox()).width);

test('S-6 a new load gives the saved columns of the Frame back', () =>
  visit(
    browser,
    '/first/Frame/',
    async (page) => {
      const button = part(page, '[data-part="right-toggle"]').locator('button');
      assert.equal(await widthOf(page), 248);
      await part(page, '[data-part="left-handle"]').press('End');
      await button.click();
      await page.reload();
      await page.waitForFunction(() => document.documentElement.dataset.visits === '1');
      assert.equal(await widthOf(page), 377);
      assert.equal(await part(page, 'aside[data-slot="right"]').isVisible(), false);
      assert.equal(await button.getAttribute('aria-expanded'), 'false');
    },
    WIDE,
  ));

test('S-6 a page with no script has the first widths and no control', () =>
  visit(
    browser,
    '/first/Frame/',
    async (page) => {
      assert.equal(await widthOf(page), 248);
      assert.equal(await page.locator(CONTROLS).filter({ visible: true }).count(), 0);
    },
    { ...WIDE, javaScriptEnabled: false },
  ));
