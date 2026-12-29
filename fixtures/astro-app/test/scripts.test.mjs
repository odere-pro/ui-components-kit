import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { agentParts, components, layouts } from '@odere-pro/ui-components-kit-core';
import { followLink, goBack, openBrowser, openPage, pagesAtOnce } from './site.mjs';
import { checks, works } from './scripts.mjs';

const PACKAGE = new URL(
  '../node_modules/@odere-pro/ui-components-kit-astro/src/components/',
  import.meta.url,
);
const names = [...components, ...layouts, ...agentParts].map(({ name }) => name).sort();

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (path, run) => {
  const page = await openPage(browser, path);
  try {
    await run(page);
  } finally {
    await page.context().close();
  }
};

test('L-10 the samples hold each component of the package', () => {
  assert.equal(names.length, 80);
  assert.deepEqual(readdirSync(PACKAGE).sort(), names);
});

test('M-21 each component with a script has a check', () => {
  const scripted = names.filter((name) =>
    /<script>|\bfilledLabel\b/.test(
      readFileSync(new URL(`${name}/${name}.astro`, PACKAGE), 'utf8'),
    ),
  );
  assert.deepEqual(Object.keys(checks).sort(), scripted);
});

describe('each component of the package', { concurrency: pagesAtOnce }, () => {
  for (const name of names)
    test(`L-10 a page shows 2 of the ${name}`, () =>
      visit(`/plain/${name}/`, async (page) => {
        const samples = page.locator(`[data-sample="${name}"]`);
        assert.equal(await samples.count(), 2);
        assert.deepEqual(
          await samples.evaluateAll((roots) =>
            roots.map(
              (root) =>
                root.hidden ||
                root.matches('dialog:not([open])') ||
                root.getClientRects().length > 0,
            ),
          ),
          [true, true],
        );
      }));

  for (const name of Object.keys(checks)) {
    test(`M-21 the script of the ${name} works on a page with no router`, () =>
      visit(`/plain/${name}/`, (page) => works(page, name)));

    test(`M-8 the script of the ${name} works after each page change`, () =>
      visit(`/first/${name}/`, async (page) => {
        await works(page, name);
        await followLink(page);
        assert.match(page.url(), /\/second\//);
        await works(page, name);
        await goBack(page);
        assert.match(page.url(), /\/first\//);
        await works(page, name);
      }));

    test(`M-8 the script of the ${name} works when the first page has no ${name}`, () =>
      visit('/first/Badge/', async (page) => {
        await followLink(page, `/second/${name}/`);
        await works(page, name);
      }));
  }
});

test('M-19 the ModeSwitch restores the saved mode on a new load', () =>
  visit('/plain/ModeSwitch/', async (page) => {
    const mode = () => page.evaluate(() => document.documentElement.dataset.mode);
    const pressed = () =>
      page.locator('[data-ui-mode] > button').first().getAttribute('aria-pressed');
    for (const saved of ['light', 'dark']) {
      while ((await mode()) !== saved)
        await page.locator('[data-ui-mode] > button').first().click();
      await page.reload();
      assert.equal(await mode(), saved);
      assert.equal(await pressed(), String(saved === 'dark'));
    }
  }));

test('M-8 the ModeSwitch keeps the mode at the swap, before the new page shows', () =>
  visit('/first/ModeSwitch/', async (page) => {
    await page.locator('[data-ui-mode] > button').first().click();
    const mode = await page.evaluate(() => {
      document.addEventListener('astro:after-swap', () => {
        window.modeAtSwap = document.documentElement.dataset.mode;
      });
      return document.documentElement.dataset.mode;
    });
    await followLink(page);
    assert.equal(await page.evaluate(() => window.modeAtSwap), mode);
  }));
