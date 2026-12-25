import { lead } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import FramedLeads from '../../test/FramedLeads.svelte';
import { tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const args = { leads: [lead.fixtures.default, lead.fixtures.onMesh] };

const looks = (canvas: HTMLElement, width: number) => {
  canvas.style.inlineSize = `${String(width)}px`;
  return [...canvas.querySelectorAll('.ui-lead')].map((element) => {
    const style = getComputedStyle(element);
    return [style.fontSize, style.lineHeight, style.fontWeight, style.color];
  });
};

export default {
  title: 'Components/Text/Lead/In a Frame',
  id: 'components-lead-in-a-frame',
  component: FramedLeads,
  parameters: { layout: 'fullscreen' },
};

export const Wide = {
  args,
  play: async ({ canvasElement }: Play) => {
    const role = ['26px', '42px', '300', tokenRgb('--ui-color-muted')];
    await expect(looks(canvasElement, 1440)).toEqual([role, role]);
    await expect(looks(canvasElement, 880)).toEqual([role, role]);
  },
};

export const Phone = {
  args,
  play: async ({ canvasElement }: Play) => {
    const role = ['16px', '26px', '400'];
    await expect(looks(canvasElement, 390)).toEqual([
      [...role, tokenRgb('--ui-color-muted')],
      [...role, tokenRgb('--ui-color-text')],
    ]);
  },
};
