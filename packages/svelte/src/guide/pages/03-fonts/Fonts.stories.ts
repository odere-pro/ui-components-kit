import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import { holdLiveScreens } from '../../../test/live-screens.ts';
import { bindKit } from '../../kit/bind.ts';
import { typeRoles } from '../../kit/tokens.ts';
import Fonts from './Fonts.svelte';
import { roles } from './roles.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Guide/03 Fonts',
  component: Fonts,
  parameters: { layout: 'fullscreen', a11y: { options: { iframes: false } } },
};

export const Page = {
  play: async ({ canvasElement }: Play) => {
    holdLiveScreens(canvasElement);
    bindKit(canvasElement);
    await expect(roles).toHaveLength(typeRoles.length);
    for (const { id, size, lineHeight, weight } of roles) {
      const example = getComputedStyle(firstOf(canvasElement, `.fonts-example[data-role="${id}"]`));
      await expect([example.fontSize, example.lineHeight, example.fontWeight], id).toEqual([
        `${String(size)}px`,
        `${String(lineHeight)}px`,
        String(weight),
      ]);
    }
  },
};

export const TheButtonCopiesThe4LinesOfARole = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    const copied: string[] = [];
    const writeText = (text: string): Promise<void> => {
      copied.push(text);
      return Promise.resolve();
    };
    bindKit(canvasElement, { writer: { writeText }, resetMs: 60_000 });
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Copy the 4 lines of Large number' }),
    );
    await waitFor(() =>
      expect(copied).toEqual([
        [
          'font-size: var(--ui-type-figure-size);',
          'line-height: var(--ui-type-figure-line-height);',
          'font-weight: var(--ui-type-figure-weight);',
          'letter-spacing: var(--ui-type-figure-letter-spacing);',
        ].join('\n'),
      ]),
    );
  },
};
