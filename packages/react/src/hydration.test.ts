import { renderToString } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import * as hydrationPage from './test/hydration-page.tsx';

type HydrationWindow = Window & { testPage: typeof hydrationPage };

describe('each story draws on the server, then wakes up in the browser', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./hydration-page.tsx'));
  }, 90_000);
  afterAll(() => close());

  it.each(hydrationPage.stories)('$id', async ({ id, page: story }) => {
    faults.length = 0;
    const html = renderToString(story);
    expect(html).not.toBe('');
    const found = await page.evaluate(
      ([name, text]) => (window as unknown as HydrationWindow).testPage.hydrate(name, text),
      [id, html] as const,
    );
    expect([...found, ...faults]).toEqual([]);
  });
});
