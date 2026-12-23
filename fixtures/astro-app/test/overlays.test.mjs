import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, openBrowser, openPage } from './site.mjs';

const macSafari = browserName === 'webkit' && process.platform === 'darwin';
const keyOf = (key) => (macSafari ? key.replace(/Tab$/, 'Alt+Tab') : key);

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (run, options) => {
  const page = await openPage(browser, '/overlays/', options);
  await page.locator('#more > button').waitFor();
  try {
    await run(page, (key) => page.keyboard.press(keyOf(key)));
  } finally {
    await page.context().close();
  }
};

const focused = (page) =>
  page.evaluate(() => {
    const element = document.activeElement;
    if (element === null || element === document.body) return 'page';
    const holder = element.id || element.closest('[id]:not(button)').id;
    return element.dataset.value ? `${holder} ${element.dataset.value}` : holder;
  });
const trigger = (page) => page.locator('#more > button');
const list = (page) => page.locator('#more > [role="menu"]');
const heard = (page) => page.evaluate(() => window.heard);
const entry = async (page) => (await focused(page)).split(' ')[1];
const onTrigger = (page) => trigger(page).evaluate((element) => element === document.activeElement);

describe('K-4 the Menu with the real keyboard', () => {
  test('opens, moves, goes round and gives the focus back on Escape', () =>
    visit(async (page, press) => {
      await page.locator('#before').focus();
      await press('Tab');
      assert.equal(await onTrigger(page), true);
      await press('Enter');
      const seen = [await entry(page)];
      for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'p']) {
        await press(key);
        seen.push(await entry(page));
      }
      assert.deepEqual(seen, ['copy', 'pin', 'delete', 'copy', 'delete', 'copy', 'delete', 'pin']);
      await press('Enter');
      await press('Space');
      assert.equal(await list(page).isVisible(), true);
      await press('Escape');
      assert.equal(await list(page).isVisible(), false);
      assert.equal(await onTrigger(page), true);
      assert.deepEqual(await heard(page), []);
      for (const [key, value] of [
        ['Space', 'copy'],
        ['ArrowDown', 'copy'],
        ['ArrowUp', 'delete'],
      ]) {
        await press(key);
        assert.equal(await entry(page), value, key);
        await press('Escape');
      }
    }));

  for (const [key, next] of [
    ['Tab', 'name'],
    ['Shift+Tab', 'before'],
  ])
    test(`closes on ${key} and moves on from its button`, () =>
      visit(async (page, press) => {
        await trigger(page).focus();
        await press('Enter');
        await press(key);
        assert.equal(await list(page).isVisible(), false);
        assert.equal(await focused(page), next);
      }));

  test('closes on a click outside, and that click works', () =>
    visit(async (page) => {
      await trigger(page).click();
      await page.locator('#name').click();
      assert.equal(await list(page).isVisible(), false);
      assert.equal(await page.locator('#name-run').isVisible(), true);
    }));

  test('does not choose when the user holds Enter', () =>
    visit(async (page) => {
      await trigger(page).focus();
      for (let count = 0; count < 4; count += 1) await page.keyboard.down('Enter');
      await page.keyboard.up('Enter');
      assert.equal(await list(page).isVisible(), true);
      assert.deepEqual(await heard(page), []);
    }));
});

describe('K-8 the Dialog with the real keyboard', () => {
  test('opens from a Menu, keeps the focus inside and gives it back to the button', () =>
    visit(async (page, press) => {
      await trigger(page).focus();
      await press('ArrowUp');
      await press('Enter');
      assert.equal(await focused(page), 'delete-run dismiss');
      const seen = new Set();
      for (const key of ['Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) {
        await press(key);
        seen.add(await focused(page));
      }
      seen.delete('page');
      if (browserName === 'webkit') seen.delete('delete-run');
      assert.deepEqual([...seen].sort(), ['delete-run confirm', 'delete-run dismiss']);
      await press('Escape');
      assert.equal(await page.locator('#delete-run').isVisible(), false);
      assert.equal(await onTrigger(page), true);
      assert.deepEqual(await heard(page), ['choose more', 'dismiss delete-run']);
    }));

  test('starts in the field, stays open while the page refuses it, and confirms on Enter', () =>
    visit(async (page, press) => {
      const root = page.locator('#name-run');
      await page.locator('#name').focus();
      await press('Enter');
      assert.equal(await focused(page), 'run-name');
      await press('Enter');
      assert.equal(await root.isVisible(), true);
      await page.keyboard.type('Report');
      await press('Enter');
      assert.equal(await root.isVisible(), false);
      assert.equal(await focused(page), 'name');
      assert.deepEqual(await heard(page), ['confirm name-run', 'confirm name-run']);
    }));

  test('shows on a screen page in the print mode, and hides only on paper', () =>
    visit(async (page) => {
      const dialog = page.locator('dialog').first();
      await page.evaluate(() => (document.documentElement.dataset.mode = 'print'));
      await dialog.evaluate((element) => element.showModal());
      assert.equal(await dialog.isVisible(), true);
      await page.emulateMedia({ media: 'print' });
      assert.equal(await dialog.isVisible(), false);
    }));

  test('stays open on a click outside, and 2 quick Escape keys send 1 event', () =>
    visit(async (page, press) => {
      const root = page.locator('#name-run');
      await page.locator('#name').click();
      await page.mouse.click(5, 5);
      assert.equal(await root.isVisible(), true);
      await press('Escape');
      await press('Escape');
      assert.equal(await root.isVisible(), false);
      assert.deepEqual(await heard(page), ['dismiss name-run']);
    }));

  for (const [viewport, wanted] of [
    [879, 837],
    [880, 420],
    [1100, 420],
    [1440, 498],
  ])
    test(`is ${wanted} px wide in a viewport of ${viewport} px`, () =>
      visit(
        async (page) => {
          await page.evaluate(() => (document.documentElement.style.scrollbarGutter = 'auto'));
          await page.addStyleTag({ content: '::-webkit-scrollbar { display: none }' });
          await page.locator('#name').click();
          const { width } = await page.locator('#name-run').boundingBox();
          assert.equal(Math.floor(width), wanted);
        },
        { viewport: { width: viewport, height: 700 }, reducedMotion: 'reduce' },
      ));

  test('scrolls inside itself in a low viewport, and the page behind it does not', () =>
    visit(
      async (page) => {
        await trigger(page).click();
        await page.locator('[data-value="delete"]').click();
        const root = page.locator('#delete-run');
        const { x, y, width, height } = await root.boundingBox();
        const space = await page.evaluate(() => document.documentElement.offsetWidth - 42);
        assert.deepEqual([x, y, Math.round(width), height], [21, 21, space, 158]);
        await root.evaluate((element) => (element.scrollTop = 0));
        await page.mouse.move(160, 100);
        await page.mouse.wheel(0, 2000);
        await page.waitForFunction(() => document.querySelector('#delete-run').scrollTop > 0);
        assert.equal(await page.evaluate(() => window.scrollY), 0);
      },
      { viewport: { width: 320, height: 200 }, reducedMotion: 'reduce' },
    ));
});

describe('K-4 the Toast with the real keyboard', () => {
  const confirmed = async (page, press) => {
    await trigger(page).focus();
    await press('ArrowUp');
    await press('Enter');
    await press('Tab');
    await press('Enter');
    await page.getByRole('status').getByText('Run deleted').waitFor();
  };

  test('is read, leaves the focus where it is and stays with no time limit', () =>
    visit(async (page, press) => {
      await page.clock.install();
      await confirmed(page, press);
      assert.equal(await onTrigger(page), true);
      await page.clock.fastForward('01:00:00');
      assert.equal(await page.locator('#toast').isVisible(), true);
      assert.match(await page.locator('#toast').ariaSnapshot(), /status: Run deleted/);
    }));

  test('is last in the Tab order, and its action gives the focus back', () =>
    visit(async (page, press) => {
      await confirmed(page, press);
      await page.locator('#last').focus();
      await press('Tab');
      assert.equal(await focused(page), 'toast action');
      await press('Tab');
      assert.equal(await focused(page), 'toast dismiss');
      await press('Shift+Tab');
      await press('Enter');
      assert.equal(await focused(page), 'last');
      assert.equal(await page.locator('#toast [role="status"]').innerText(), '');
      assert.equal((await heard(page)).at(-1), 'action toast');
    }));

  for (const [name, close] of [
    ['its action', 'action'],
    ['its close button', 'dismiss'],
  ])
    test(`a held Enter on ${name} does not press the control that gets the focus back`, () =>
      visit(async (page, press) => {
        await confirmed(page, press);
        await page.locator('#last').focus();
        await press('Tab');
        if (close === 'dismiss') await press('Tab');
        assert.equal(await focused(page), `toast ${close}`);
        for (let count = 0; count < 4; count += 1) await page.keyboard.down('Enter');
        await page.keyboard.up('Enter');
        assert.equal(await focused(page), 'last');
        assert.equal(await page.locator('#name-run').isVisible(), false);
        await press('Enter');
        assert.equal(await page.locator('#name-run').isVisible(), true);
      }));

  test('moves a control that it would cover', () =>
    visit(async (page) => {
      const last = page.locator('#last');
      const bottom = () => last.evaluate((element) => element.getBoundingClientRect().bottom);
      await page.evaluate(() => {
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, document.documentElement.scrollHeight);
      });
      await last.focus();
      const before = await bottom();
      await page.evaluate(() =>
        document
          .getElementById('more')
          .dispatchEvent(new CustomEvent('choose', { bubbles: true, detail: { value: 'copy' } })),
      );
      const card = await page.locator('#toast').boundingBox();
      assert.ok(before > card.y);
      assert.ok((await bottom()) <= card.y);
      assert.equal(await focused(page), 'last');
    }));

  test('never covers the control that has the focus', () =>
    visit(async (page, press) => {
      await confirmed(page, press);
      await press('Tab');
      await press('Tab');
      assert.equal(await focused(page), 'last');
      await page.waitForFunction(() => {
        const box = (id) => document.getElementById(id).getBoundingClientRect();
        return box('last').bottom <= box('toast').top && box('last').bottom > 0;
      });
    }));
});
