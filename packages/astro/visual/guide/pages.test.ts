import { chromium, type Browser, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { compareImages } from './compareImages.ts';
import { drawReference, guideFonts } from './referencePage.ts';

const FONTS = guideFonts();
const guideOf = ({ style = '<style>p { margin: 0; }</style>', body = '<p>{{word}}</p>' }) => `
  <x-dc><helmet>${style}</helmet>${body}</x-dc>
  <script type="text/x-dc">class Component extends DCLogic { renderVals() { return { word: 'Runs' }; } }</script>`;

let browser: Browser;
let page: Page;

const box = async (width: number, height: number, mark = 0) => {
  const edge = `box-shadow: inset ${String(mark)}px 0 red`;
  const size = `width: ${String(width)}px; height: ${String(height)}px`;
  await page.setContent(`<div style="background: teal; ${size}; ${edge}"></div>`);
  return page.locator('div').screenshot();
};

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

afterAll(() => browser.close());

describe('the images of the comparison', () => {
  it('GI-1 finds 0 different pixels in the same image and each pixel of a mark', async () => {
    const plain = await box(20, 10);
    expect(await compareImages(page, plain, await box(20, 10))).toMatchObject({ pixels: 0 });
    expect(await compareImages(page, plain, await box(20, 10, 1))).toMatchObject({ pixels: 10 });
  });

  it('GI-2 counts each pixel that only 1 image has, and no pixel that none has', async () => {
    const result = await compareImages(page, await box(100, 50), await box(90, 60));
    expect(result).toMatchObject({ pixels: 1400, total: 5900, strongest: 255 });
  });
});

describe('the page of the guide', () => {
  it('GI-3 fills each value of the template', async () => {
    await drawReference(page, guideOf({}), FONTS);
    expect(await page.locator('p').textContent()).toBe('Runs');
  });

  it('GI-4 stops when a value stays open or when a style would be lost', async () => {
    const styles = '<style>p {}</style><style>b {}</style>';
    await expect(drawReference(page, guideOf({ style: styles }), FONTS)).rejects.toThrow('1 style');
    const open = guideOf({ body: '<p>{{ word }}</p>' });
    await expect(drawReference(page, open, FONTS)).rejects.toThrow('not filled');
  });

  it('GI-5 keeps a height in vh when the window grows', async () => {
    const body = '<p style="min-height: 100vh">{{word}}</p>';
    await drawReference(page, guideOf({ body }), FONTS);
    await page.setViewportSize({ width: 1440, height: 2000 });
    expect(await page.locator('p').evaluate((part) => part.clientHeight)).toBe(900);
  });
});
