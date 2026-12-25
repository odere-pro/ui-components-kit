import { dialogOpening } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import DialogWithField from '../../test/DialogWithField.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Compositions/Overlays/Dialog (modal)/With a field',
  id: 'components-dialog-withfield',
  component: DialogWithField,
};

export const WithField = {
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    canvasElement.style.minBlockSize = '868px';
    const opener = firstOf<HTMLButtonElement>(canvasElement, '[data-ui-dialog-open]');
    const root = firstOf<HTMLDialogElement>(canvasElement, 'dialog');
    const name = firstOf<HTMLInputElement>(root, 'input');
    await expect(opener.hidden).toBe(true);
    dialogOpening.bindDialogs(canvasElement);
    await userEvent.click(opener);
    await expect(name).toHaveFocus();
    root.addEventListener(
      'confirm',
      (event) => {
        event.preventDefault();
        name.focus();
      },
      { once: true },
    );
    await userEvent.keyboard('{Enter}');
    await expect(root.open).toBe(true);
    await userEvent.type(name, 'report{Enter}');
    await expect(root.open).toBe(false);
    await expect(opener).toHaveFocus();
    await userEvent.click(opener);
    await settled(root);
    const fields = [...root.querySelectorAll('.ui-field')].map((field) =>
      field.getBoundingClientRect(),
    );
    await expect((fields[1]?.top ?? 0) - (fields[0]?.bottom ?? 0)).toBe(21);
  },
};
