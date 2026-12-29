import { chromium, type Browser, type Page } from 'playwright';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import { startSmall } from '../test/small-sites.ts';
import { DESKTOP_STORY, WIDE_WINDOW } from './sizes.ts';

describe('the comparison page', () => {
  let small: Awaited<ReturnType<typeof startSmall>>;
  let browser: Browser;
  let page: Page;
  const problems: string[] = [];

  beforeAll(async () => {
    [small, browser] = await Promise.all([startSmall(['astro', 'svelte']), chromium.launch()]);
  });
  afterAll(async () => {
    await browser.close();
    await small.stop();
  });

  beforeEach(async () => {
    problems.length = 0;
    page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(3000);
    page.on('pageerror', ({ message }) => problems.push(message));
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(message.text());
    });
    await page.goto(small.origin);
    await page.getByRole('region', { name: 'Svelte' }).waitFor();
  });
  afterEach(async () => {
    await page.close();
    expect(problems).toEqual([]);
  });

  const side = (name: string) => page.getByRole('region', { name });
  const storyIn = (name: string) => side(name).frameLocator('iframe').locator('#what');
  const names = () =>
    page.locator('#sides > section:visible').evaluateAll((all) => all.map((one) => one.ariaLabel));
  const innerWidths = () =>
    page
      .locator('iframe:visible')
      .evaluateAll((all) => all.map((one) => (one as HTMLIFrameElement).contentWindow?.innerWidth));
  const scrollsOf = (selector: string) =>
    page.locator('iframe:visible').evaluateAll(
      (all, inside) =>
        all.map((one) => {
          const story = (one as HTMLIFrameElement).contentDocument;
          return (inside ? story?.querySelector(inside) : story?.scrollingElement)?.scrollTop;
        }),
      selector,
    );
  const frameOf = (library: string) => {
    const frame = page.frames().find((one) => one.url().includes(`/${library}/`));
    if (frame === undefined) throw new Error(`The page shows no ${library}`);
    return frame;
  };

  test('both sides show the same story, mode and theme, also after a reload', async () => {
    await page.getByRole('button', { name: 'Quiet' }).click();
    await page.getByLabel('Mode').selectOption('Light');
    await page.getByLabel('Theme').selectOption('Classic');
    const query =
      'viewMode=story&id=button--quiet&globals=theme:light;uiTheme:classic;a11y.manual:!true';
    const same = async () => {
      for (const [label, library] of [
        ['Astro', 'astro'],
        ['Svelte', 'svelte'],
      ] as const)
        await storyIn(label).getByText(`/${library}/iframe.html?${query}`).waitFor();
    };
    await same();
    await page.reload();
    await same();
    expect(await page.locator('html').getAttribute('data-mode')).toBe('light');
    expect(await page.getByRole('heading', { level: 1 }).innerText()).toBe(
      'Button / Quiet (2 of 3)',
    );
  });

  test('a side takes another library, and the other side takes its place', async () => {
    await page.getByLabel('Left').selectOption('Svelte');
    expect(await names()).toEqual(['Svelte', 'Astro']);
    await page.reload();
    await side('Astro').waitFor();
    expect(await names()).toEqual(['Svelte', 'Astro']);
    const react = page.getByLabel('Left').locator('option[value="react"]');
    expect(await react.textContent()).toBe('React (not built yet)');
    expect(await react.isDisabled()).toBe(true);
  });

  test('a very wide window shows 3 sides, each with the width of a desktop story', async () => {
    await page.setViewportSize({ width: WIDE_WINDOW - 1, height: 1200 });
    expect(await names()).toEqual(['Astro', 'Svelte']);
    await page.setViewportSize({ width: WIDE_WINDOW, height: 1200 });
    await side('React').getByText('React is not built yet.').waitFor();
    expect(await names()).toEqual(['Astro', 'Svelte', 'React']);
    await expect.poll(innerWidths).toEqual([DESKTOP_STORY, DESKTOP_STORY]);
  });

  test('a story that is wider than its side gets smaller', async () => {
    await page.getByLabel('Width').selectOption('Desktop, 1440 px');
    await expect.poll(innerWidths).toEqual([1440, 1440]);
    const inside = await side('Astro').locator('iframe').boundingBox();
    const room = await side('Astro').locator('.room').boundingBox();
    expect(inside?.width).toBeCloseTo(room?.width ?? 0, 0);
    expect(inside?.height).toBeCloseTo(room?.height ?? 0, 0);
  });

  test('the sides scroll together, the page of the story and a list in it', async () => {
    await storyIn('Astro').waitFor();
    await storyIn('Svelte').waitFor();
    await frameOf('svelte').evaluate(() => window.scrollTo(0, 700));
    await expect.poll(() => scrollsOf('')).toEqual([700, 700]);
    await frameOf('astro').evaluate(() => document.getElementById('box')?.scrollTo(0, 250));
    await expect.poll(() => scrollsOf('#box')).toEqual([250, 250]);
    await frameOf('astro').evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => scrollsOf('')).toEqual([0, 0]);
  });

  test('the keyboard finds and opens a story, and Tab passes the list in 1 step', async () => {
    const focused = () => page.evaluate(() => document.activeElement?.firstChild?.textContent);
    await page.getByLabel('Find a story').focus();
    await page.keyboard.press('Tab');
    expect(await focused()).toBe('Main');
    await page.keyboard.press('Tab');
    expect(await focused()).toBe('Back');
    await page.getByLabel('Find a story').focus();
    await page.keyboard.press('ArrowDown');
    expect(await focused()).toBe('Main');
    await page.keyboard.press('End');
    expect(await focused()).toBe('Error');
    await page.keyboard.press('Enter');
    await page.getByText('Field / Error (3 of 3)').waitFor();
    await page.getByLabel('Find a story').fill('quiet');
    expect(await page.locator('nav button:visible').allInnerTexts()).toEqual(['Quiet']);
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByText('Button / Quiet (2 of 3)').waitFor();
  });

  test('each story keeps its own focus, and the page keeps the focus of the user', async () => {
    const row = page.getByRole('button', { name: 'Error' });
    await row.click();
    const alone = 'focusin one, focusout one, focusin two, focusout two, focusin one,';
    for (const name of ['Astro', 'Svelte'])
      await expect
        .poll(() => side(name).frameLocator('iframe').locator('#log').textContent())
        .toBe(`${alone} `);
    await expect
      .poll(() => page.locator('iframe').evaluateAll((all) => all.map((one) => one.style.opacity)))
      .toEqual(['', '', '']);
    await page.waitForTimeout(200);
    expect(await row.evaluate((one) => one === document.activeElement)).toBe(true);
    await side('Svelte').frameLocator('iframe').locator('#two').click();
    await page.waitForTimeout(50);
    expect(await frameOf('svelte').evaluate(() => document.hasFocus())).toBe(true);
    expect(await frameOf('svelte').evaluate(() => document.activeElement?.id)).toBe('two');
  });

  test('a mark and its note stay after a reload', async () => {
    const good = page.getByRole('button', { name: 'Good', exact: true });
    const list = page.getByRole('navigation');
    await good.click();
    await list.getByText('Good').waitFor();
    await page.reload();
    await list.getByText('Good').waitFor();
    expect(await good.getAttribute('aria-pressed')).toBe('true');
    await page.getByLabel('What is wrong?').fill('Too big');
    await page.getByRole('button', { name: 'Wrong', exact: true }).click();
    await list.getByText('Wrong').waitFor();
    await page.reload();
    await list.getByText('Wrong').waitFor();
    expect(await page.getByLabel('What is wrong?').inputValue()).toBe('Too big');
  });

  test('the last mark wins when the note before it is saved late', async () => {
    const list = page.getByRole('navigation');
    await page.getByRole('button', { name: 'Good', exact: true }).click();
    await list.getByText('Good').waitFor();
    let isFirst = true;
    const marks: unknown[] = [];
    await page.route('**/marks', async (route) => {
      const isLate = isFirst;
      isFirst = false;
      if (isLate) await new Promise((done) => setTimeout(done, 500));
      marks.push((route.request().postDataJSON() as { mark?: string }).mark);
      await route.continue();
    });
    await page.getByLabel('What is wrong?').fill('Too small');
    await page.getByRole('button', { name: 'Wrong', exact: true }).click();
    await expect.poll(() => marks).toEqual(['good', 'fault']);
    await list.getByText('Wrong').waitFor();
    await page.reload();
    await list.getByText('Wrong').waitFor();
    expect(await page.getByLabel('What is wrong?').inputValue()).toBe('Too small');
  });

  test('a slow press on Wrong after a new note keeps the mark, and the next press removes it', async () => {
    const wrong = page.getByRole('button', { name: 'Wrong', exact: true });
    const note = page.getByLabel('What is wrong?');
    await page.getByRole('button', { name: 'Next' }).click();
    expect(await wrong.getAttribute('aria-pressed')).toBe('false');
    await note.fill('Too wide');
    await wrong.hover();
    const saved = page.waitForResponse('**/marks');
    await page.mouse.down();
    await saved;
    await expect.poll(() => wrong.getAttribute('aria-pressed')).toBe('true');
    const savedAgain = page.waitForResponse('**/marks');
    await page.mouse.up();
    await savedAgain;
    await page.reload();
    await side('Svelte').waitFor();
    expect(await wrong.getAttribute('aria-pressed')).toBe('true');
    expect(await note.inputValue()).toBe('Too wide');
    await wrong.press('Enter');
    await expect.poll(() => wrong.getAttribute('aria-pressed')).toBe('false');
  });
});
