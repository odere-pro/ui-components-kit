import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, openPage } from './site.mjs';
import { currentOf, scrollTo } from './scripts.mjs';

const WIDE = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (path, options, run) => {
  const page = await openPage(browser, path, options);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  try {
    await run(page);
    assert.deepEqual(errors, []);
  } finally {
    await page.context().close();
  }
};

describe('the pattern document page', () => {
  for (const [name, viewport] of Object.entries({ WIDE, PHONE }))
    test(`the navigation marks the part and the section on the screen, ${name}`, () =>
      visit('/pattern/document/', { viewport }, async (page) => {
        for (const [part, section] of [
          ['start', 'start-install'],
          ['use', 'use-check'],
          ['use', 'use-install'],
          ['start', 'start-check'],
        ]) {
          await scrollTo(page, section);
          assert.deepEqual(await currentOf(page.locator('.ui-part-nav')), [`#${part}`]);
          const shown = page.locator('.ui-toc:visible');
          assert.equal(await shown.count(), 1);
          assert.deepEqual(await currentOf(shown), [`#${section}`]);
        }
      }));

  test('the top bar stays above the text on a phone', () =>
    visit('/pattern/document/', { viewport: PHONE }, async (page) => {
      const tops = await page.evaluate(() => {
        const bar = document.querySelector('.ui-frame > [data-slot="left"]');
        const middle = bar.getBoundingClientRect().height / 2;
        return [...document.querySelectorAll('main .ui-button')].map((button) => {
          const box = button.getBoundingClientRect();
          const top = box.top + window.scrollY + box.height / 2 - middle;
          window.scrollTo({ top, behavior: 'instant' });
          const under = button.getBoundingClientRect();
          const point = [under.left + under.width / 2, under.top + under.height / 2];
          return {
            under: Math.abs(point[1] - middle) < 2,
            bar: bar.contains(document.elementFromPoint(...point)),
          };
        });
      });
      assert.deepEqual(tops, Array(4).fill({ under: true, bar: true }));
    }));

  test('the top bar shows the full focus ring of each control on a phone', () =>
    visit('/pattern/document/', { viewport: PHONE }, async (page) => {
      const controls = page.locator('.ui-frame > [data-slot="left"] :is(a, button)');
      const count = await controls.count();
      assert.ok(count > 2);
      const order = [...Array(count).keys()];
      for (const index of [...order, ...order.toReversed()]) {
        const control = controls.nth(index);
        await control.focus();
        const space = await control.evaluate(async (element) => {
          const measure = () => {
            const { outlineOffset, outlineWidth, outlineStyle } = getComputedStyle(element);
            const ring = parseFloat(outlineOffset) + parseFloat(outlineWidth);
            const own = element.getBoundingClientRect();
            const bar = element.closest('[data-slot]').getBoundingClientRect();
            return {
              drawn: outlineStyle === 'solid',
              top: own.top - ring - bar.top,
              bottom: bar.bottom - own.bottom - ring,
            };
          };
          let now = measure();
          for (let frame = 0; frame < 60 && (now.top < 0 || now.bottom < 0); frame += 1) {
            await new Promise(requestAnimationFrame);
            now = measure();
          }
          return now;
        });
        assert.ok(space.drawn, `control ${index} has a ring`);
        assert.ok(space.top >= 0 && space.bottom >= 0, `${index}: ${JSON.stringify(space)}`);
      }
    }));

  test('a mode switch changes the colours of the other components', () =>
    visit('/pattern/document/', { viewport: WIDE, reducedMotion: 'reduce' }, async (page) => {
      const colours = () =>
        page.evaluate(() =>
          [
            ['.ui-frame', 'backgroundColor'],
            ['.ui-frame > aside', 'backgroundColor'],
            ['.ui-part h2', 'color'],
            ['.ui-toc a', 'color'],
            ['main .ui-button', 'backgroundColor'],
            ['main .ui-button', 'color'],
          ].map(
            ([selector, property]) =>
              `${selector} ${property}: ${getComputedStyle(document.querySelector(selector))[property]}`,
          ),
        );
      const before = await colours();
      await page.locator('[data-ui-mode] > button').click();
      const other = await colours();
      for (const [index, colour] of other.entries()) assert.notEqual(colour, before[index]);
      await page.locator('[data-ui-mode] > button').click();
      assert.deepEqual(await colours(), before);
    }));
});

describe('the pattern agent task view', () => {
  const view = (run) => visit('/pattern/agent-tasks/', {}, run);
  const panel = (page, task) => page.locator(`#review-${task}`);
  const review = (page, task) =>
    page.locator(`[data-task="${task}"] [data-value="review"]`).click();

  test('a card opens its own review, and a commit closes only that review', () =>
    view(async (page) => {
      await review(page, 'report');
      assert.equal(await panel(page, 'report').isVisible(), true);
      assert.equal(await panel(page, 'orders').isVisible(), false);
      await review(page, 'orders');

      const report = panel(page, 'report');
      await report.locator('[data-value="accept"]').click();
      await report.locator('[data-value="apply"]').click();
      assert.deepEqual(await report.locator('[data-ui-word]').allInnerTexts(), [
        'Accepted',
        'Applied',
      ]);
      assert.equal(await panel(page, 'orders').locator('[data-value="accept"]').isVisible(), true);

      await report.locator('[data-value="commit"]').click();
      const closed = await report.getAttribute('data-ui-closed-label');
      assert.equal(await report.getByRole('button').count(), 0);
      await report.getByText(closed, { exact: true }).waitFor();
      assert.equal(await panel(page, 'orders').getAttribute('data-closed'), null);
      assert.equal(await panel(page, 'orders').locator('[data-value="commit"]').isVisible(), true);
    }));

  test('the summary opens the log, and each card has the state of its step', () =>
    view(async (page) => {
      const log = page.locator('#log');
      assert.equal(await log.isVisible(), false);
      await page.locator('[data-ui-summary]').click();
      assert.equal(await log.isVisible(), true);
      const steps = log.locator('details').filter({ has: page.locator('.ui-tool-call-card') });
      const states = [];
      for (const step of await steps.all()) {
        const summary = step.locator('summary');
        await summary.click();
        const card = step.locator('.ui-agent-state');
        assert.equal(await card.count(), 1);
        assert.equal(await card.isVisible(), true);
        const own = await summary.getAttribute('data-state');
        assert.equal(await card.getAttribute('data-state'), own);
        assert.equal(
          (await card.innerText()).trim(),
          (await summary.locator('.ui-visually-hidden').textContent()).trim(),
        );
        states.push(own);
      }
      assert.deepEqual(states, ['done', 'working']);
      await page.locator('[data-ui-summary]').click();
      assert.equal(await log.isVisible(), false);
    }));
});
