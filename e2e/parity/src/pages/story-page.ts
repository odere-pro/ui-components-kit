import type { Page } from 'playwright';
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

const lookUpFonts = (): void => {
  const style = document.createElement('style');
  style.textContent = '@font-face { font-family: unused; src: local("unused"); }';
  document.head.append(style);
};

const pictures = async (): Promise<void> => {
  await document.fonts.ready;
  await Promise.allSettled([...document.images].map((image) => image.decode()));
};

export type Rename = { from: string; to: string };

const rename = ({ from, to }: Rename): void => {
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const { nodeValue } = texts.currentNode;
    if (nodeValue?.includes(from)) texts.currentNode.nodeValue = nodeValue.replaceAll(from, to);
  }
};

const rest = async (page: Page): Promise<void> => {
  await page.evaluate(pictures);
  await page.evaluate(frames);
  while (await page.evaluate(isMoving)) await page.evaluate(frames);
};

const showWholePage = async (page: Page, width: number): Promise<void> => {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  if (height <= HEIGHT) return;
  await page.setViewportSize({ width, height });
  await page.waitForFunction((whole) => window.innerHeight === whole, height);
  await rest(page);
};

export const showStory = async (
  page: Page,
  origin: string,
  story: string,
  look: Look,
  words?: Rename,
): Promise<Shown> => {
  await page.setViewportSize({ width: look.width, height: HEIGHT });
  await page.goto(addressOf(origin, story, look));
  const finished = await page.waitForFunction(finishedStatus, story, { timeout: WAIT });
  if (words !== undefined) await page.evaluate(rename, words);
  await page.evaluate(lookUpFonts);
  await rest(page);
  const tree = await page.locator('body').ariaSnapshot();
  await showWholePage(page, look.width);
  return {
    status: String(await finished.jsonValue()),
    tree,
    image: await page.screenshot({ animations: 'disabled', caret: 'hide' }),
  };
};
