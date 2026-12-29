import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, groundOf, rgbOf } from './pixels.mjs';
import { browserName, openBrowser, openPage } from './site.mjs';

const PHONE = { width: 390, height: 844 };
const PAGES = [
  { path: '/side-controls/one/', bar: 'aside[data-slot="left"]' },
  { path: '/pattern/top-bar/', bar: 'header[data-slot="top"]' },
];
const GROUNDS = {
  black: '#000',
  white: '#fff',
  ink: 'var(--ui-color-text)',
  picture:
    'repeating-conic-gradient(#e00 0 25%, #ff0 0 50%, #00f 0 75%, #0c0 0 100%) 0 0 / 26px 26px',
};
const HIDE_TEXT =
  'aside *, header * { color: transparent !important; transition: none !important }';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async ({ path }, mode, run) => {
  const page = await openPage(browser, path, { viewport: PHONE, reducedMotion: 'reduce' });
  try {
    await page.evaluate(async (value) => {
      document.documentElement.dataset.mode = value;
      await document.fonts.ready;
    }, mode);
    await run(page);
  } finally {
    await page.context().close();
  }
};

const putUnder = (page, ground) =>
  page.evaluate(async (background) => {
    const block = document.createElement('div');
    block.style.cssText = `block-size: 3000px; margin-inline: -21px; background: ${background}`;
    document.querySelector('main').replaceChildren(block);
    window.scrollTo({ top: 600, behavior: 'instant' });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, ground);

const textsIn = (page, bar) =>
  page.locator(bar).evaluate((element) => {
    const { top: start, bottom: end } = element.getBoundingClientRect();
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const found = [];
    while (walker.nextNode()) {
      const { parentElement: parent, data } = walker.currentNode;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const box = range.getBoundingClientRect();
      const [top, bottom] = [Math.max(box.top, start), Math.min(box.bottom, end)];
      const [left, right] = [Math.max(box.left, 0), Math.min(box.right, innerWidth)];
      if (data.trim() === '' || right - left < 4 || bottom - top < 4) continue;
      if (!parent.checkVisibility({ visibilityProperty: true })) continue;
      const clip = { x: left, y: top, width: right - left, height: bottom - top };
      found.push({ text: data.trim(), colour: getComputedStyle(parent).color, clip });
    }
    return found;
  });

const groundsOf = async (page, bar) => {
  const texts = await textsIn(page, bar);
  assert.ok(texts.length > 0, 'the bar has no text');
  const style = await page.addStyleTag({ content: HIDE_TEXT });
  const found = [];
  for (const text of texts) found.push({ ...text, ...(await groundOf(page, text.clip)) });
  await style.evaluate((element) => element.remove());
  return found;
};

const isSolid = async (page, bar) => {
  const seen = [];
  for (const ground of [GROUNDS.black, GROUNDS.white]) {
    await putUnder(page, ground);
    const { x, y } = await page.locator(bar).boundingBox();
    const { darkest } = await groundOf(page, { x: x + 2, y: y + 40, width: 8, height: 8 });
    seen.push(darkest.join(' '));
  }
  return seen[0] === seen[1];
};

describe('S-3 the glass top bar of a phone', () => {
  for (const place of PAGES)
    for (const mode of ['light', 'dark'])
      test(`C-5 each text of ${place.bar} has 4.5:1 over each content, ${mode}`, () =>
        visit(place, mode, async (page) => {
          for (const [name, ground] of Object.entries(GROUNDS)) {
            await putUnder(page, ground);
            for (const { text, colour, darkest, lightest } of await groundsOf(page, place.bar)) {
              const lowest = Math.min(
                ...[darkest, lightest].map((pixel) => contrast(rgbOf(colour), pixel)),
              );
              assert.ok(lowest >= 4.5, `"${text}" over ${name} has ${lowest.toFixed(2)}:1`);
            }
          }
        }));

  for (const place of PAGES)
    test(`the content shows through ${place.bar} at rest, and not while it has the focus`, () =>
      visit(place, 'light', async (page) => {
        assert.equal(await isSolid(page, place.bar), false, 'at rest');
        await page
          .locator(`${place.bar} :is(a, button):visible`)
          .first()
          .evaluate((control) => control.focus({ focusVisible: true, preventScroll: true }));
        assert.equal(await isSolid(page, place.bar), true, 'with the keyboard focus');
      }));

  test('the bar is solid while its list is open', () =>
    visit(PAGES[1], 'light', async (page) => {
      await page.locator('[data-part="menu-button"]').click();
      assert.equal(await isSolid(page, PAGES[1].bar), true);
    }));

  test('the bar is solid with less transparency', { skip: browserName !== 'chromium' }, () =>
    visit(PAGES[0], 'light', async (page) => {
      const session = await page.context().newCDPSession(page);
      await session.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
      });
      assert.equal(await isSolid(page, PAGES[0].bar), true);
    }),
  );
});
