import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { checks, works } from './checks.mjs';
import { frames, names, openBrowser, pagesAtOnce, visit } from './site.mjs';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const KNOWN =
  /^warning: The specified value .* (?:cannot be parsed|does not conform)|history_api_conflict/;

function look() {
  const keys = new Map();
  const plain = (text) =>
    text.replace(/(ui-[a-z-]+-)([a-z]\d+)(-\d+)?(?![a-z\d])/g, (_, name, key, row = '') => {
      if (!keys.has(key)) keys.set(key, keys.size);
      const counted = name === 'ui-search-dialog-results-';
      return `${name}key${keys.get(key)}${counted ? '' : row}`;
    });
  const attributesOf = (element) =>
    [...element.attributes].map(({ name, value }) => `${name}="${plain(value)}"`).sort();
  const draw = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.data.trim() === '' ? [] : [node.data];
    if (node.nodeType !== Node.ELEMENT_NODE) return [];
    const { value, checked } = node;
    const own = [node.localName, ...attributesOf(node), value, checked].join(' ');
    const silent = node.hidden || node.getAttribute('role') === 'status';
    return [own, ...(silent ? [] : [...node.childNodes].flatMap(draw))];
  };
  const copies = [...document.querySelectorAll('[data-copy]')];
  return copies.flatMap(draw);
}

const click = async (page, button) => {
  await page.evaluate((selector) => document.querySelector(selector).click(), button);
  await frames(page);
};

describe('a changed prop changes the page', { concurrency: pagesAtOnce }, () => {
  for (const name of names)
    test(`the ${name} with new values looks as a new ${name}`, () =>
      visit(
        browser,
        `/change/${name}/`,
        async (page) => {
          const count = Number(await page.locator('[data-next-values]').getAttribute('data-count'));
          await frames(page);
          const looks = new Set([JSON.stringify(await page.evaluate(look))]);
          for (let step = 1; step <= count; step += 1) {
            await click(page, '[data-next-values]');
            const kept = await page.evaluate(look);
            await click(page, '[data-mount]');
            assert.deepEqual(kept, await page.evaluate(look), `values ${step % count}`);
            looks.add(JSON.stringify(kept));
          }
          assert.ok(count === 1 || looks.size > 1, 'no value changes the page');
          if (checks[name]) await works(page, name);
        },
        { build: 'dist/dev', expected: KNOWN },
      ));
});

test('an attachment of the app runs on the root of each component', () =>
  visit(browser, '/attach/', async (page) => {
    const missed = await page.evaluate(() =>
      [...document.querySelectorAll('[data-sample]:not([data-attached])')].map(
        (root) => root.dataset.sample,
      ),
    );
    assert.deepEqual(missed, []);
  }));
