import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openBrowser, openPage, pagesAtOnce } from './site.mjs';

const WIDE = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const folder = (name) => fileURLToPath(new URL(`../dist/${name}/`, import.meta.url));
const examples = readdirSync(folder('example')).sort();
const patterns = readdirSync(folder('pattern-example')).sort();

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (path, viewport, run) => {
  const page = await openPage(browser, path, { viewport });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  try {
    await run(page);
    assert.deepEqual(errors, []);
  } finally {
    await page.context().close();
  }
};

const faultsOf = (page) =>
  page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(({ id }) => id);
    const twice = ids.filter((id, index) => ids.indexOf(id) !== index);
    const names = ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for'];
    const missing = names.flatMap((name) =>
      [...document.querySelectorAll(`[${name}]`)]
        .flatMap((element) => element.getAttribute(name).split(/\s+/))
        .filter((id) => id !== '' && document.getElementById(id) === null),
    );
    const { scrollWidth, clientWidth } = document.documentElement;
    return { twice, missing, sideways: scrollWidth > clientWidth };
  });

const CLEAN = { twice: [], missing: [], sideways: false };

describe('the examples that the facts show', { concurrency: pagesAtOnce }, () => {
  test('there is a page for each example and each pattern', () => {
    assert.ok(examples.length > 40);
    assert.deepEqual(patterns, [
      'agent-chat',
      'agent-task-view',
      'app-screen',
      'document-page',
      'filter-a-table',
    ]);
  });

  for (const name of examples)
    test(`${name} shows with no fault, wide and on a phone`, async () => {
      for (const viewport of [WIDE, PHONE])
        await visit(`/example/${name}/`, viewport, async (page) => {
          assert.ok(await page.locator('body *').count());
          assert.deepEqual(await faultsOf(page), CLEAN);
        });
    });

  for (const name of patterns)
    test(`the pattern ${name} shows with no fault, wide and on a phone`, async () => {
      for (const viewport of [WIDE, PHONE])
        await visit(`/pattern-example/${name}/`, viewport, async (page) => {
          assert.equal(await page.locator('h1').count(), 1);
          assert.equal(await page.locator('main').count(), 1);
          assert.deepEqual(await faultsOf(page), CLEAN);
        });
    });
});

describe('the example of the Field', () => {
  test('a wrong value shows its message after the send, and a correct one takes it away', () =>
    visit('/example/Field/', WIDE, async (page) => {
      const store = page.getByRole('textbox', { name: 'Store name (required)' });
      const send = page.getByRole('button', { name: 'Save the store' });
      const message = page.getByText('Invalid. Write a store name with no spaces. Use a hyphen.');
      assert.equal(await message.isVisible(), false);
      await send.click();
      await message.waitFor();
      assert.equal(await store.getAttribute('aria-invalid'), 'true');
      assert.equal(await store.evaluate((element) => element === document.activeElement), true);
      assert.deepEqual(await faultsOf(page), CLEAN);
      await store.fill('store-1');
      await send.click();
      await message.waitFor({ state: 'hidden' });
      assert.equal(await store.getAttribute('aria-invalid'), null);
    }));
});

describe('the pattern app screen', () => {
  test('the filter changes the rows and the count', () =>
    visit('/pattern-example/app-screen/', WIDE, async (page) => {
      const rows = page.locator('#orders tbody tr:visible');
      assert.equal(await rows.count(), 3);
      await page.getByRole('button', { name: 'Fail', exact: true }).click();
      assert.equal(await rows.count(), 1);
      await page.getByText('1 of 3 rows in Open orders').waitFor();
    }));
});

describe('the pattern filter a table', () => {
  test('a chip filters the Table with a button in each row, and not the other table', () =>
    visit('/pattern-example/filter-a-table/', WIDE, async (page) => {
      const rows = page.locator('#orders-table tbody tr:visible');
      assert.equal(await rows.count(), 3);
      await page.getByRole('button', { name: 'Waiting', exact: true }).click();
      assert.deepEqual(await rows.locator('button').allInnerTexts(), ['Open 1042', 'Open 1040']);
      await page.getByText('2 of 3 rows in Orders of today').waitFor();
      assert.equal(await page.locator('#checks-table tbody tr:visible').count(), 3);
    }));
});

describe('the pattern chat with an agent', () => {
  test('a message shows, the agent answers and the composer rests', () =>
    visit('/pattern-example/agent-chat/', WIDE, async (page) => {
      const messages = page.locator('#messages > li');
      const start = await messages.count();
      await page.getByRole('textbox').fill('Count the open orders');
      await page.keyboard.press('Enter');
      await page.getByText('agent-2 reads the orders').first().waitFor();
      assert.equal(await messages.count(), start + 1);
      await page.getByText('I read "Count the open orders"').waitFor();
      assert.equal(await messages.count(), start + 2);
      assert.equal(await page.getByRole('button', { name: 'Stop the agent' }).isVisible(), false);
    }));

  test('the stop button ends the work with no answer', () =>
    visit('/pattern-example/agent-chat/', WIDE, async (page) => {
      const messages = page.locator('#messages > li');
      const start = await messages.count();
      await page.getByRole('textbox').fill('Count the open orders');
      await page.keyboard.press('Enter');
      await page.getByRole('button', { name: 'Stop the agent' }).click();
      await page.waitForTimeout(1200);
      assert.equal(await messages.count(), start + 1);
    }));

  test('the chat and the change are 2 columns wide and 1 column on a phone', async () => {
    const columns = (page) =>
      page
        .locator('.work')
        .evaluate(
          (element) =>
            new Set([...element.children].map((part) => part.getBoundingClientRect().left)).size,
        );
    await visit('/pattern-example/agent-chat/', WIDE, async (page) =>
      assert.equal(await columns(page), 2),
    );
    await visit('/pattern-example/agent-chat/', PHONE, async (page) =>
      assert.equal(await columns(page), 1),
    );
  });
});

describe('the pattern agent task view', () => {
  test('a card opens the review of its own task', () =>
    visit('/pattern-example/agent-task-view/', WIDE, async (page) => {
      await page.getByRole('button', { name: 'Open the review' }).nth(1).click();
      assert.equal(await page.locator('#tasks').isVisible(), false);
      assert.equal(await page.locator('#review-title').isVisible(), true);
      assert.equal(await page.locator('#review-orders').isVisible(), false);
    }));
});
