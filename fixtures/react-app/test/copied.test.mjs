import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CLEAN, faultsOf } from './faults.mjs';
import { openBrowser, pagesAtOnce, visit } from './site.mjs';

const WIDE = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const ids = readdirSync(fileURLToPath(new URL('../dist/copied/', import.meta.url))).sort();

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

describe('the code from the Code panel works in an app', { concurrency: pagesAtOnce }, () => {
  test('there is a page for each example, composition and screen', () => {
    assert.ok(ids.filter((id) => id.endsWith('-example--example')).length > 60);
    assert.ok(ids.filter((id) => id.startsWith('examples-')).length >= 7);
  });

  for (const id of ids)
    test(`${id} hydrates and shows with no fault, wide and on a phone`, async () => {
      for (const viewport of [WIDE, PHONE])
        for (const build of ['dist', 'dist/dev'])
          await visit(
            browser,
            `/copied/${id}/`,
            async (page) => {
              assert.ok(await page.locator('body *').count());
              assert.deepEqual(await faultsOf(page), CLEAN);
            },
            { viewport, build },
          );
    });
});
