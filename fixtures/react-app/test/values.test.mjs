import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { followLink, frames, goBack, openBrowser, visit } from './site.mjs';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const FIRST = {
  title: 'Orders',
  note: 'None',
  town: 'Oslo',
  day: 'friday',
  kind: 'short',
  share: 50,
  copy: true,
  paper: false,
  teams: ['north'],
  stores: ['north'],
};
const CHANGED = {
  title: 'Stores',
  note: 'Late',
  town: 'Malmö',
  day: 'monday',
  kind: 'long',
  share: 80,
  copy: false,
  paper: true,
  teams: ['north', 'south'],
  stores: ['north', 'south'],
};

const report = async (page) => JSON.parse(await page.locator('#report').innerText());

const fill = async (page) => {
  await page.locator('#title input').fill('Stores');
  await page.locator('#note textarea').fill('Late');
  await page.locator('#town input').fill('Malmö');
  await page.locator('#day select').selectOption('monday');
  await page.locator('#kind').getByText('Long').click();
  await page.locator('#share input').fill('80');
  await page.locator('#copy input').uncheck();
  await page.locator('#paper input').check();
  await page.locator('#teams').getByText('South').click();
  await page.locator('#stores button').click();
  await page.locator('#stores').getByText('South').click();
  await page.keyboard.press('Escape');
};

describe('the controls with value and onChange', () => {
  for (const build of ['dist', 'dist/dev'])
    test(`${build}: the app and each control have the same value`, () =>
      visit(
        browser,
        '/values/',
        async (page) => {
          const works = async () => {
            assert.deepEqual(await report(page), FIRST);
            await fill(page);
            assert.deepEqual(await report(page), CHANGED);
            await page.locator('#again').click();
            assert.equal(await page.locator('#title input').inputValue(), 'Again');
            assert.equal(await page.locator('#share output').innerText(), '10% of the orders');
            assert.equal(await page.locator('#stores button').innerText(), 'No store');
            assert.equal(await page.locator('#copy input').isChecked(), true);
            assert.equal(await page.locator('#paper input').isChecked(), false);
          };
          await works();
          await followLink(page);
          await goBack(page);
          await works();
        },
        { build },
      ));

  test('a reset gives the first values back to the controls and to the app', () =>
    visit(browser, '/values/', async (page) => {
      await fill(page);
      await page.locator('#reset').click();
      await page.locator('#share output').getByText('50% of the orders').waitFor();
      await page.locator('#stores button').getByText('North').waitFor();
      await frames(page);
      assert.deepEqual(await report(page), FIRST);
    }));

  test('the app gets a text that the user wrote before the scripts ran', () =>
    visit(browser, '/none/', async (page) => {
      await page.addInitScript(() => {
        new MutationObserver((_, watch) => {
          const input = document.querySelector('#title input');
          if (!input) return;
          watch.disconnect();
          input.value = 'Early';
        }).observe(document, { childList: true, subtree: true });
      });
      await page.goto('http://localhost/values/');
      await page.waitForFunction(() => document.documentElement.dataset.visits === '1');
      assert.equal(await page.locator('#title input').inputValue(), 'Early');
      assert.equal((await report(page)).title, 'Early');
    }));
});
