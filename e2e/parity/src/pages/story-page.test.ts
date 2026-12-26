import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { readPng } from '../images/png.ts';
import { serve, type Site } from './site.ts';
import { showStory } from './story-page.ts';

const STORY = 'a-story';
const look = { name: 'light', mode: 'light', theme: 'default', width: 400 } as const;

const page = `<!doctype html>
<body style="margin: 0; background: rgb(255, 0, 0)">
<main style="block-size: 2000px">Text</main>
<script>
  window.__STORYBOOK_PREVIEW__ = {
    channel: { last: () => [{ storyId: '${STORY}', status: 'success' }] },
  };
  window.sizes = [];
  addEventListener('resize', () => {
    window.sizes.push(innerHeight);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.body.style.background = 'rgb(0, 128, 0)';
      }),
    );
  });
</script>`;

let browser: Browser;
let site: Site;

beforeAll(async () => {
  const folder = mkdtempSync(join(tmpdir(), 'story-page-'));
  writeFileSync(join(folder, 'iframe.html'), page);
  writeFileSync(
    join(folder, 'index.json'),
    JSON.stringify({
      entries: { [STORY]: { id: STORY, type: 'story', importPath: './src/a.stories.ts' } },
    }),
  );
  [site, browser] = await Promise.all([serve(folder), chromium.launch()]);
}, 60_000);

afterAll(async () => {
  site.stop();
  await browser.close();
});

it('the page gets its full size 1 time, answers to it, and then the picture is taken', async () => {
  const tab = await browser.newPage();
  for (let visit = 0; visit < 5; visit += 1) {
    const { image, status, tree } = await showStory(tab, site.origin, STORY, look);
    const { width, height, rgba } = readPng(image);
    expect([width, height]).toEqual([400, 2000]);
    expect([...rgba.slice(-4)]).toEqual([0, 128, 0, 255]);
    expect(await tab.evaluate(() => Reflect.get(window, 'sizes') as number[])).toEqual([2000]);
    expect(status).toBe('success');
    expect(tree).toContain('Text');
  }
});
