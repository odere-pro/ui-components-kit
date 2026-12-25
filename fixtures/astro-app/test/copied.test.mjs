import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CLEAN, faultsOf } from './faults.mjs';
import { openBrowser, openPage, pagesAtOnce } from './site.mjs';

const WIDE = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const ids = readdirSync(fileURLToPath(new URL('../dist/copied/', import.meta.url))).sort();

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const show = async (id, viewport) => {
  const page = await openPage(browser, `/copied/${id}/`, { viewport });
  const problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) problems.push(message.text());
  });
  try {
    await page.reload();
    assert.ok(await page.locator('body *').count());
    assert.deepEqual(await faultsOf(page), CLEAN);
    assert.deepEqual(problems, []);
  } finally {
    await page.context().close();
  }
};

describe('the code from the Code panel works in an app', { concurrency: pagesAtOnce }, () => {
  test('there is a page for each example, composition and screen', () => {
    assert.ok(ids.filter((id) => id.endsWith('-example--example')).length > 60);
    assert.ok(ids.filter((id) => id.startsWith('examples-')).length >= 7);
  });

  for (const id of ids)
    test(`${id} shows with no fault, wide and on a phone`, async () => {
      for (const viewport of [WIDE, PHONE]) await show(id, viewport);
    });
});
