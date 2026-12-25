import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, goBack, goForward, openBrowser, pressLink, visit } from './site.mjs';

const SKIP = 'a[href="#main"]';
const PART = '[data-part-link]';
const PLACE = 1000;
const SAFARI =
  browserName === 'webkit' && 'Safari gives the styles no way to tell this Back from a press';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const placeOf = (page) => page.evaluate(() => Math.round(scrollY));

const jumpTo = (page, top) =>
  page.evaluate(async (to) => {
    window.scrollTo({ top: to, behavior: 'instant' });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, top);

const settled = (page) =>
  page.evaluate(async () => {
    for (let last = scrollY, same = 0; same < 12; last = scrollY) {
      await new Promise((done) => requestAnimationFrame(done));
      same = scrollY === last ? same + 1 : 0;
    }
  });

async function placesBetween(page, act) {
  const from = await placeOf(page);
  await page.evaluate(() => {
    window.places = [];
    window.addEventListener('scroll', () => window.places.push(scrollY));
  });
  await act();
  await page.waitForFunction((start) => Math.round(scrollY) !== start, from);
  await settled(page);
  const to = await placeOf(page);
  const [low, high] = [Math.min(from, to) + 2, Math.max(from, to) - 2];
  return page.evaluate(
    ([min, max]) => window.places.filter((place) => place > min && place < max).length,
    [low, high],
  );
}

const pressKey = async (page, link) => {
  await page.locator(link).focus();
  await page.keyboard.press('Enter');
};

const open = (run, options = {}) =>
  visit(browser, '/frame/one/', run, {
    reducedMotion: 'no-preference',
    viewport: { width: 1440, height: 800 },
    ...options,
  });

const glides = async (page, act) => assert.ok((await placesBetween(page, act)) > 1, 'it jumps');
const jumps = async (page, act) => assert.equal(await placesBetween(page, act), 0, 'it glides');

describe('M-3 a page change starts at once', () => {
  const changes = async (page) => {
    await jumpTo(page, PLACE);
    await jumps(page, () => pressLink(page));
    assert.equal(await page.locator('h1').innerText(), 'Page two');
    assert.equal(await placeOf(page), 0);
    await jumps(page, () => goBack(page));
    assert.equal(await placeOf(page), PLACE);
    await jumps(page, () => goForward(page));
    assert.equal(await placeOf(page), 0);
  };

  test('the next page, Back and forward', () => open(changes));

  test('after the skip link, whose target stays in the layout', () =>
    open(async (page) => {
      await pressKey(page, SKIP);
      await settled(page);
      assert.equal(await page.evaluate(() => document.querySelector(':target').id), 'main');
      await changes(page);
    }));

  test('after a link to a part of the page', () =>
    open(async (page) => {
      await page.locator(PART).click();
      await settled(page);
      await changes(page);
    }));
});

describe('M-3 Back starts at once with a target in the page', () => {
  const back = (page) => page.evaluate(() => history.back());
  const backInPage = (move) =>
    open(async (page) => {
      await page.locator(PART).click();
      await settled(page);
      await move(page);
      await jumps(page, () => back(page));
      assert.equal(await placeOf(page), 0);
    });

  test('Back inside the page', () => backInPage((page) => page.mouse.move(1300, 700)));

  test('Back inside the page, with the pointer on the link', { todo: SAFARI }, () =>
    backInPage((page) => page.locator(PART).hover()),
  );

  test('Back to a page with a target, with the pointer on the link', () =>
    open(async (page) => {
      await page.locator(PART).click();
      await settled(page);
      const place = await placeOf(page);
      await pressLink(page);
      await page.locator(PART).hover();
      await jumps(page, () => goBack(page));
      assert.equal(await placeOf(page), place);
    }));

  test('a link to a part of the next page', () =>
    open(async (page) => {
      await page.evaluate(() => {
        const link = document.querySelector('[data-next]');
        link.setAttribute('href', `${link.getAttribute('href')}#last`);
      });
      await jumps(page, () => pressLink(page));
    }));
});

describe('M-3 a link to a part of the page glides', () => {
  test('with the mouse, also the second time', () =>
    open(async (page) => {
      await glides(page, () => page.locator(PART).click());
      await jumpTo(page, 0);
      await glides(page, () => page.locator(PART).click());
    }));

  test('with the keyboard', () => open((page) => glides(page, () => pressKey(page, PART))));

  test('the skip link', () =>
    open(async (page) => {
      await page.locator(SKIP).focus();
      await jumpTo(page, PLACE);
      await glides(page, () => page.keyboard.press('Enter'));
    }));
});

test('M-5 a link to a part of the page jumps with reduced motion', () =>
  open(
    async (page) => {
      await jumps(page, () => page.locator(PART).click());
      await page.locator(SKIP).focus();
      await jumpTo(page, PLACE);
      await jumps(page, () => page.keyboard.press('Enter'));
    },
    { reducedMotion: 'reduce' },
  ));
