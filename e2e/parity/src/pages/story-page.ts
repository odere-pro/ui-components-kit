import type { Browser, Page } from 'playwright';
import type { Look } from './looks.ts';
import { animationNames, holdMotion } from './still.ts';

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

export const openTab = async (browser: Browser): Promise<Page> => {
  const page = await browser.newPage();
  await page.addInitScript(holdMotion, animationNames());
  return page;
};

const frames = async (): Promise<void> => {
  for (let frame = 0; frame < 2; frame += 1) await new Promise(requestAnimationFrame);
};

const isMoving = (): boolean => {
  const moving = document
    .getAnimations()
    .filter(
      ({ effect, playState }) =>
        playState !== 'finished' && Number.isFinite(effect?.getComputedTiming().endTime),
    );
  for (const animation of moving) animation.finish();
  return moving.length > 0;
};

const pictures = async (): Promise<void> => {
  await document.fonts.ready;
  await Promise.allSettled([...document.images].map((image) => image.decode()));
};

const rest = async (page: Page): Promise<void> => {
  await page.evaluate(pictures);
  await page.evaluate(frames);
  while (await page.evaluate(isMoving)) await page.evaluate(frames);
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
  await rest(page);
  return {
    status: String(await finished.jsonValue()),
    tree: await page.locator('body').ariaSnapshot(),
    image: await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' }),
  };
};
