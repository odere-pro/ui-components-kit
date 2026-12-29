import { largeFigure } from '@odere-pro/ui-components-kit-core';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { expect, userEvent, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import DiagramWithAKey from './DiagramWithAKey.svelte';
import { boxes, caption } from './data.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas, largeFigure.bindLargeFigures);
  return within(canvas);
};

const drawings = (root: HTMLElement) => root.querySelectorAll('svg.diagram');

export default {
  title: 'Compositions/Content/Examples/Diagram with a key',
  id: 'components-diagram-with-a-key',
  component: DiagramWithAKey,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const key = within(canvas.getByRole('table', { name: 'Key of the drawing' }));
    const links = key.getAllByRole('link');
    await expect(links.map((link) => link.textContent?.trim())).toEqual(
      boxes.map(({ name }) => name),
    );
    for (const link of links)
      await expect(firstOf(canvasElement, link.getAttribute('href') ?? '')).toBeVisible();
    for (const { name } of boxes)
      await expect(
        within(firstOf<HTMLElement>(canvasElement, '.diagram')).getByText(name),
      ).toBeVisible();
  },
};

export const OpensLarge = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    const button = canvas.getByRole('button', { name: 'Open large' });
    await userEvent.click(button);
    const layer = canvas.getByRole('dialog', { name: caption });
    await settled(layer);
    await expect(within(layer).getByRole('img')).toBeVisible();
    await expect(drawings(canvasElement)).toHaveLength(1);
    await userEvent.click(within(layer).getByRole('button', { name: 'Close' }));
    await expect(layer).not.toBeVisible();
    await expect(button).toHaveFocus();
    await expect(drawings(canvasElement)).toHaveLength(1);
    await userEvent.click(button);
    await settled(layer);
  },
};

export const OnAPhone = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    canvasElement.style.inlineSize = '390px';
    const box = canvas.getByRole('group', { name: caption });
    await expect(box.scrollWidth).toBeGreaterThan(box.clientWidth);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
  },
};
