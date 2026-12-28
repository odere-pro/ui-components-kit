import assert from 'node:assert/strict';
import { formChecks } from './form-scripts.mjs';
import { sideControlsWork } from './side-controls.mjs';

const frame = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(done)));

export const scrollTo = async (page, target) => {
  await page.evaluate((to) => {
    const top =
      typeof to === 'number'
        ? to * (document.documentElement.scrollHeight - window.innerHeight)
        : document.getElementById(to).getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));
  }, target);
  await frame(page);
};

const heard = async (root, type, act) => {
  await root.evaluate((element, name) => {
    element.heard = [];
    element.addEventListener(name, (event) => element.heard.push(event.detail));
  }, type);
  await act();
  return root.evaluate((element) => element.heard);
};

export const currentOf = (root) =>
  root.evaluate((element) =>
    [...element.querySelectorAll('[aria-current]')].map((link) => link.getAttribute('href')),
  );

const auraOf = (root) =>
  root.evaluate((element) => {
    const layer = element.querySelector(':scope > [data-part="aura"]');
    const { marginTop, borderTopLeftRadius } = getComputedStyle(layer, '::before');
    return { out: marginTop, corner: borderTopLeftRadius };
  });

const tooWide = (page) =>
  page.evaluate(() => {
    const { style } = document.documentElement;
    style.scrollbarGutter = 'auto';
    const { scrollWidth, clientWidth } = document.documentElement;
    style.scrollbarGutter = '';
    return scrollWidth - clientWidth;
  });

export const checks = {
  ...formChecks,
  async AgentAura(root, page) {
    const apart = { out: '-10px', corner: '10px' };
    const looks = (style) =>
      root.evaluate((element, css) => {
        delete element.dataset.working;
        element.firstElementChild.style.cssText = css;
        element.dataset.working = '';
      }, style);
    assert.equal(await root.getAttribute('data-ui-bound'), '');
    await root.evaluate(({ style }) =>
      Object.assign(style, { position: 'absolute', insetInline: '0' }),
    );
    assert.deepEqual(await auraOf(root), apart);
    assert.equal(await tooWide(page), 0);
    await looks('border: 1px solid; border-radius: 13px');
    await frame(page);
    assert.deepEqual(await auraOf(root), { out: '-2px', corner: '15px' });
    assert.equal(await tooWide(page), 0);
    await looks('inline-size: 200vw');
    assert.ok((await tooWide(page)) > 0);
    await looks('');
    await frame(page);
    assert.deepEqual(await auraOf(root), apart);
  },
  async AppNav(root, page) {
    await root.evaluate((element) => {
      const { style } = element.parentElement;
      Object.assign(style, { container: 'ui-frame / inline-size', position: 'relative' });
    });
    await page.setViewportSize({ width: 390, height: 844 });
    const [button, list] = [root.locator('button'), root.locator('ul')];
    for (const open of [true, false]) {
      await button.click();
      assert.equal(await button.getAttribute('aria-expanded'), String(open));
      assert.equal(await list.isVisible(), open);
    }
  },
  async CardGrid(root, page) {
    const later = root.locator('[data-value="sales"] [data-part="later"]');
    await later.focus();
    const detail = await heard(root, 'moveCard', () => page.keyboard.press('Enter'));
    assert.deepEqual(detail, [{ value: 'sales', from: 0, to: 1 }]);
    assert.equal(await root.locator('li').nth(1).getAttribute('data-value'), 'sales');
    assert.equal(await later.evaluate((button) => button === document.activeElement), true);
  },
  async ChangePreview(root) {
    const apply = root.locator('[data-value="apply"]');
    assert.equal((await heard(root, 'apply', () => apply.click())).length, 1);
    assert.equal(await root.locator('[data-ui-word]').innerText(), 'Applied');
    assert.equal(await root.locator('.ui-agent-line').getAttribute('data-state'), 'done');
    assert.equal(await root.locator('[data-part="state"]').textContent(), 'Done');
  },
  async Composer(root, page) {
    const field = root.locator('textarea');
    const height = async () => (await field.boundingBox()).height;
    const texts = await heard(root, 'send', async () => {
      await field.click();
      await page.keyboard.type('Count the orders.');
      await page.keyboard.press('Shift+Enter');
      await page.keyboard.type('Then stop.');
      assert.equal(await height(), 52);
      await page.keyboard.press('Enter');
    });
    assert.deepEqual(texts, [{ text: 'Count the orders.\nThen stop.' }]);
    assert.equal(await field.inputValue(), '');
    assert.equal(await height(), 26);
    for (let line = 1; line < 8; line += 1) {
      await page.keyboard.type(`Step ${line}`);
      await page.keyboard.press('Shift+Enter');
      assert.equal(await height(), 26 * Math.min(line + 1, 5));
    }
    const attach = root.locator('[data-value="attach"]');
    assert.equal((await heard(root, 'attach', () => attach.click())).length, 1);
    await attach.focus();
    await page.keyboard.press('Tab');
    assert.equal(await field.evaluate((element) => element === document.activeElement), true);
    await root.locator('[data-value="send"]').focus();
    await page.keyboard.press('Space');
    assert.match(await root.evaluate((element) => element.heard.at(-1).text), /^Step 1\nStep 2/);
    assert.equal(await field.inputValue(), '');
  },
  async CopyButton(root, page) {
    await page.evaluate(() => {
      window.written = [];
      navigator.clipboard.writeText = async (text) => void window.written.push(text);
    });
    await root.locator('button').click();
    await root.locator('button[data-state="done"]').waitFor();
    assert.deepEqual(await page.evaluate(() => window.written), ['make check']);
  },
  async EmptyState(root) {
    const start = root.locator('[data-value="start"]');
    assert.equal((await heard(root, 'start', () => start.click())).length, 1);
  },
  async ErrorNote(root) {
    const retry = root.locator('[data-value="retry"]');
    assert.equal((await heard(root, 'retry', () => retry.click())).length, 1);
  },
  async Dialog(root, page, copy) {
    const opener = page.locator(`[data-ui-dialog-open="dialog-${copy}"]`);
    await opener.click();
    assert.equal(await root.evaluate((element) => element.matches(':modal')), true);
    const confirm = root.locator('[data-value="confirm"]');
    assert.equal((await heard(root, 'confirm', () => confirm.click())).length, 1);
    assert.equal(await root.isVisible(), false);
  },
  async FilterBar(root, page, copy) {
    const rows = page.locator(`#orders-${copy} tbody tr:visible`);
    assert.equal(await rows.count(), 3);
    await root.locator('[data-value="Pass"]').click();
    assert.equal(await rows.count(), 2);
    assert.equal(await root.locator('[role="status"]').innerText(), '2 of 3 rows in Each order');
  },
  Frame: sideControlsWork,
  async InlineDiff(root) {
    const accept = root.locator('[data-value="accept"]');
    assert.deepEqual(await heard(root, 'accept', () => accept.click()), [{ id: 'h1' }]);
    assert.equal(await root.locator('[data-ui-word]').innerText(), 'Accepted');
  },
  async Kbd(root) {
    const isMac = await root.evaluate(() => /mac|iphone|ipad|ipod/i.test(navigator.platform));
    const signs = await root.locator('kbd:visible').allInnerTexts();
    assert.deepEqual(signs, isMac ? ['⌘', 'K'] : ['Ctrl', 'K']);
  },
  async Menu(root) {
    const list = root.locator('[role="menu"]');
    await root.locator('button').first().click();
    assert.equal(await list.isVisible(), true);
    const pin = root.locator('[data-value="pin"]');
    assert.deepEqual(await heard(root, 'choose', () => pin.click()), [{ value: 'pin' }]);
    assert.equal(await list.isVisible(), false);
  },
  async ModeSwitch(root, page) {
    const mode = () => page.evaluate(() => document.documentElement.dataset.mode);
    const words = () => page.locator('[data-ui-mode] > button').allInnerTexts();
    const before = (await words())[0];
    const after = before === 'Dark' ? 'Light' : 'Dark';
    await root.locator('button').click();
    assert.equal(await mode(), after.toLowerCase());
    assert.deepEqual(await words(), [after, after]);
  },
  async PartNav(root, page) {
    await scrollTo(page, 'use');
    assert.deepEqual(await currentOf(root), ['#use']);
    await scrollTo(page, 'start');
    assert.deepEqual(await currentOf(root), ['#start']);
  },
  async Popover(root) {
    const panel = root.locator('[role="dialog"]');
    await root.locator('button').first().click();
    assert.equal(await panel.isVisible(), true);
    await panel.press('Escape');
    assert.equal(await panel.isVisible(), false);
  },
  async ProgressBar(root, page) {
    const text = () => root.locator('[data-ui-progress-text]').innerText();
    for (const [share, words] of [
      [0.5, '50%'],
      [1, '100%'],
      [0, '0%'],
    ]) {
      await scrollTo(page, share);
      assert.equal(await text(), words);
    }
    for (const [part, words] of [
      ['use', 'Part 2 of 2'],
      ['start', 'Part 1 of 2'],
    ]) {
      await scrollTo(page, part);
      assert.equal(await root.locator('p').textContent(), words);
    }
  },
  async ReviewPanel(root) {
    const second = root.locator('ul > li > button').nth(1);
    assert.deepEqual(await heard(root, 'showFile', () => second.click()), [
      { file: 'src/report.test.ts' },
    ]);
    assert.equal(await second.getAttribute('aria-current'), 'true');
  },
  async SearchDialog(root, page) {
    const layer = root.locator('dialog');
    assert.equal(await layer.isVisible(), false);
    await root.locator(':scope > button').click();
    assert.equal(await layer.isVisible(), true);
    await page.keyboard.insertText('new');
    const results = layer.locator('[role="option"]:visible');
    assert.deepEqual(await results.allInnerTexts(), ['New order']);
    const detail = await heard(root, 'choose', () => page.keyboard.press('Enter'));
    assert.deepEqual(detail, [{ value: 'new-order' }]);
    assert.equal(await layer.isVisible(), false);
    await root.locator(':scope > button').click();
    await page.keyboard.press('Backspace');
    assert.equal(await results.count(), 6);
    await page.keyboard.press('Escape');
  },
  async Table(root, page) {
    const fits = async (width) => {
      await root.evaluate((element, value) => (element.style.inlineSize = value), width);
      await frame(page);
      return root.evaluate((element) => element.hasAttribute('data-fits'));
    };
    assert.equal(await fits('60px'), false);
    assert.equal(await fits(''), true);
  },
  async Tabs(root, page) {
    const send = async () => {
      await root.locator('[role="tab"]').first().click();
      await page.keyboard.press('ArrowRight');
    };
    assert.deepEqual(await heard(root, 'chooseTab', send), [{ value: 'stock' }]);
    assert.equal(await root.locator('[aria-selected="true"]').innerText(), 'STOCK');
  },
  async TaskCard(root) {
    const review = root.locator('[data-value="review"]');
    assert.equal((await heard(root, 'review', () => review.click())).length, 1);
  },
  async Toast(root) {
    const undo = root.locator('[data-value="action"]');
    await root.locator('[role="status"]').getByText('Run stopped').waitFor();
    const send = () => undo.evaluate((button) => button.click());
    assert.equal((await heard(root, 'action', send)).length, 1);
    assert.equal(await undo.isVisible(), false);
  },
  async Toc(root, page, copy) {
    await scrollTo(page, `second-${copy}`);
    assert.equal(await root.isVisible(), true);
    assert.deepEqual(await currentOf(root), [`#second-${copy}`]);
    await scrollTo(page, `first-${copy}`);
    assert.deepEqual(await currentOf(root), [`#first-${copy}`]);
  },
  async Tooltip(root, page) {
    const hint = root.locator('[role="tooltip"]');
    assert.equal(await hint.isVisible(), false);
    await root.locator('button').hover();
    assert.equal(await hint.isVisible(), true);
    await page.mouse.move(640, 640);
    assert.equal(await hint.isVisible(), false);
  },
  async WorkSummary(root) {
    assert.deepEqual(await heard(root, 'summaryToggle', () => root.click()), [{ open: true }]);
  },
};

export async function works(page, name) {
  const roots = page.locator(`[data-sample="${name}"]`);
  assert.equal(await roots.count(), 2, `${name}: the page has 2`);
  for (const copy of [1, 2]) await checks[name](roots.nth(copy - 1), page, copy);
}
