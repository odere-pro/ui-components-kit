import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { contrast, rgbOf } from './pixels.mjs';
import { openBrowser, openPage } from './site.mjs';

const SCALE = 2;
const classic = await readFile(
  fileURLToPath(import.meta.resolve('@odere-pro/ui-components-kit-tokens/classic.css')),
  'utf8',
);
const FULL_LIGHT = '[data-ui-aura] *::after { opacity: 1 !important }';
const NO_RING = '* { outline-color: transparent !important }';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const groundsAt = async ([ground, ringed, near]) => {
  const pixels = async (source) => {
    const picture = new Image();
    picture.src = `data:image/png;base64,${source}`;
    await picture.decode();
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [picture.width, picture.height];
    const context = canvas.getContext('2d');
    context.drawImage(picture, 0, 0);
    return context.getImageData(0, 0, canvas.width, canvas.height);
  };
  const [{ data, width }, ring] = [await pixels(ground), await pixels(ringed)];
  const found = new Set();
  for (let at = 0; at < data.length; at += 4)
    if ([0, 1, 2].some((i) => Math.abs(data[at + i] - ring.data[at + i]) > 8))
      for (let y = -near; y <= near; y += 1)
        for (let x = -near; x <= near; x += 1) found.add(at + 4 * (y * width + x));
  return [...new Set([...found].map((at) => data.slice(at, at + 3).join(' ')))];
};

const weakest = async (page, name) => {
  const place = page.locator(`[data-case="${name}"]`);
  await place
    .locator('button, input, textarea, a')
    .first()
    .evaluate((control) => control.focus({ focusVisible: true }));
  const { x, y, width, height } = await place.boundingBox();
  const clip = { x: x - 48, y: y - 48, width: width + 96, height: height + 96 };
  const shot = async () => (await page.screenshot({ clip, fullPage: true })).toString('base64');
  const ringed = await shot();
  const style = await page.addStyleTag({ content: NO_RING });
  const ground = await shot();
  await style.evaluate((element) => element.remove());
  const colours = await page.evaluate(groundsAt, [ground, ringed, SCALE]);
  assert.ok(colours.length > 0, `${name}: no ring`);
  const ring = rgbOf(
    await page.evaluate(() => {
      document.body.style.accentColor = 'var(--ui-color-focus)';
      return getComputedStyle(document.body).accentColor;
    }),
  );
  return Math.min(...colours.map((colour) => contrast(rgbOf(colour), ring)));
};

describe('A-4 the focus ring touches no light of the aura', () => {
  for (const theme of ['default', 'classic'])
    for (const colorScheme of ['light', 'dark'])
      test(`the ring has 3:1 or more on each side, ${theme}, ${colorScheme}`, async () => {
        const page = await openPage(browser, '/aura/', {
          colorScheme,
          deviceScaleFactor: SCALE,
          reducedMotion: 'reduce',
          viewport: { width: 560, height: 1200 },
        });
        await page.addStyleTag({ content: `${theme === 'classic' ? classic : ''} ${FULL_LIGHT}` });
        const problems = [];
        for (const name of [
          'button',
          'seal button',
          'field',
          'date',
          'slider',
          'tooltip',
          'link',
          'composer',
        ]) {
          const ratio = await weakest(page, name);
          if (process.env.SHOW) console.log(theme, colorScheme, name, ratio.toFixed(2));
          if (ratio < 3) problems.push(`${name}: ${ratio.toFixed(2)}:1`);
        }
        await page.context().close();
        assert.deepEqual(problems, []);
      });
});
