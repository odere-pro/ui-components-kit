import { menuList, menu } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import MenuPlaces from '../../test/MenuPlaces.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Compositions/Overlays/Menu (dropdown)/Places',
  id: 'components-menu-places',
  component: MenuPlaces,
};

export const AtTheEnd = {
  args: menu.fixtures.default,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    menuList.bindMenus(canvasElement);
    await document.fonts.load('16px Geist');
    const root = firstOf<HTMLElement>(canvasElement, '[data-place="end"]');
    const trigger = firstOf<HTMLButtonElement>(root, 'button');
    const list = firstOf<HTMLElement>(root, '[role="menu"]');
    await userEvent.click(trigger);
    await settled(list);
    const [box, button] = [list.getBoundingClientRect(), trigger.getBoundingClientRect()];
    await expect(list.dataset.side).toBe('above');
    await expect(button.top - box.bottom).toBe(8);
    await expect(box.right).toBeLessThan(document.documentElement.offsetWidth - 7);
  },
};
