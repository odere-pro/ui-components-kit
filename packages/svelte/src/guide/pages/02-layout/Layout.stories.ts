import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import { holdLiveScreens } from '../../../test/live-screens.ts';
import { bindKit } from '../../kit/bind.ts';
import { pixelsOf, tokensOf } from '../../kit/tokens.ts';
import { bindSwitches } from './agent-switch.ts';
import { bindGaps } from './gaps.ts';
import { bindLiveScreens } from './live-screen.ts';
import Layout from './Layout.svelte';

type Play = { canvasElement: HTMLElement };

const testOnly = ['!dev', 'visual-none'];

export default {
  title: 'Guide/02 Layout',
  component: Layout,
  parameters: { layout: 'fullscreen', a11y: { options: { iframes: false } } },
};

export const Page = {
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    holdLiveScreens(canvasElement);
    bindKit(canvasElement);
    bindGaps(canvasElement);
    await expect(
      gapBetween(
        firstOf(canvasElement, '.layout-steps'),
        firstOf(canvasElement, '.layout-steps ~ .kit-rule'),
      ),
    ).toBe(55);
    const steps = [...canvasElement.querySelectorAll<HTMLElement>('[data-gap]')];
    await expect(steps.map(({ dataset }) => dataset.gap)).toEqual(tokensOf('space'));
    for (const step of steps) {
      const { gap = '' } = step.dataset;
      const shown = () => step.querySelector('[data-gap-band], [data-gap-width]')?.textContent;
      await waitFor(() => expect(shown(), gap).toBe(`${String(pixelsOf(gap))} px`));
    }
  },
};

export const TheSwitchMarksThePressedButton = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    bindSwitches(canvasElement);
    const group = within(within(canvasElement).getByRole('group', { name: 'What the agent does' }));
    const works = group.getByRole('button', { name: 'Agent works' });
    const waits = group.getByRole('button', { name: 'Agent idle' });
    await userEvent.click(waits);
    await expect(waits).toHaveAttribute('aria-pressed', 'true');
    await expect(works).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(works);
    await expect(works).toHaveAttribute('aria-pressed', 'true');
    await expect(waits).toHaveAttribute('aria-pressed', 'false');
  },
};

export const OnlyAScreenInItsRealSizeTakesTheFocus = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    bindLiveScreens(canvasElement);
    const [frame] = within(canvasElement).getAllByTitle<HTMLIFrameElement>(/390 px wide/);
    const takesTheFocus = () => {
      frame?.blur();
      frame?.focus();
      return document.activeElement === frame;
    };
    canvasElement.style.inlineSize = '1440px';
    await waitFor(() => expect(takesTheFocus()).toBe(true));
    canvasElement.style.inlineSize = '320px';
    await waitFor(() => expect(takesTheFocus()).toBe(false));
  },
};
