import { expect, waitFor, within } from 'storybook/test';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import type { Bind, Stop } from './bind-example.ts';

export type Play = { canvasElement: HTMLElement };

const stops: Stop[] = [];

export const startExample = async (canvas: HTMLElement, ...binds: Bind[]): Promise<void> => {
  await document.fonts.ready;
  stopComponentScripts();
  stops.push(...binds.map((bind) => bind(canvas)));
};

export const isUnderBadge = async (text: HTMLElement): Promise<void> => {
  const place = text.parentElement as HTMLElement;
  await expect(gapBetween(firstOf(place, '.ui-provenance-badge'), text)).toBe(8);
  await expect(getComputedStyle(text).color).toBe(colourOf(place, '--ui-color-muted'));
};

export const toastSays = async (canvas: HTMLElement, message: string): Promise<void> => {
  const text = await waitFor(() => within(canvas).getByText(message));
  await settled(firstOf(canvas, '.ui-toast'));
  await expect(text).toBeVisible();
};

export const keepPage = (): Stop => () => stops.splice(0).forEach((stop) => stop());
