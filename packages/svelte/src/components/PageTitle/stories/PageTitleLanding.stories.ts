import { frame, pageTitle } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import LandingScreen from './LandingScreen.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { paragraphs, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const args = { frame: frame.fixtures.leftOnly, title: pageTitle.fixtures.tallMesh, paragraphs };

const goesOnBehindTheCards = async (canvas: HTMLElement) => {
  const root = firstOf<HTMLElement>(canvas, '.ui-page-title');
  const mesh = firstOf<HTMLElement>(canvas, "[data-part='mesh']").getBoundingClientRect();
  const { top, left, right, height } = root.getBoundingClientRect();
  await expect([mesh.top, mesh.left, mesh.right]).toEqual([top, left, right]);
  await expect(mesh.height).toBeCloseTo(Math.max(height, window.innerHeight), 0);
  const content = firstOf<HTMLElement>(canvas, "main > [data-slot='content']");
  await expect(getComputedStyle(content).zIndex).toBe('0');
};

const takesNoSpace = async (canvas: HTMLElement) => {
  const root = firstOf<HTMLElement>(canvas, '.ui-page-title');
  const heights = () => [root.offsetHeight, document.documentElement.scrollHeight];
  const tall = heights();
  root.removeAttribute('data-tall-mesh');
  const plain = heights();
  root.setAttribute('data-tall-mesh', '');
  await expect(tall).toEqual(plain);
};

const takesThePress = async (canvas: HTMLElement) => {
  for (const link of canvas.querySelectorAll<HTMLElement>('main .ui-card a')) {
    link.scrollIntoView({ block: 'center', behavior: 'instant' });
    const { left, top, width, height } = link.getBoundingClientRect();
    await expect(document.elementFromPoint(left + width / 2, top + height / 2)).toBe(link);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
};

export default {
  title: 'Compositions/Content/PageTitle/Landing area',
  id: 'components-pagetitle-landing-area',
  component: LandingScreen,
  parameters: { layout: 'fullscreen' },
};

export const Landing = {
  args,
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    for (const width of [390, 880, 1440]) {
      canvasElement.style.inlineSize = `${String(width)}px`;
      await goesOnBehindTheCards(canvasElement);
      await takesNoSpace(canvasElement);
      await takesThePress(canvasElement);
    }
  },
};

export const ClassicLanding = {
  ...Landing,
  globals: { uiTheme: 'classic' },
};
