import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, openBrowser, openPage } from './site.mjs';

const macSafari = browserName === 'webkit' && process.platform === 'darwin';
const keyOf = (key) => (macSafari ? key.replace(/Tab$/, 'Alt+Tab') : key);
const SHORTCUT = 'ControlOrMeta+KeyK';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (run, path = '/plain/SearchDialog/') => {
  const page = await openPage(browser, path, { reducedMotion: 'reduce' });
  const root = page.locator('[data-sample="SearchDialog"]').first();
  await root.locator(':scope > button').waitFor();
  await page.evaluate(() => {
    const field = document.createElement('input');
    field.id = 'other';
    document.body.append(field);
  });
  try {
    await run({
      page,
      trigger: root.locator(':scope > button'),
      layer: root.locator('dialog'),
      field: root.locator('[role="combobox"]'),
      press: (key) => page.keyboard.press(keyOf(key)),
    });
  } finally {
    await page.context().close();
  }
};

const hasFocus = (locator) => locator.evaluate((element) => element === document.activeElement);
const focused = (page) => page.evaluate(() => document.activeElement.textContent.trim());
const marked = (layer) =>
  layer.locator('[aria-selected="true"] [data-part="name"]').allTextContents();

describe('L-3 the SearchDialog with the real keyboard and mouse', () => {
  test('opens from a field, closes with the same keys and on Escape, and gives the focus back', () =>
    visit(async ({ page, layer, field, press }) => {
      const other = page.locator('#other');
      await other.focus();
      for (const key of [SHORTCUT, 'Escape']) {
        await press(SHORTCUT);
        assert.equal(await hasFocus(field), true, key);
        await press(key);
        assert.equal(await layer.isVisible(), false, key);
        assert.equal(await hasFocus(other), true, key);
      }
    }));

  test('does not open and close again and again while the keys are down', () =>
    visit(async ({ page, layer }) => {
      await page.keyboard.down('ControlOrMeta');
      await page.keyboard.down('KeyK');
      await page.keyboard.down('KeyK');
      assert.equal(await layer.isVisible(), true);
      await page.keyboard.up('KeyK');
      await page.keyboard.up('ControlOrMeta');
    }));

  test('opens with / outside a field, and a held / writes no sign', () =>
    visit(async ({ page }) => {
      const layer = page.locator('[data-slash-key] dialog');
      const other = page.locator('#other');
      await other.focus();
      await page.keyboard.press('/');
      assert.equal(await other.inputValue(), '/');
      assert.equal(await layer.isVisible(), false);
      await other.blur();
      await page.keyboard.down('/');
      await page.keyboard.down('/');
      await page.keyboard.up('/');
      assert.equal(await layer.isVisible(), true);
      assert.equal(await layer.locator('[role="combobox"]').inputValue(), '');
      await page.keyboard.press('/');
      assert.equal(await layer.locator('[role="combobox"]').inputValue(), '/');
    }, '/search-keys/'));

  test('changes the filter, opens the actions and sends the text from the field', () =>
    visit(async ({ page }) => {
      const root = page.locator('[data-filter-keys]:has([data-part="end-row"])').first();
      const id = await root.evaluate((element) => {
        element.id ||= 'end-keys';
        const opener = document.createElement('button');
        opener.dataset.uiSearchOpen = element.id;
        opener.id = 'open-end-keys';
        opener.textContent = 'Find';
        document.body.append(opener);
        element.addEventListener('compose', ({ detail }) => (window.sent = detail));
        return opener.id;
      });
      await page.locator(`#${id}`).click();
      const layer = root.locator('dialog');
      await page.keyboard.press('ArrowRight');
      assert.equal(await layer.locator('[aria-pressed="true"]').textContent(), 'Orders');
      await page.keyboard.press('Alt+Enter');
      assert.equal(await layer.locator('[role="menu"]').isVisible(), true);
      await page.keyboard.press('Escape');
      assert.equal(await layer.locator('[role="menu"]').isVisible(), false);
      assert.equal(await layer.isVisible(), true);
      await page.keyboard.type('late');
      await page.keyboard.press('Tab');
      assert.equal(await layer.isVisible(), false);
      assert.deepEqual(await page.evaluate(() => window.sent), { text: 'late' });
    }, '/search-keys/'));

  test('leaves the keys to another modal', () =>
    visit(async ({ page, layer, press }) => {
      await page.evaluate(() => {
        const modal = document.createElement('dialog');
        document.body.append(modal);
        modal.showModal();
      });
      await press(SHORTCUT);
      assert.equal(await layer.isVisible(), false);
    }));

  test('moves in the text with Left, in the filters with Right, and back with Down', () =>
    visit(async ({ page, layer, field, press }) => {
      await press(SHORTCUT);
      await page.keyboard.type('upsala');
      for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'ArrowLeft']) await press(key);
      await page.keyboard.type('p');
      assert.equal(await field.inputValue(), 'uppsala');
      assert.deepEqual(await marked(layer), ['Order 1039']);
      await press('ArrowDown');
      assert.deepEqual(await marked(layer), ['Uppsala']);
      const seen = [];
      for (const key of ['Tab', 'Tab', 'ArrowRight', 'ArrowRight']) {
        await press(key);
        seen.push(await focused(page));
      }
      assert.deepEqual(seen, ['Close the search', 'All', 'Orders', 'Stores']);
      await press('Space');
      await press('ArrowDown');
      assert.equal(await hasFocus(field), true);
      assert.deepEqual(await marked(layer), ['Uppsala']);
    }));

  test('opens a marked link in a new tab with the key of a new tab, and stays open', () =>
    visit(async ({ page, layer, field, press }) => {
      await press(SHORTCUT);
      await page.keyboard.type('sales');
      const [tab] = await Promise.all([
        page.context().waitForEvent('page', { timeout: 3000 }),
        press('ControlOrMeta+Enter'),
      ]);
      await tab.waitForURL('**/reports/sales');
      assert.match(page.url(), /\/plain\/SearchDialog\/$/);
      assert.equal(await layer.isVisible(), true);
      await field.fill('new');
      await press('ControlOrMeta+Enter');
      assert.equal(await layer.isVisible(), true);
      assert.equal(page.context().pages().length, 2);
    }));

  test('shows 1 ring: on the marked result, or on the button with the focus', () =>
    visit(async ({ page, layer, press }) => {
      const rings = () =>
        layer.evaluate(
          (element) =>
            [...element.querySelectorAll('*')].filter(
              (part) => getComputedStyle(part).outlineStyle === 'solid',
            ).length,
        );
      await press(SHORTCUT);
      assert.equal(await rings(), 1);
      await page.keyboard.type('uppsala');
      assert.equal(await rings(), 1);
      await press('Tab');
      assert.equal((await marked(layer)).length, 1);
      assert.equal(await rings(), 1);
    }));

  test('closes on a press next to the window, not on a press that ends there', () =>
    visit(async ({ page, trigger, layer, field, press }) => {
      await trigger.click();
      const box = await field.boundingBox();
      await page.mouse.move(box.x + 5, box.y + 5);
      await page.mouse.down();
      await page.mouse.move(2, 2);
      await page.mouse.up();
      assert.equal(await layer.isVisible(), true);
      await page.mouse.click(2, 2);
      assert.equal(await layer.isVisible(), false);
      assert.equal(await hasFocus(trigger), true);
      await press('Enter');
      assert.equal(await layer.isVisible(), true);
    }));
});
