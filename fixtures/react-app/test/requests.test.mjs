import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { render } from '../dist/server/server.js';
import { openBrowser, visit } from './site.mjs';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const idsOf = (html) =>
  [...html.matchAll(/<(?:h1|section)[^>]* id="([^"]+)"/g)].map(([, id]) => id);

async function sectionsOf(count) {
  const { promise, resolve } = Promise.withResolvers();
  let done = 0;
  const pages = Array.from({ length: count }, async () => {
    const html = await render('/texts/', promise);
    done += 1;
    return html;
  });
  for (let turn = 0; turn < 20; turn += 1) await nextTurn();
  assert.equal(done, 0, 'a request did not wait for the others');
  resolve();
  return (await Promise.all(pages)).map(idsOf);
}

test('requests at the same time give 2 Markdown texts the ids of 1 request', async () => {
  const [alone] = await sectionsOf(1);
  assert.equal(alone.length, 6);
  assert.equal(new Set(alone).size, 6, `an id shows 2 times: ${alone}`);
  for (const ids of await sectionsOf(3)) assert.deepEqual(ids, alone);
  assert.deepEqual(await sectionsOf(1), [alone]);
});

for (const build of ['dist', 'dist/dev'])
  test(`2 Markdown texts keep the ids of the server in the browser, ${build}`, () =>
    visit(
      browser,
      '/texts/',
      async (page) => {
        const [alone] = await sectionsOf(1);
        await page.waitForFunction(() => 'later' in document.documentElement.dataset);
        assert.deepEqual(
          await page.locator(':is(h1, section)[id]').evaluateAll((all) => all.map(({ id }) => id)),
          alone,
        );
      },
      { build },
    ));
