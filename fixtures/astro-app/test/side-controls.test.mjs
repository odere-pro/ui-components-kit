import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { followLink, openBrowser, openPage } from './site.mjs';
import { scrollTo } from './scripts.mjs';

const CONTROLS = '.ui-frame > :is([data-part$="-handle"], [data-part$="-toggle"])';
const STRICT = {
  'content-security-policy':
    "default-src 'self'; style-src-elem 'self' 'unsafe-inline'; base-uri 'none'; require-trusted-types-for 'script'",
};

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (run, options = {}) => {
  const page = await openPage(browser, '/side-controls/one/', {
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    ...options,
  });
  try {
    await run(page);
  } finally {
    await page.context().close();
  }
};

const column = (page, side) => page.locator(`.ui-frame > aside[data-slot="${side}"]`);
const handle = (page, side) => page.locator(`.ui-frame > [data-part="${side}-handle"]`);
const button = (page, side) => page.locator(`.ui-frame > [data-part="${side}-toggle"] > button`);
const widthOf = async (page, side) => Math.round((await column(page, side).boundingBox()).width);
const shown = (page) => page.locator(CONTROLS).filter({ visible: true }).count();

const choose = async (page) => {
  await handle(page, 'left').press('End');
  await button(page, 'right').click();
};

const watchFirstPaint = (page) =>
  page.addInitScript(() => {
    new MutationObserver((_, watch) => {
      const side = document.querySelector('aside[data-slot="right"]');
      if (!side) return;
      watch.disconnect();
      requestAnimationFrame(() => {
        window.firstPaint = [
          Math.round(
            document.querySelector('aside[data-slot="left"]').getBoundingClientRect().width,
          ),
          getComputedStyle(side).display,
        ];
      });
    }).observe(document, { childList: true, subtree: true });
  });

for (const [name, headers] of [
  ['', undefined],
  [' under a strict policy with Trusted Types', STRICT],
])
  test(`S-6 a new load shows the saved columns before the first paint${name}`, () =>
    visit(
      async (page) => {
        const problems = [];
        page.on('pageerror', ({ message }) => problems.push(message));
        page.on('console', (line) => line.type() === 'error' && problems.push(line.text()));
        await choose(page);
        await watchFirstPaint(page);
        await page.reload();
        await page.waitForFunction(() => window.firstPaint !== undefined);
        assert.deepEqual(await page.evaluate(() => window.firstPaint), [377, 'none']);
        assert.equal(await handle(page, 'left').getAttribute('aria-valuenow'), '100');
        assert.equal(await button(page, 'right').getAttribute('aria-expanded'), 'false');
        assert.deepEqual(problems, []);
      },
      { headers },
    ));

test('S-6 the toggle of a saved collapsed column has the quiet fill before its script runs', () =>
  visit(async (page) => {
    await button(page, 'left').click();
    await page.route(
      (url) => url.pathname.endsWith('.js') && url.pathname !== '/side-columns.js',
      (route) => route.abort(),
    );
    await page.reload();
    const toggle = button(page, 'left');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    const fillOf = (side) =>
      button(page, side).evaluate((element) => getComputedStyle(element).backgroundColor);
    const quiet = await toggle.evaluate((element) => {
      const probe = document.createElement('i');
      probe.style.background = 'var(--ui-color-fill-quiet)';
      element.after(probe);
      const fill = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return fill;
    });
    assert.equal(await fillOf('left'), quiet);
    assert.notEqual(await fillOf('right'), quiet);
  }));

test('S-6 a page change keeps the columns at the swap', () =>
  visit(async (page) => {
    await choose(page);
    await page.evaluate(() =>
      document.addEventListener('astro:after-swap', () => {
        const { style, dataset } = document.documentElement;
        window.atSwap = [style.getPropertyValue('--ui-side-now-left'), 'rightCollapsed' in dataset];
      }),
    );
    await followLink(page);
    assert.deepEqual(await page.evaluate(() => window.atSwap), ['1', true]);
    assert.equal(await widthOf(page, 'left'), 377);
    await button(page, 'right').click();
    assert.equal(await widthOf(page, 'right'), 198);
  }));

test('S-6 a page with no script has the first widths and no control', () =>
  visit(
    async (page) => {
      assert.equal(await shown(page), 0);
      assert.deepEqual([await widthOf(page, 'left'), await widthOf(page, 'right')], [248, 198]);
    },
    { javaScriptEnabled: false },
  ));

test('S-6 a narrow page has no control and shows a collapsed column', () =>
  visit(async (page) => {
    assert.equal(await shown(page), 4);
    await button(page, 'left').click();
    await button(page, 'right').click();
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await shown(page), 0);
    for (const side of ['left', 'right']) assert.equal(await column(page, side).isVisible(), true);
    const bar = await column(page, 'left').boundingBox();
    const label = await column(page, 'left').locator('label').boundingBox();
    assert.equal(bar.height, 55);
    assert.ok(label.y >= bar.y && label.y < bar.y + 34, `the bar starts at ${label.y}`);
  }));

test('S-6 print has no control', () =>
  visit(async (page) => {
    await page.emulateMedia({ media: 'print' });
    assert.equal(await shown(page), 0);
  }));

test('S-6 the dotted ProgressBar fits the least and the largest left column', () =>
  visit(async (page) => {
    const bar = column(page, 'left').locator('.ui-progress-bar');
    for (const [key, width] of [
      ['Home', 178],
      ['End', 377],
    ]) {
      await handle(page, 'left').press(key);
      assert.equal(await widthOf(page, 'left'), width);
      await scrollTo(page, 'use');
      assert.equal(await bar.locator('p').textContent(), 'Part 2 of 2');
      await scrollTo(page, 1);
      assert.equal(await bar.locator('[data-ui-progress-text]').innerText(), '100% read');
      const over = await column(page, 'left').evaluate(
        (side) => side.scrollWidth - side.clientWidth,
      );
      assert.equal(over, 0);
      const { width: drawn } = await bar.locator('progress').boundingBox();
      assert.ok(drawn >= 55 && drawn % 4 === 0, `the bar is ${drawn} px`);
      await scrollTo(page, 0);
    }
  }));
