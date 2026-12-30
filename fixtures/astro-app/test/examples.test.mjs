import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CLEAN, faultsOf } from './faults.mjs';
import { openBrowser, openPage, pagesAtOnce } from './site.mjs';

const WIDE = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const folder = (name) => fileURLToPath(new URL(`../dist/${name}/`, import.meta.url));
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

const FIELD = '/copied/components-field-example--example/';

describe('the patterns that the facts show', { concurrency: pagesAtOnce }, () => {
  test('there is a page for each pattern', () => {
    assert.deepEqual(patterns, [
      'agent-chat',
      'agent-task-view',
      'app-screen',
      'document-page',
      'filter-a-table',
      'live-docs',
    ]);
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
    visit(FIELD, WIDE, async (page) => {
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

const focusedName = (page) =>
  page.evaluate(() => document.activeElement.getAttribute('name') ?? document.activeElement.role);

describe('the example of the ErrorSummary', () => {
  test('a send with errors gives the focus to the list, and each link goes to its field', () =>
    visit('/copied/components-error-summary-example--example/', PHONE, async (page) => {
      const summary = page.locator('.ui-error-summary');
      const send = page.getByRole('button', { name: 'Save the store' });
      assert.equal(await summary.isVisible(), false);
      await send.click();
      await page.getByRole('group', { name: 'Error: 2 fields need a change' }).waitFor();
      await page.waitForFunction(() => document.activeElement.matches('.ui-error-summary'));
      assert.deepEqual(await faultsOf(page), CLEAN);
      await page.getByRole('link', { name: 'Email address: Write' }).click();
      assert.equal(await focusedName(page), 'email');
      await page.keyboard.type('agent@example.com');
      await page.locator('[name="shop"]').fill('Store 1');
      assert.equal(await focusedName(page), 'shop');
      await send.click();
      await summary.waitFor({ state: 'hidden' });
    }));
});

describe('the example that chooses all', () => {
  test('the box above the group shows none, some and all, and changes each box', () =>
    visit('/copied/components-checkbox-choose-all--default/', WIDE, async (page) => {
      const all = page.getByRole('checkbox', { name: 'All stores' });
      const state = () => all.evaluate((box) => (box.indeterminate ? 'some' : box.checked));
      const stores = page.getByRole('checkbox', { name: /^Store \d/ });
      const chosen = () => stores.evaluateAll((boxes) => boxes.map((box) => box.checked));
      assert.equal(await state(), 'some');
      await all.click();
      assert.equal(await state(), true);
      assert.deepEqual(await chosen(), [true, true, true]);
      await stores.first().click();
      assert.equal(await state(), 'some');
      await all.click();
      await all.click();
      assert.equal(await state(), false);
      assert.deepEqual(await chosen(), [false, false, false]);
    }));
});

describe('the example of a Field that an agent fills', () => {
  test('the line shows with the value of the agent, and goes when the user changes it', () =>
    visit('/copied/components-field-filled-by-agent--default/', WIDE, async (page) => {
      const boxes = page.getByRole('spinbutton', { name: 'Boxes' });
      const line = page.getByText('Filled by agent-2', { exact: true });
      assert.equal(await line.isVisible(), false);
      await page.getByRole('button', { name: 'Let agent-2 fill the form' }).click();
      assert.equal(await boxes.inputValue(), '7');
      assert.equal(await line.isVisible(), true);
      assert.match(await page.getByRole('status').innerText(), /^Agent-2 filled 1 field\./);
      await boxes.fill('8');
      assert.equal(await line.isVisible(), false);
      assert.equal(await page.getByText('16 boxes fit in the van.').isVisible(), true);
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

  test('the text of the agent is muted, 8 px under its badge', () =>
    visit('/pattern-example/agent-chat/', WIDE, async (page) => {
      const look = await page.locator('.agent').evaluate((message) => {
        const [badge, text] = message.children;
        const muted = document.createElement('i');
        muted.style.color = 'var(--ui-color-muted)';
        message.append(muted);
        const colours = [text, muted].map((part) => getComputedStyle(part).color);
        const gap = text.getBoundingClientRect().top - badge.getBoundingClientRect().bottom;
        return { isMuted: colours[0] === colours[1], gap: Math.round(gap) };
      });
      assert.deepEqual(look, { isMuted: true, gap: 8 });
    }));

  test('an agent that does not answer shows an ErrorNote in the messages', () =>
    visit('/pattern-example/agent-chat/', WIDE, async (page) => {
      await page.evaluate(() => {
        AbortSignal.prototype.throwIfAborted = () => {
          throw new Error('no answer');
        };
      });
      await page.getByRole('textbox').fill('Count the open orders');
      await page.keyboard.press('Enter');
      const note = page.locator('#messages > li').last().locator('.ui-error-note');
      await note.waitFor();
      assert.match(await note.innerText(), /^Error\. The agent did not answer/);
      assert.equal(await page.getByRole('button', { name: 'Stop the agent' }).isVisible(), false);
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
  test('2 cards are 21 px apart', () =>
    visit('/pattern-example/agent-task-view/', WIDE, async (page) => {
      const gap = await page
        .locator('#tasks > article')
        .evaluateAll(([first, second]) =>
          Math.round(second.getBoundingClientRect().top - first.getBoundingClientRect().bottom),
        );
      assert.equal(gap, 21);
    }));

  test('a card opens the review of its own task', () =>
    visit('/pattern-example/agent-task-view/', WIDE, async (page) => {
      await page.getByRole('button', { name: 'Open the review' }).nth(1).click();
      assert.equal(await page.locator('#tasks').isVisible(), false);
      assert.equal(await page.locator('#review-title').isVisible(), true);
      assert.equal(await page.locator('#review-orders').isVisible(), false);
    }));
});
