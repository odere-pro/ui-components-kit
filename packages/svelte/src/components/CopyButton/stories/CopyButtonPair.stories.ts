import { copy, copyButton } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import CopyButtonPair from './CopyButtonPair.svelte';
import { accepting } from './copy-checks.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Actions/CopyButton/Pair',
  id: 'components-copybutton-pair',
  component: CopyButtonPair,
};

export const TwoButtons = {
  tags: ['visual-none'],
  args: {
    texts: copyButton.fixtures.default,
    descriptions: ['the check command', 'the build command'],
  },
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    copy.bindCopyButtons(canvasElement, accepting);
    const [first, second] = canvasElement.querySelectorAll('.ui-copy-button > button');
    await expect(first).toHaveAccessibleName('Copy the check command');
    await expect(second).toHaveAccessibleName('Copy the build command');
  },
};
