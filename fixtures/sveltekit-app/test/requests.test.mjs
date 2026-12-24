import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { server } from '../dist/server.js';
import { openBrowser, visit } from './site.mjs';

let browser;
before(async () => {
  await server.init({ env: {} });
  browser = await openBrowser();
});
after(() => browser.close());

const meetingOf = (count) => {
  const { promise, resolve } = Promise.withResolvers();
  let here = 0;
  return () => {
    here += 1;
    if (here === count) resolve();
    return promise;
  };
};

async function sectionsOf(count) {
  globalThis.meet = meetingOf(count);
  const pages = await Promise.all(
    Array.from({ length: count }, async () => {
      const answer = await server.respond(new Request('http://localhost/texts/'), {
        getClientAddress: () => '127.0.0.1',
      });
      assert.equal(answer.status, 200);
      return answer.text();
    }),
  );
  return pages.map((html) =>
    [...html.matchAll(/<(?:h1|section)[^>]* id="([^"]+)"/g)].map(([, id]) => id),
  );
}

test('requests at the same time give 2 Markdown texts the ids of 1 request', async () => {
  const [alone] = await sectionsOf(1);
  assert.equal(alone.length, 6);
  assert.equal(new Set(alone).size, 6, `an id shows 2 times: ${alone}`);
  for (const ids of await sectionsOf(3)) assert.deepEqual(ids, alone);
  assert.deepEqual(await sectionsOf(1), [alone]);
});

test('2 Markdown texts keep the ids of the server in the browser', () =>
  visit(browser, '/texts/', async (page) => {
    const [alone] = await sectionsOf(1);
    await page.locator('.ui-markdown').nth(1).waitFor();
    assert.deepEqual(
      await page.locator(':is(h1, section)[id]').evaluateAll((all) => all.map(({ id }) => id)),
      alone,
    );
  }));
