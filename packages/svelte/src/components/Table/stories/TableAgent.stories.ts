import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import WorkingRow from './WorkingRow.svelte';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Data/Table/An agent in a row',
  id: 'components-table-an-agent-in-a-row',
  component: WorkingRow,
};

export const LightNotCut = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const page = firstOf<HTMLElement>(canvasElement, '[data-story-page]');
    const box = firstOf<HTMLElement>(page, '.ui-table');
    const cell = firstOf<HTMLElement>(box, 'thead th');
    const auras = [...box.querySelectorAll<HTMLElement>('[data-ui-aura][data-working]')];
    await expect(auras).toHaveLength(2);
    const after = firstOf<HTMLElement>(page, ':scope > p');
    const places = () => [cell, after].map((part) => part.getBoundingClientRect().toJSON());
    const working = places();
    const room = box.getBoundingClientRect();
    for (const aura of auras) {
      const edge = aura.getBoundingClientRect();
      const spaces = [
        edge.left - room.left,
        room.right - edge.right,
        edge.top - room.top,
        room.bottom - edge.bottom,
      ];
      for (const space of spaces) await expect(space).toBeGreaterThanOrEqual(21);
    }
    await expect(box.scrollHeight).toBe(box.clientHeight);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
    for (const aura of auras) aura.toggleAttribute('data-working', false);
    await expect(places()).toEqual(working);
    for (const aura of auras) aura.toggleAttribute('data-working', true);
  },
};
