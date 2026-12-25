import { expect, userEvent } from 'storybook/test';
import { ruleOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import Button from './Button.astro';

export default { title: 'Controls/Button', component: Button };

export const Quiet = {
  args: { label: 'Copy' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await userEvent.hover(canvasElement.querySelector('button')!);
    await expect(ruleOf('.ui-button:hover:not(:disabled)').background).toBe(
      'var(--ui-color-fill-quiet-hover)',
    );
  },
};
