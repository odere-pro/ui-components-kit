import { frame, partNav } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor } from 'storybook/test';
import Frame from '../../Frame/Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { cutOnOneLine, ringInView } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import StoryText from '../../../test/StoryText.svelte';
import PartNav from '../PartNav.svelte';

type Play = { canvasElement: HTMLElement };

const slots = {
  left: { component: PartNav, props: partNav.fixtures.long },
  default: { component: StoryText, props: { paragraphs: ['The first paragraph of the page.'] } },
};
const withTimes = {
  label: 'All the parts',
  parts: (partNav.fixtures.long?.parts ?? []).map((part, i) => ({
    ...part,
    time: `${String(i + 3)} min`,
  })),
};
const rows = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav li')];
const links = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav a')];

export default {
  title: 'Compositions/Navigation/PartNav/In a Frame',
  id: 'components-partnav-in-a-frame',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const Cut = {
  args: { ...frame.fixtures.leftOnly, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '879px';
    for (const link of links(canvasElement))
      await expect(getComputedStyle(link).whiteSpace).toBe('normal');
    canvasElement.style.inlineSize = '1440px';
    await expect(links(canvasElement)).toHaveLength(12);
    const tops = rows(canvasElement).map((row) => row.getBoundingClientRect().top);
    for (const [i, top] of tops.entries())
      await expect(top).toBeCloseTo((tops[0] ?? 0) + 34 * i, 1);
    for (const link of links(canvasElement)) {
      await cutOnOneLine(link);
      await ringInView(link);
      const counter = firstOf<HTMLElement>(link.closest('li') as HTMLElement, '[aria-hidden]');
      await expect(link.getBoundingClientRect().left - counter.getBoundingClientRect().right).toBe(
        0,
      );
      await expect(getComputedStyle(counter, '::after').content).toBe('" "');
    }
  },
};

export const Times = {
  args: {
    ...frame.fixtures.leftOnly,
    slots: { ...slots, left: { component: PartNav, props: withTimes } },
  },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const nav = firstOf<HTMLElement>(canvasElement, 'nav');
    const end = nav.getBoundingClientRect().right;
    const times = [...canvasElement.querySelectorAll<HTMLElement>('[data-part="time"]')];
    await expect(times).toHaveLength(12);
    for (const [i, time] of times.entries()) {
      await expect(time.getBoundingClientRect().right).toBeCloseTo(end, 0);
      await cutOnOneLine(links(canvasElement)[i] as HTMLElement);
    }
    canvasElement.style.inlineSize = '390px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
    for (const part of [...links(canvasElement), ...times])
      await waitFor(() => expect(getComputedStyle(part).color).toBe(tokenRgb('--ui-color-text')));
    canvasElement.style.inlineSize = '1440px';
  },
};
