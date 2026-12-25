import { frame, pageTitle } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import AppScreen from '../../test/AppScreen.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, paragraphs, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const args = { frame: frame.fixtures.leftOnly, title: pageTitle.fixtures.default, paragraphs };

const boxesOf = (canvas: HTMLElement) => {
  const box = (selector: string) => firstOf<HTMLElement>(canvas, selector).getBoundingClientRect();
  const text = firstOf<HTMLElement>(canvas, 'main p:not(.ui-lead)');
  const above =
    text.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(text).marginTop);
  return {
    main: box('main'),
    title: box('.ui-page-title'),
    text: box('main p:not(.ui-lead)'),
    above,
  };
};

const reachesTheEdges = async (canvas: HTMLElement, side: number, above: number) => {
  const { main, title, text, above: top } = boxesOf(canvas);
  await expect(title.top).toBeCloseTo(main.top, 1);
  await expect(title.left).toBeCloseTo(main.left, 1);
  await expect(title.right).toBeCloseTo(main.right, 1);
  await expect(text.left - main.left).toBeCloseTo(side, 1);
  await expect(top - title.bottom).toBeCloseTo(above, 1);
};

export default {
  title: 'Compositions/Content/PageTitle/In a Frame',
  id: 'components-pagetitle-in-a-frame',
  component: AppScreen,
  parameters: { layout: 'fullscreen' },
};

export const Wide = {
  args,
  play: async ({ canvasElement }: Play) => {
    for (const width of [880, 1440]) {
      canvasElement.style.inlineSize = `${String(width)}px`;
      await reachesTheEdges(canvasElement, 55, 0);
      const title = firstOf<HTMLElement>(canvasElement, 'h1');
      await expect(getComputedStyle(title).fontSize).toBe('110px');
      const grain = firstOf<SVGElement>(canvasElement, "[data-part='mesh'] > svg");
      await expect(getComputedStyle(grain).display).not.toBe('none');
      await expect(getComputedStyle(grain).opacity).toBe('0.5');
      await expect(getComputedStyle(grain).mixBlendMode).toBe('overlay');
    }
  },
};

export const Mobile = {
  args,
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
    canvasElement.style.inlineSize = '390px';
    await reachesTheEdges(canvasElement, 21, 34);
    const [root, title, lead] = ['.ui-page-title', 'h1', '.ui-lead'].map((selector) =>
      firstOf<HTMLElement>(canvasElement, selector),
    );
    if (!root || !title || !lead) throw new Error('a part is missing');
    await expect(getComputedStyle(root).padding).toBe('34px 21px');
    await expect(getComputedStyle(title).fontSize).toBe('42px');
    await expect(getComputedStyle(title).lineHeight).toBe('42px');
    await expect(getComputedStyle(title).fontWeight).toBe('300');
    await expect(getComputedStyle(title).letterSpacing).toBe('-1.68px');
    await expect(gapBetween(title, lead)).toBe(8);
    await expect(getComputedStyle(lead).color).toBe(tokenRgb('--ui-color-text'));
    const grain = firstOf<SVGElement>(canvasElement, "[data-part='mesh'] > svg");
    await expect(getComputedStyle(grain).display).toBe('none');
  },
};

export const ClassicWide = {
  ...Wide,
  globals: { uiTheme: 'classic' },
};
