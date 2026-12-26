import type { Browser, Page } from 'playwright';
import type { Look } from './looks.ts';

export type Shown = { tree: string; image: Buffer; status: string };

type Finished = { storyId: string; status: string };
type Preview = { channel?: { last: (event: string) => Finished[] | undefined } };

const HEIGHT = 900;
const WAIT = 30_000;

export const addressOf = (origin: string, story: string, { mode, theme }: Look): string => {
  const query = new URLSearchParams({
    viewMode: 'story',
    id: story,
    globals: `theme:${mode};uiTheme:${theme};a11y.manual:!true`,
  });
  return `${origin}/iframe.html?${query}`;
};

const finishedStatus = (id: string): string | false => {
  const preview = Reflect.get(window, '__STORYBOOK_PREVIEW__') as Preview | undefined;
  const last = preview?.channel?.last('storyFinished')?.[0];
  return last?.storyId === id && last.status;
};

const holdMotion = (): void => {
  const still = new CSSStyleSheet();
  still.replaceSync('*, *::before, *::after, *::backdrop { animation: none !important; }');
  document.adoptedStyleSheets.push(still);
};

export const openTab = async (browser: Browser): Promise<Page> => {
  const page = await browser.newPage();
  await page.addInitScript(holdMotion);
  return page;
};

const rest = async (): Promise<void> => {
  const frames = async () => {
    for (let frame = 0; frame < 2; frame += 1) await new Promise(requestAnimationFrame);
  };
  await document.fonts.ready;
  await Promise.allSettled([...document.images].map((image) => image.decode()));
  await frames();
  while (document.getAnimations().length > 0) {
    for (const transition of document.getAnimations()) transition.finish();
    await frames();
  }
};

export const showStory = async (
  page: Page,
  origin: string,
  story: string,
  look: Look,
): Promise<Shown> => {
  await page.setViewportSize({ width: look.width, height: HEIGHT });
  await page.goto(addressOf(origin, story, look));
  const finished = await page.waitForFunction(finishedStatus, story, { timeout: WAIT });
  await page.evaluate(rest);
  return {
    status: String(await finished.jsonValue()),
    tree: await page.locator('body').ariaSnapshot(),
    image: await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' }),
  };
};
