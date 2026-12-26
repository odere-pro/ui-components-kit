import { readFileSync } from 'node:fs';
import type { Page } from 'playwright';
import { modes } from '../.storybook/modes.ts';
import { CLASSIC_STYLE_ID, themes } from '../.storybook/themes.ts';

const classicCss = readFileSync(
  new URL(import.meta.resolve('@odere-pro/ui-components-kit-tokens/classic.css')),
  'utf8',
);

export const widths = [320, 390, 768, 1440] as const;

export const looks = themes.flatMap((theme) => modes.map((mode) => ({ theme, mode })));

export type Look = (typeof looks)[number];

export const setLook = (page: Page, { theme, mode }: Look) =>
  page.evaluate(
    ({ mode, css, id }) => {
      document.documentElement.dataset.mode = mode;
      document.getElementById(id)?.remove();
      if (css === '') return;
      const style = document.createElement('style');
      style.id = id;
      style.textContent = css;
      document.head.append(style);
    },
    { mode, css: theme === 'classic' ? classicCss : '', id: CLASSIC_STYLE_ID },
  );

export const stopMotion = (page: Page) =>
  page.addStyleTag({ content: '*, ::before, ::after { transition: none !important }' });

export const setWidth = async (page: Page, width: number) => {
  await page.setViewportSize({ width, height: 900 });
  await page.evaluate(async () => {
    document.querySelector<HTMLElement>('#storybook-root')?.style.removeProperty('inline-size');
    await window.measures.sizesFollow();
  });
};
