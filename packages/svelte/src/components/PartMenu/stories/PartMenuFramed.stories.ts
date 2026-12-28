import { frame, partMenu, toc } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import Frame from '../../Frame/Frame.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import StoryList from '../../../test/StoryList.svelte';
import Toc from '../../Toc/Toc.svelte';
import MenuPart from './MenuPart.svelte';

type Play = { canvasElement: HTMLElement };

const { items } = partMenu.fixtures.default;
const args = {
  ...frame.fixtures.rightWideOnly,
  slots: {
    left: { component: StoryList, props: { items: ['Start', 'Use'] } },
    default: { component: MenuPart, props: { menu: partMenu.fixtures.default } },
    right: { component: Toc, props: { ...toc.fixtures.default, items } },
  },
};
const menuOf = (canvas: HTMLElement) => firstOf<HTMLDetailsElement>(canvas, 'details');
const outlinesOf = (canvas: HTMLElement) => ({
  menu: menuOf(canvas).checkVisibility(),
  toc: firstOf<HTMLElement>(canvas, "[data-slot='right']").checkVisibility(),
});

export default {
  title: 'Compositions/Navigation/PartMenu/In a Frame',
  id: 'components-partmenu-in-a-frame',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const InFrame = {
  args,
  play: async ({ canvasElement }: Play) => {
    for (const [width, menu] of [
      [1266, false],
      [1265, true],
      [390, true],
    ] as const) {
      canvasElement.style.inlineSize = `${String(width)}px`;
      await expect(outlinesOf(canvasElement), `${String(width)} px`).toEqual({ menu, toc: !menu });
    }
  },
};

export const Keyboard = {
  tags: ['visual-none'],
  args,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const menu = menuOf(canvasElement);
    const trigger = firstOf<HTMLElement>(menu, 'summary');
    const [first, second] = menu.querySelectorAll('a');
    if (!first || !second) throw new Error('no links in the menu');
    while (document.activeElement !== trigger) await userEvent.tab();
    await focusRing(trigger);
    trigger.click();
    await expect(menu.open).toBe(true);
    await userEvent.tab();
    await focusRing(first);
    await userEvent.tab();
    await focusRing(second);
    const page = location.href;
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(firstOf(canvasElement, '#order')).toHaveFocus());
    await expect(menu.open).toBe(true);
    history.replaceState(history.state, '', page);
  },
};
