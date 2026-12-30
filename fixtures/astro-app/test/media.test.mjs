import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, openBrowser, openPage } from './site.mjs';
import {
  addMediaTools,
  markDarkMode,
  markMore,
  markOpen,
  markPart,
  markRail,
  openLayers,
  pixelOf,
  problemsOf,
  pseudoRules,
  setRule,
  settings,
  uncovered,
} from './media.mjs';
import { kept, pixels, rows } from './media-rows.mjs';

const unsupported = { webkit: { 'forced-colors': 'WebKit has no forced colours' } };

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const pageWith = async (setting) => {
  const page = await openPage(browser, '/media/#probe', setting);
  await addMediaTools(page);
  await markPart(page);
  await markMore(page);
  await markRail(page);
  await markDarkMode(page);
  if (setting?.forcedColors) await markOpen(page);
  else await openLayers(page);
  return page;
};

for (const [name, setting] of Object.entries(settings))
  describe(`M-18 the real ${name} setting`, () => {
    let page;
    before(async () => {
      page = await pageWith(setting);
    });
    after(() => page.context().close());

    test('each part has another value on the screen', async () => {
      const screen = await pageWith();
      for (const row of rows[name])
        assert.equal((await problemsOf(screen, [row])).length, 1, `${row[0]}: ${row[1]}`);
      await screen.context().close();
    });

    test('each part has its value', { skip: unsupported[browserName]?.[name] }, async () => {
      assert.deepEqual(await problemsOf(page, rows[name]), []);
      for (const [sample, colour] of pixels[name])
        assert.deepEqual(await pixelOf(page, sample), colour, `ProgressBar ${sample}`);
    });

    test('each rule has a check that fails without the rule', async () => {
      assert.deepEqual(await uncovered(page, rows[name]), []);
      for (const key of await pseudoRules(page)) {
        await setRule(page, key, false);
        const colours = [];
        for (const [sample] of pixels[name]) colours.push(await pixelOf(page, sample));
        await setRule(page, key, true);
        assert.notDeepEqual(
          colours,
          pixels[name].map(([, colour]) => colour),
          key,
        );
      }
    });
  });

for (const name of ['print', 'forced-colors'])
  test(
    `A-6 a swatch keeps its colour in the real ${name} setting`,
    { skip: unsupported[browserName]?.[name] },
    async () => {
      const page = await pageWith(settings[name]);
      assert.deepEqual(await problemsOf(page, kept), []);
      await page.context().close();
    },
  );

test('M-18 a Button with the focus has readable text and a ring in forced colours', async () => {
  const page = await openPage(browser, '/media/', { forcedColors: 'active' });
  await page.keyboard.press('Tab');
  const looks = await page.locator('.ui-button:visible:enabled').evaluateAll((buttons) => {
    const probe = document.createElement('i');
    probe.style.cssText = 'forced-color-adjust: none; color: Canvas';
    document.body.append(probe);
    const canvas = getComputedStyle(probe).color;
    return buttons.map((button) => {
      button.focus();
      const { backgroundColor, color, outlineStyle, outlineColor } = getComputedStyle(button);
      const ground = backgroundColor.startsWith('rgba') ? canvas : backgroundColor;
      return {
        name: button.textContent.trim(),
        focused: button.matches(':focus-visible'),
        text: color !== ground,
        ring: outlineStyle === 'solid' && outlineColor !== canvas,
      };
    });
  });
  await page.context().close();
  assert.ok(looks.length > 10);
  for (const { name, ...look } of looks)
    assert.deepEqual(look, { focused: true, text: true, ring: true }, name);
});
