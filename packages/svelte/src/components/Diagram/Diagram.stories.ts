import { diagram, diagramRoles } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Diagram from './Diagram.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = diagram.fixtures;
const svgIn = (canvas: HTMLElement) => firstOf<SVGSVGElement>(canvas, 'figure > svg');

const drawn = async ({ canvasElement }: Play) => {
  const svg = svgIn(canvasElement);
  await expect(svg).toBeInstanceOf(SVGSVGElement);
  for (const node of svg.querySelectorAll('*')) await expect(node).toBeInstanceOf(SVGElement);
  await expect(svg.viewBox.baseVal.width).toBeGreaterThan(0);
  const { width, height } = svg.getBoundingClientRect();
  await expect(width).toBe(
    firstOf<HTMLElement>(canvasElement, 'figure').getBoundingClientRect().width,
  );
  await expect(width / height).toBeCloseTo(
    svg.viewBox.baseVal.width / svg.viewBox.baseVal.height,
    1,
  );
  await expect(getComputedStyle(svg).fontFamily).toMatch(/^system-ui, /);
  for (const paint of ['fill', 'stroke'] as const)
    for (const node of canvasElement.querySelectorAll<SVGElement>(`[data-${paint}]`)) {
      const role = node.dataset[paint] ?? '';
      await expect(diagramRoles).toContain(role);
      await expect(getComputedStyle(node)[paint]).toBe(tokenRgb(`--ui-color-diagram-${role}`));
    }
};

const arrows = async ({ canvasElement }: Play) => {
  const marker = firstOf<SVGMarkerElement>(canvasElement, 'marker');
  await expect(marker.refX.baseVal.value).toBe(9);
  await expect(marker.viewBox.baseVal.width).toBe(10);
  const line = firstOf<SVGPathElement>(canvasElement, 'path[marker-end]');
  await expect(getComputedStyle(line).markerEnd).toContain(`#${marker.id}`);
};

export default {
  title: 'Compositions/Content/Diagram',
  id: 'components-diagram',
  component: Diagram,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await drawn(play);
    await arrows(play);
    await expect(svgIn(play.canvasElement)).toHaveAccessibleName(
      'An order goes from the cart to the store',
    );
    await expect(firstOf(play.canvasElement, 'figure')).toHaveAccessibleName(
      'Figure 1: the steps of one order.',
    );
  },
};

export const NoCaption = {
  args: fixtures.noCaption,
  play: async (play: Play) => {
    await drawn(play);
    await expect(play.canvasElement.querySelector('figcaption')).toBeNull();
  },
};

export const Roles = {
  args: fixtures.roles,
  play: async (play: Play) => {
    await drawn(play);
    await arrows(play);
  },
};

export const Narrow = {
  tags: ['visual-none'],
  args: fixtures.roles,
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 320);
    await drawn(play);
  },
};
