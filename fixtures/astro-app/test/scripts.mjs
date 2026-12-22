import assert from 'node:assert/strict';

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

export const checks = {
  async ChangePreview(root) {
    const apply = root.locator('[data-value="apply"]');
    assert.equal((await heard(root, 'apply', () => apply.click())).length, 1);
    assert.equal(await root.locator('[data-ui-word]').innerText(), 'Applied');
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
  async FilterBar(root, page, copy) {
    const rows = page.locator(`#orders-${copy} tbody tr:visible`);
    assert.equal(await rows.count(), 3);
    await root.locator('[data-value="Pass"]').click();
    assert.equal(await rows.count(), 2);
    assert.equal(await root.locator('[role="status"]').innerText(), '2 of 3 rows in Each order');
  },
  async InlineDiff(root) {
    const accept = root.locator('[data-value="accept"]');
    assert.deepEqual(await heard(root, 'accept', () => accept.click()), [{ id: 'h1' }]);
    assert.equal(await root.locator('[data-ui-word]').innerText(), 'Accepted');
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
  async TaskCard(root) {
    const review = root.locator('[data-value="review"]');
    assert.equal((await heard(root, 'review', () => review.click())).length, 1);
  },
  async Toc(root, page, copy) {
    await scrollTo(page, `second-${copy}`);
    assert.equal(await root.isVisible(), true);
    assert.deepEqual(await currentOf(root), [`#second-${copy}`]);
    await scrollTo(page, `first-${copy}`);
    assert.deepEqual(await currentOf(root), [`#first-${copy}`]);
  },
  async WorkSummary(root) {
    const steps = root.locator('button');
    assert.deepEqual(await heard(root, 'summaryToggle', () => steps.click()), [{ open: true }]);
  },
};

export async function works(page, name) {
  const roots = page.locator(`[data-sample="${name}"]`);
  assert.equal(await roots.count(), 2, `${name}: the page has 2`);
  for (const copy of [1, 2]) await checks[name](roots.nth(copy - 1), page, copy);
}
