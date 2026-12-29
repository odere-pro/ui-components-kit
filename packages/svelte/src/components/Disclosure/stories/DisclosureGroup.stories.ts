import { expect, userEvent } from 'storybook/test';
import DisclosureGroup from './DisclosureGroup.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Actions/Disclosure/Group',
  id: 'components-disclosure-group',
  component: DisclosureGroup,
};

export const Group = {
  play: async ({ canvasElement }: Play) => {
    const all = [...canvasElement.querySelectorAll('details')];
    const open = () => all.map((each) => each.open);
    await expect(open()).toEqual([false, false, false]);
    for (const at of [0, 2]) {
      await userEvent.click(firstOf(all[at] as HTMLElement, 'summary'));
      await expect(open()).toEqual(all.map((_, i) => i === at));
    }
  },
};
