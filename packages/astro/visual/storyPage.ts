import { page } from 'vitest/browser';
import { fixHeights, MIN_HEIGHT } from './fixedHeight.ts';

const MAX_TURNS = 3;

const overflowsDown = (root: Element) => root.scrollHeight > root.clientHeight;

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

export const addStyle = (text: string) => {
  const style = document.createElement('style');
  style.textContent = text;
  document.head.append(style);
  return style;
};

export const loadFonts = async () => {
  await Promise.all([...document.fonts].map((font) => font.load()));
  await document.fonts.ready;
};

export const loadScripts = async () => {
  const scripts = document.querySelectorAll<HTMLScriptElement>('script[src*="type=script"]');
  await Promise.all([...scripts].map(({ src }) => import(/* @vite-ignore */ src)));
};

export const endMotion = async () => {
  for (const animation of document.getAnimations())
    if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
  const still = addStyle(
    '*, *::before, *::after { animation: none !important; transition: none !important; }',
  );
  await nextFrame();
  await nextFrame();
  return still;
};

const setViewport = async (width: number, height: number) => {
  await page.viewport(width, height);
  await nextFrame();
};

export const fitPage = async (width: number, fluid: boolean, padding: number) => {
  const root = document.documentElement;
  fixHeights(document);
  await setViewport(width, MIN_HEIGHT);
  const overflows = !fluid && root.scrollWidth > root.clientWidth;
  const fullWidth = overflows ? root.scrollWidth + padding + width - root.clientWidth : width;
  await setViewport(fullWidth, MIN_HEIGHT);
  for (let turn = 0; turn < MAX_TURNS && (turn === 0 || overflowsDown(root)); turn += 1) {
    await setViewport(fullWidth, Math.max(MIN_HEIGHT, root.scrollHeight));
    window.dispatchEvent(new Event('resize'));
    await nextFrame();
  }
};
