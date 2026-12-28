import assert from 'node:assert/strict';
import { filledChecks, takesOver } from './filled.mjs';
import { sideControlsWork } from './side-controls.mjs';
import { frames } from './site.mjs';

export async function scrollTo(page, target) {
  await page.evaluate((to) => {
    const top =
      typeof to === 'number'
        ? to * (document.documentElement.scrollHeight - innerHeight)
        : document.getElementById(to).getBoundingClientRect().top + scrollY;
    window.scrollTo({ top, behavior: 'instant' });
  }, target);
  await frames(page);
}

export const currentIn = (root) =>
  root.locator('[aria-current]').evaluateAll((links) => links.map((link) => link.hash));

async function heard(root, type, act) {
  const events = await root.evaluateHandle((element, name) => {
    const list = [];
    element.addEventListener(name, ({ detail }) => list.push(detail));
    return list;
  }, type);
  await act();
  return events.jsonValue();
}

const press = (root, value) => root.locator(`[data-value="${value}"]`).first().click();

const sendsOne = (type) => async (root) =>
  assert.equal((await heard(root, type, () => press(root, type))).length, 1);

const opensAndCloses = async (root, layer) => {
  await root.locator('button').first().click();
  assert.equal(await layer.isVisible(), true);
  await layer.press('Escape');
  assert.equal(await layer.isVisible(), false);
};

const headStays = async (root, page) => {
  const fits = async (width) => {
    await root.evaluate((element, value) => (element.style.inlineSize = value), width);
    await frames(page);
    return root.evaluate((element) => element.hasAttribute('data-fits'));
  };
  assert.equal(await fits('60px'), false);
  assert.equal(await fits(''), true);
};

export const checks = {
  ...filledChecks,
  async AgentAura(root) {
    const width = () =>
      root.evaluate((element) => {
        const layer = element.querySelector(':scope > [data-part="aura"]');
        return getComputedStyle(layer, '::before').borderTopLeftRadius;
      });
    assert.equal(await root.getAttribute('data-ui-bound'), '');
    assert.equal(await width(), '10px');
  },
  async AppNav(root, page) {
    await page.setViewportSize({ width: 390, height: 844 });
    await root.evaluate((element) => {
      element.parentElement.style.cssText = 'container: ui-frame / inline-size; position: relative';
    });
    const button = root.locator('button');
    for (const open of [true, false]) {
      await button.click();
      assert.equal(await button.getAttribute('aria-expanded'), String(open));
      assert.equal(await root.locator('ul').isVisible(), open);
    }
  },
  Autocomplete: takesOver(async (root) => {
    await root.locator('input').fill('malmo');
    await root.locator('[role="option"]:visible').click();
    assert.equal(await root.locator('input').inputValue(), 'Malmö');
    assert.equal(await root.locator('[role="listbox"]').isVisible(), false);
  }),
  async CardGrid(root, page) {
    const later = root.locator('[data-value="sales"] [data-part="later"]');
    await later.focus();
    const detail = await heard(root, 'moveCard', () => page.keyboard.press('Enter'));
    assert.deepEqual(detail, [{ value: 'sales', from: 0, to: 1 }]);
    assert.equal(await root.locator('li').nth(1).getAttribute('data-value'), 'sales');
    assert.equal(await later.evaluate((button) => button === document.activeElement), true);
  },
  async ChangePreview(root) {
    await sendsOne('apply')(root);
    assert.equal(await root.locator('[data-ui-word]').innerText(), 'Applied');
  },
  async Checkbox(root) {
    const box = root.locator('input');
    const isSome = () => box.evaluate((element) => element.indeterminate);
    assert.equal(await isSome(), true);
    await box.click();
    assert.equal(await isSome(), false);
    assert.equal(await box.isChecked(), true);
  },
  async Composer(root, page) {
    const field = root.locator('textarea');
    const sent = await heard(root, 'send', async () => {
      await field.click();
      await page.keyboard.type('Count the orders.');
      await page.keyboard.press('Enter');
    });
    assert.deepEqual(sent, [{ text: 'Count the orders.' }]);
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
  DataTable: headStays,
  async Dialog(root, page, copy) {
    await page.locator(`[data-ui-dialog-open="dialog-${copy}"]`).click();
    assert.equal(await root.evaluate((element) => element.matches(':modal')), true);
    await sendsOne('confirm')(root);
    assert.equal(await root.isVisible(), false);
  },
  EmptyState: sendsOne('start'),
  ErrorNote: sendsOne('retry'),
  async ErrorSummary(root, page, copy) {
    const name = `store-${copy}`;
    await root.evaluate((element, given) => {
      element.after(Object.assign(document.createElement('input'), { name: given }));
    }, name);
    await root.locator('a').click();
    const isReached = () =>
      page.evaluate((given) => {
        const { activeElement } = document;
        const found = activeElement.getAttribute('name') === given;
        if (found) activeElement.remove();
        return found;
      }, name);
    assert.equal(await isReached(), true);
  },
  async FilterBar(root, page, copy) {
    const rows = page.locator(`#orders-${copy} tbody tr:visible`);
    assert.equal(await rows.count(), 3);
    await press(root, 'Pass');
    assert.equal(await rows.count(), 2);
    await press(root, 'Pass');
  },
  Frame: sideControlsWork,
  async InlineDiff(root) {
    assert.deepEqual(await heard(root, 'accept', () => press(root, 'accept')), [{ id: 'h1' }]);
    assert.equal(await root.locator('[data-ui-word]').innerText(), 'Accepted');
  },
  async InlineCommand(root, page) {
    await page.evaluate(() => {
      window.written = [];
      navigator.clipboard.writeText = async (text) => void window.written.push(text);
    });
    assert.equal(await root.evaluate((element) => element.tagName), 'BUTTON');
    await root.click();
    assert.deepEqual(await page.evaluate(() => window.written), ['make check']);
    assert.equal(await root.getAttribute('data-state'), 'done');
  },
  async Kbd(root) {
    const isMac = await root.evaluate(() => /mac|iphone|ipad|ipod/i.test(navigator.platform));
    const signs = await root.locator('kbd:visible').allInnerTexts();
    assert.deepEqual(signs, isMac ? ['⌘', 'K'] : ['Ctrl', 'K']);
  },
  async Menu(root) {
    await root.locator('button').first().click();
    assert.deepEqual(await heard(root, 'choose', () => press(root, 'pin')), [{ value: 'pin' }]);
    assert.equal(await root.locator('[role="menu"]').isVisible(), false);
  },
  async ModeSwitch(root, page) {
    const pressed = () =>
      page
        .locator('[data-ui-mode] > button')
        .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-pressed')));
    const wasDark = (await pressed())[0] === 'true';
    await root.locator('button').click();
    assert.equal(
      await page.evaluate(() => document.documentElement.dataset.mode),
      wasDark ? 'light' : 'dark',
    );
    assert.deepEqual([...new Set(await pressed())], [String(!wasDark)]);
    assert.equal(await root.locator('button').innerText(), 'Dark mode');
  },
  MultiSelect: takesOver(async (root) => {
    const button = root.locator('button');
    await button.click();
    const before = await button.innerText();
    await root.locator('[role="group"]').getByText('North').click();
    assert.notEqual(await button.innerText(), before);
    await root.locator('[role="group"]').press('Escape');
    assert.equal(await root.locator('[role="group"]').isVisible(), false);
  }),
  Pager: async (root) => {
    const next = root.locator('[data-part="next"]');
    assert.deepEqual(await heard(root, 'changePage', () => next.click()), [{ page: 6 }]);
    const choose = () => root.locator('select').selectOption('200');
    assert.deepEqual(await heard(root, 'changeSize', choose), [{ size: 200 }]);
  },
  async PartNav(root, page) {
    for (const id of ['use', 'start']) {
      await scrollTo(page, id);
      assert.deepEqual(await currentIn(root), [`#${id}`]);
    }
  },
  Popover: (root) => opensAndCloses(root, root.locator('[role="dialog"]')),
  async ProgressBar(root, page) {
    for (const [share, words] of [
      [0.5, '50%'],
      [1, '100%'],
      [0, '0%'],
    ]) {
      await scrollTo(page, share);
      assert.equal(await root.locator('[data-ui-progress-text]').innerText(), words);
    }
    await scrollTo(page, 'use');
    assert.equal(await root.locator('p').textContent(), 'Part 2 of 2');
  },
  async ReviewPanel(root) {
    const file = root.locator('ul > li > button').nth(1);
    assert.equal((await heard(root, 'showFile', () => file.click())).length, 1);
    assert.equal(await file.getAttribute('aria-current'), 'true');
  },
  async SearchDialog(root, page) {
    await root.locator(':scope > button').click();
    await page.keyboard.insertText('new');
    assert.deepEqual(await heard(root, 'choose', () => page.keyboard.press('Enter')), [
      { value: 'new-order' },
    ]);
    assert.equal(await root.locator('dialog').isVisible(), false);
  },
  Slider: takesOver(async (root) => {
    await root.locator('input').fill('8');
    assert.equal(await root.locator('output').innerText(), '8');
  }),
  Table: headStays,
  async StatusBar(root) {
    const send = () => root.locator('button').click();
    assert.deepEqual(await heard(root, 'chooseItem', send), [{ value: 'log' }]);
  },
  async Tabs(root, page) {
    const send = async () => {
      await root.locator('[role="tab"]').first().click();
      await page.keyboard.press('ArrowRight');
    };
    assert.deepEqual(await heard(root, 'chooseTab', send), [{ value: 'stock' }]);
    assert.equal(await root.locator('[aria-selected="true"]').innerText(), 'STOCK');
  },
  async TagField(root) {
    const input = root.locator('[data-part="control"]');
    const entries = root.locator('[data-part="entry"] > button');
    await input.fill(' Lund ');
    await input.press('Enter');
    assert.deepEqual(await entries.allInnerTexts(), ['Malmö', 'Lund']);
    assert.equal(await input.inputValue(), '');
    await entries.first().click();
    assert.deepEqual(await entries.allInnerTexts(), ['Lund']);
  },
  TaskCard: sendsOne('review'),
  async Toast(root) {
    const undo = root.locator('[data-value="action"]');
    await root.locator('[role="status"]').getByText('Run stopped').waitFor();
    const send = () => undo.evaluate((button) => button.click());
    assert.equal((await heard(root, 'action', send)).length, 1);
    assert.equal(await undo.isVisible(), false);
  },
  async Toc(root, page, copy) {
    for (const id of [`second-${copy}`, `first-${copy}`]) {
      await scrollTo(page, id);
      assert.deepEqual(await currentIn(root), [`#${id}`]);
    }
  },
  async Tooltip(root, page) {
    const hint = root.locator('[role="tooltip"]');
    await root.locator('button').hover();
    assert.equal(await hint.isVisible(), true);
    await page.mouse.move(900, 700);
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
