import { afterEach, beforeEach, vi } from 'vitest';
import { commands, page } from 'vitest/browser';
import classicCss from '@odere-pro/ui-components-kit-tokens/classic.css?inline';
import { isMode } from '../.storybook/modes.ts';
import { applyTheme, CLASSIC_STYLE_ID } from '../.storybook/themes.ts';
import { shotsOf, type Shot } from './shots.ts';
import { addStyle, endMotion, fitPage, loadFonts, loadScripts } from './storyPage.ts';

const NOW = new Date('2026-01-01T12:00:00Z');
const PADDING = 16;
const PAGE_STYLE = `body { min-block-size: 0 !important; padding: ${PADDING}px !important; }`;

const FLUID_STYLE = 'body > * { inline-size: auto !important; }';

const mode = import.meta.env.VITE_STORY_MODE;

const inState = async ({ theme, media, width, fluid = false }: Shot, take: () => Promise<void>) => {
  const addsTheme = theme === 'classic' && document.getElementById(CLASSIC_STYLE_ID) === null;
  const style = addStyle(fluid ? `${PAGE_STYLE}\n${FLUID_STYLE}` : PAGE_STYLE);
  try {
    if (addsTheme) applyTheme(document, 'classic', classicCss);
    if (media) await commands.emulateMedia(media);
    await loadFonts();
    await fitPage(width, fluid, PADDING);
    const still = await endMotion();
    try {
      await take();
    } finally {
      still.remove();
    }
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
  await loadScripts();
  for (const shot of shots)
    await inState(shot, () =>
      expect.soft(page.elementLocator(document.body)).toMatchScreenshot(shot.path),
    );
});
