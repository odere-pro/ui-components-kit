import { aura, compose, menuList } from '@odere-pro/ui-components-kit-core';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect, userEvent } from 'storybook/test';
import { auraIsGone, auraShows } from '../../../test/aura.ts';
import ComposerButtons from './ComposerButtons.svelte';

type Play = { canvasElement: HTMLElement };

const bind = (canvas: HTMLElement): HTMLElement => {
  compose.bindComposers(canvas);
  menuList.bindMenus(canvas);
  aura.bindAgentAuras(canvas);
  return firstOf<HTMLElement>(canvas, '.ui-composer');
};

const cuts = (style: CSSStyleDeclaration): boolean =>
  [style.overflowX, style.overflowY].some((value) => value !== 'visible') ||
  style.clipPath !== 'none' ||
  style.contain.includes('paint');

export default {
  title: 'Compositions/Agent/Composer/More buttons',
  id: 'components-composer-more-buttons',
  component: ComposerButtons,
};

export const ButtonsContent = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    const heard: string[] = [];
    for (const type of ['send', 'stop', 'attach', 'choose'])
      root.addEventListener(type, () => heard.push(type), { once: true });
    const box = firstOf<HTMLElement>(root, '[data-part="box"]').getBoundingClientRect();
    await expect(box.height).toBe(55);
    const light = firstOf<HTMLElement>(root, '.ui-agent-aura');
    await auraShows(light);
    await auraIsGone(firstOf(root, ':scope > [data-part="box"]'));
    for (let part = light.parentElement; part && part !== canvasElement; part = part.parentElement)
      await expect(cuts(getComputedStyle(part))).toBe(false);
    const field = firstOf<HTMLElement>(root, 'textarea');
    await expect(getComputedStyle(field).zIndex).toBe('1');
    const speak = firstOf<HTMLElement>(light, 'button');
    await expect(speak).toHaveAccessibleName('Speak');
    await userEvent.click(speak);
    await expect(heard).toEqual([]);
    const more = firstOf<HTMLElement>(root, '.ui-menu > button');
    await userEvent.click(more);
    await userEvent.click(firstOf(root, '[role="menuitem"]'));
    await expect(heard).toEqual(['choose']);
    await expect(more).toHaveFocus();
    field.focus();
    for (const next of [more, speak, firstOf(root, '[data-value="send"]')]) {
      await userEvent.tab();
      await expect(next).toHaveFocus();
    }
    (document.activeElement as HTMLElement).blur();
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
  },
};
