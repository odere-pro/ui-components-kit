import type { Page } from 'playwright';
import { waitForFrames } from './live-frames.ts';
import type { Look } from './looks.ts';
import type { Rename } from './words.ts';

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

const rename = (words: readonly Rename[]): void => {
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const { nodeValue } = texts.currentNode;
    const next = words.reduce((text, { from, to }) => text.replaceAll(from, to), nodeValue ?? '');
    if (next !== nodeValue) texts.currentNode.nodeValue = next;
  }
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
  words?: readonly Rename[],
): Promise<Shown> => {
  await page.setViewportSize({ width: look.width, height: HEIGHT });
  await page.goto(addressOf(origin, story, look));
  const finished = await page.waitForFunction(finishedStatus, story, { timeout: WAIT });
  if (words !== undefined) await page.evaluate(rename, words);
  await waitForFrames(page, WAIT);
  await rest(page);
  return {
    status: String(await finished.jsonValue()),
    tree: await page.locator('body').ariaSnapshot(),
    image: await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' }),
  };
};
