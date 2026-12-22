import { page } from 'vitest/browser';
import { fixHeights, MIN_HEIGHT } from './fixedHeight.ts';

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
  await setViewport(fullWidth, Math.max(MIN_HEIGHT, root.scrollHeight));
  window.dispatchEvent(new Event('resize'));
  await nextFrame();
};
