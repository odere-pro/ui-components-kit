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
  const page = await openPage(browser, '/popover/', { reducedMotion: 'reduce', ...options });
  await page.locator('#form > button').waitFor();
  try {
    await run(page, (key) => page.keyboard.press(keyOf(key)));
  } finally {
    await page.context().close();
  }
};

const trigger = (page, id = 'form') => page.locator(`#${id} > button`);
const panel = (page, id = 'form') => page.locator(`#${id} > [role="dialog"]`);
const hint = (page, id = 'copy') => page.locator(`#${id} > [role="tooltip"]`);
const hasFocus = (locator) => locator.evaluate((element) => element === document.activeElement);
const focused = (page) =>
  page.evaluate(() => {
    const element = document.activeElement;
    return element.name || element.dataset.value || element.id || element.textContent.trim();
  });

describe('L-3 the Popover with the real keyboard and mouse', () => {
  test('opens on its first field, moves through its controls in order, and closes after the last', () =>
    visit(async (page, press) => {
      await page.locator('#before').focus();
      await press('Tab');
      assert.equal(await hasFocus(trigger(page)), true);
      await press('Enter');
      const seen = [await focused(page)];
      for (const key of ['Tab', 'Tab']) {
        await press(key);
        seen.push(await focused(page));
      }
      assert.deepEqual(seen, ['run', 'reason', 'save']);
      assert.equal(await panel(page).isVisible(), true);
      await press('Tab');
      assert.equal(await focused(page), 'after');
      assert.equal(await panel(page).isVisible(), false);
    }));

  test('gives the focus back on Escape, on its button and on a close by the page', () =>
    visit(async (page, press) => {
      const closed = async (how) => {
        assert.equal(await panel(page).isVisible(), false, how);
        assert.equal(await hasFocus(trigger(page)), true, how);
      };
      await trigger(page).focus();
      await press('Space');
      await press('Escape');
      await closed('Escape');
      await trigger(page).click();
      await trigger(page).click();
      await closed('its button');
      await trigger(page).click();
      await panel(page).locator('[data-value="save"]').click();
      await closed('the page');
    }));

  test('closes on a press outside, and that press works', () =>
    visit(async (page) => {
      await trigger(page).click();
      await panel(page).locator('label').first().click();
      assert.equal(await panel(page).isVisible(), true);
      await page.locator('#after').click();
      assert.equal(await panel(page).isVisible(), false);
    }));

  test('a panel with only text gets the focus and stays a Tab stop', () =>
    visit(async (page, press) => {
      await trigger(page, 'details').focus();
      await press('Enter');
      assert.equal(await hasFocus(panel(page, 'details')), true);
      await press('Shift+Tab');
      assert.equal(await hasFocus(trigger(page, 'details')), true);
      await press('Tab');
      assert.equal(await hasFocus(panel(page, 'details')), true);
    }));

  test('a held Enter opens it 1 time', () =>
    visit(async (page) => {
      await trigger(page).focus();
      for (let count = 0; count < 4; count += 1) await page.keyboard.down('Enter');
      await page.keyboard.up('Enter');
      assert.equal(await panel(page).isVisible(), true);
    }));

  test('Escape closes the panel first, and then the Dialog around it', () =>
    visit(async (page, press) => {
      await page.locator('#send').click();
      await trigger(page, 'note').click();
      await press('Escape');
      assert.equal(await panel(page, 'note').isVisible(), false);
      assert.equal(await page.locator('#report').isVisible(), true);
      await press('Escape');
      assert.equal(await page.locator('#report').isVisible(), false);
    }));

  test('Enter in a field of the panel does not confirm the Dialog around it', () =>
    visit(async (page, press) => {
      await page.locator('#send').click();
      await trigger(page, 'note').click();
      await page.keyboard.type('Check the 3 files');
      await press('Enter');
      const field = panel(page, 'note').locator('[name="note"]');
      assert.equal(await field.inputValue(), 'Check the 3 files');
      assert.equal(await panel(page, 'note').isVisible(), true);
      assert.equal(await page.locator('#report').isVisible(), true);
    }));

  test('stays 8 px inside a narrow and low viewport, and follows its button', () =>
    visit(
      async (page) => {
        await trigger(page).click();
        const box = await panel(page).boundingBox();
        const width = await page.evaluate(() => document.documentElement.offsetWidth);
        assert.ok(box.x >= 8 && box.x + box.width <= width - 8, JSON.stringify(box));
        assert.ok(box.y >= 8 && box.y + box.height <= 292, JSON.stringify(box));
        await page.evaluate(() => window.scrollTo({ top: 20, behavior: 'instant' }));
        await page.waitForFunction(() => {
          const boxOf = (part) => document.querySelector(`#form > ${part}`).getBoundingClientRect();
          const [button, card] = [boxOf('button'), boxOf('[role="dialog"]')];
          const gap = Math.max(card.top - button.bottom, button.top - card.bottom);
          return Math.round(gap) === 8;
        });
      },
      { viewport: { width: 320, height: 300 } },
    ));
});

describe('WCAG 1.4.13 the Tooltip with the real keyboard and mouse', () => {
  test('stays while the pointer moves over the gap onto the hint, and closes when it leaves', () =>
    visit(async (page) => {
      const control = await page.locator('#copy > button').boundingBox();
      await page.mouse.move(control.x + 17, control.y + 17);
      assert.equal(await hint(page).isVisible(), true);
      const box = await hint(page).boundingBox();
      for (let y = control.y + 18; y < box.y + 10; y += 1) {
        await page.mouse.move(control.x + 17, y);
        assert.equal(await hint(page).isVisible(), true, `at ${y}`);
      }
      await page.mouse.move(box.x + box.width + 5, box.y + box.height + 5);
      assert.equal(await hint(page).isVisible(), false);
    }));

  test('shows on Tab, describes its control and closes on Escape with the focus in place', () =>
    visit(async (page, press) => {
      await page.locator('#send').focus();
      await press('Tab');
      assert.equal(await hint(page).isVisible(), true);
      assert.match(await page.locator('#copy > button').getAttribute('aria-describedby'), /text/);
      await press('Escape');
      assert.equal(await hint(page).isVisible(), false);
      assert.equal(await hasFocus(page.locator('#copy > button')), true);
      await press('Tab');
      assert.equal(await hint(page, 'again').isVisible(), true);
      await press('Tab');
      assert.equal(await hint(page, 'again').isVisible(), false);
      assert.equal(await hint(page, 'log').isVisible(), true);
    }));

  test('a click with the mouse does not keep the hint', () =>
    visit(async (page) => {
      await page.locator('#again > button').click();
      await page.mouse.move(5, 5);
      assert.equal(await hint(page, 'again').isVisible(), false);
    }));

  test('Escape closes the hint first, and then the Dialog around it', () =>
    visit(async (page, press) => {
      await page.locator('#send').click();
      await page.locator('#files > button').hover();
      await press('Escape');
      assert.equal(await hint(page, 'files').isVisible(), false);
      assert.equal(await page.locator('#report').isVisible(), true);
      await press('Escape');
      assert.equal(await page.locator('#report').isVisible(), false);
    }));

  test('does not print, and its control does', () =>
    visit(async (page) => {
      await page.locator('#again > button').hover();
      await page.emulateMedia({ media: 'print' });
      assert.equal(await hint(page, 'again').isVisible(), false);
      assert.equal(await page.locator('#again > button').isVisible(), true);
      assert.equal(await trigger(page).isVisible(), false);
    }));
});
