import { afterEach, beforeEach, vi } from 'vitest';
import { commands, page } from 'vitest/browser';
import classicCss from '@odere-pro/tokens/classic.css?inline';
import { isMode } from '../.storybook/modes.ts';
import { applyTheme, CLASSIC_STYLE_ID } from '../.storybook/themes.ts';
import { shotsOf, type Shot } from './shots.ts';
import { fixHeights, MIN_HEIGHT } from './fixedHeight.ts';

const NOW = new Date('2026-01-01T12:00:00Z');
const PADDING = 16;
const PAGE_STYLE = `body { min-block-size: 0 !important; padding: ${PADDING}px !important; }`;

const FLUID_STYLE = 'body > * { inline-size: auto !important; }';

const mode = import.meta.env.VITE_STORY_MODE;

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

const addStyle = (text: string) => {
  const style = document.createElement('style');
  style.textContent = text;
  document.head.append(style);
  return style;
};

const loadFonts = async () => {
  await Promise.all([...document.fonts].map((font) => font.load()));
  await document.fonts.ready;
};

const setViewport = async (width: number, height: number) => {
  await page.viewport(width, height);
  await nextFrame();
};

const fitPage = async (width: number, fluid: boolean) => {
  const root = document.documentElement;
  fixHeights(document);
  await setViewport(width, MIN_HEIGHT);
  const overflows = !fluid && root.scrollWidth > root.clientWidth;
  const fullWidth = overflows ? root.scrollWidth + PADDING + width - root.clientWidth : width;
  await setViewport(fullWidth, MIN_HEIGHT);
  await setViewport(fullWidth, Math.max(MIN_HEIGHT, root.scrollHeight));
};

const inState = async ({ theme, media, width, fluid = false }: Shot, take: () => Promise<void>) => {
  const addsTheme = theme === 'classic' && document.getElementById(CLASSIC_STYLE_ID) === null;
  const style = addStyle(fluid ? `${PAGE_STYLE}\n${FLUID_STYLE}` : PAGE_STYLE);
  try {
    if (addsTheme) applyTheme(document, 'classic', classicCss);
    if (media) await commands.emulateMedia(media);
    await loadFonts();
    await fitPage(width, fluid);
    await take();
  } finally {
    style.remove();
    if (media) await commands.emulateMedia(null);
    if (addsTheme) applyTheme(document, 'default', classicCss);
  }
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: NOW });
});

afterEach(async (context) => {
  vi.useRealTimers();
  const { task, expect } = context;
  const { story } = context as { story?: { tags: string[] } };
  const meta = task.meta as { storyId?: string; shots?: string[] };
  if (meta.storyId === undefined) return;
  if (!isMode(mode)) throw new Error('No story mode for the screenshots');
  const shots = shotsOf(meta.storyId, mode, story?.tags);
  meta.shots = shots.map(({ path }) => path);
  if (task.result?.state === 'fail') return;
  for (const shot of shots)
    await inState(shot, () =>
      expect.soft(page.elementLocator(document.body)).toMatchScreenshot(shot.path),
    );
});
