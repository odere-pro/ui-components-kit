import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { agentParts, components, layouts } from '@odere-pro/ui-components-kit-core';
import { openBrowser, openPage, pagesAtOnce } from './site.mjs';
import { addStateTools, eachControl, ringOf, tabThrough } from './states.mjs';

const RING = 1.2;
const CONTRAST = 3;

const TESTS = 4;

let browser;
const pages = [];
before(async () => {
  browser = await openBrowser();
  while (pages.length < TESTS)
    pages.push(
      await openPage(browser, '/media/', {
        reducedMotion: 'reduce',
        viewport: { width: 1280, height: 1000 },
      }),
    );
});
after(() => browser.close());

const withPage = async (mode, run) => {
  const page = pages.pop();
  try {
    await page.evaluate((value) => (document.documentElement.dataset.mode = value), mode);
    await addStateTools(page);
    await run(page);
  } finally {
    await page.context().close();
  }
};

const takesDisabled = (field) => {
  if (field.type === 'list') return takesDisabled(field.of);
  if (field.type !== 'shape') return false;
  return Object.entries(field.fields).some(
    ([name, inner]) => name === 'disabled' || takesDisabled(inner),
  );
};

describe('each control of each component', { concurrency: pagesAtOnce }, () => {
  for (const mode of ['light', 'dark'])
    test(`L-4 shows the focus ring for the keyboard, ${mode}`, () =>
      withPage(mode, async (page) => {
        await tabThrough(page);
        assert.deepEqual(await page.evaluate(() => window.missedStops()), [], 'Tab reaches each');
        const problems = [];
        await eachControl(page, 'on', async ({ at, text }) => {
          const { thickness, contrast } = await ringOf(page, at);
          if (thickness < RING) problems.push(`${text}: no ring, ${thickness.toFixed(2)} px`);
          else if (contrast < CONTRAST)
            problems.push(`${text}: the ring has ${contrast.toFixed(2)}:1`);
        });
        assert.deepEqual(problems, []);
      }));

  test('K-2 takes no focus and no press when it is disabled', () =>
    withPage('light', async (page) => {
      await tabThrough(page);
      assert.deepEqual(await page.evaluate(() => window.stopsOff()), [], 'Tab skips each');
      const problems = [];
      const names = await eachControl(page, 'off', async ({ at, text }) => {
        const control = await page.evaluateHandle((index) => window.controlAt(index), at);
        await control.scrollIntoViewIfNeeded();
        const { x, y, width, height } = await control.boundingBox();
        const state = await page.evaluate((index) => window.stateOf(index), at);
        await page.mouse.click(x + width / 2, y + height / 2);
        await page.mouse.move(0, 0);
        if ((await page.evaluate((index) => window.stateOf(index), at)) !== state)
          problems.push(`${text}: a press changes the part`);
        if (
          await control.evaluate(
            (element) => element === document.activeElement && element.matches(':disabled'),
          )
        )
          problems.push(`${text}: a press gives it the focus`);
      });
      assert.deepEqual(problems, []);
      const wanted = [...components, ...layouts, ...agentParts]
        .filter(({ props }) => takesDisabled({ type: 'shape', fields: props }))
        .map(({ name }) => name);
      assert.deepEqual(
        wanted.filter((name) => !names.has(name)),
        [],
        'a contract with `disabled`',
      );
    }));

  test('M-3 keeps its place and its size on hover', () =>
    withPage('light', async (page) => {
      const problems = [];
      await eachControl(page, 'on', async ({ at, text }) => {
        const control = await page.evaluateHandle((index) => window.controlAt(index), at);
        await control.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        const rest = await page.evaluate((index) => window.boxesOf(index), at);
        const { x, y, width, height } = await control.boundingBox();
        await page.mouse.move(x + width / 2, y + height / 2);
        const hover = await page.evaluate((index) => window.boxesOf(index), at);
        const moved = rest.findIndex((box, i) => box !== hover[i]);
        if (moved !== -1) problems.push(`${text}: ${rest[moved]} goes to ${hover[moved]}`);
      });
      assert.deepEqual(problems, []);
    }));
});
