import { aura, compose } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor } from 'storybook/test';
import { channelsOf, contrastOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { stopComponentScripts } from './component-scripts.ts';

const FADE_LIMIT = 8000;

export const bindAuras = (canvas: HTMLElement): void => {
  stopComponentScripts();
  aura.bindAgentAuras(canvas);
  compose.bindComposers(canvas);
};

export const layerOf = (host: Element) => host.querySelector(':scope > [data-part="aura"]') ?? host;
export const edgeOf = (host: Element) => getComputedStyle(layerOf(host), '::before');
export const pulseOf = (host: Element) => getComputedStyle(layerOf(host), '::after');

const untilFaded = (check: () => void) => waitFor(check, { timeout: FADE_LIMIT });

export const auraShows = async (host: Element) => {
  await untilFaded(() => expect(edgeOf(host).opacity).toBe('1'));
  await expect(edgeOf(host).display).toBe('block');
  await expect(edgeOf(host).paddingTop).toBe('2px');
  await untilFaded(() => expect(Number(pulseOf(host).opacity)).toBeGreaterThanOrEqual(0.72));
};

export const auraIsGone = async (host: Element) => {
  await untilFaded(() => expect(edgeOf(host).opacity).toBe('0'));
  await untilFaded(() => expect(pulseOf(host).opacity).toBe('0'));
};

export const auraCorner = (host: Element) => edgeOf(host).borderTopLeftRadius;

export const auraEnds = (host: Element): number[] =>
  host
    .getAnimations({ subtree: true })
    .filter((one) => one instanceof CSSAnimation && one.animationName === 'ui-aura-pulse')
    .map((one) => Number(one.effect?.getComputedTiming().endTime));

export const auraGap = (host: HTMLElement, ring: Element): number =>
  Number.parseFloat(getComputedStyle(ring).outlineOffset) +
  Number.parseFloat(edgeOf(host).top) +
  Number.parseFloat(edgeOf(host).marginTop) +
  layerOf(host).clientTop +
  (layerOf(host).getBoundingClientRect().top - ring.getBoundingClientRect().top);

export const weakestEdge = (root: HTMLElement, ground: string): number => {
  const [seal, blue, under] = ['--ui-color-seal', '--ui-color-agent-working', ground].map((name) =>
    channelsOf(colourOf(root, name)),
  ) as [number[], number[], number[]];
  const steps = Array.from({ length: 101 }, (_, step) => step / 100);
  return Math.min(
    ...steps.map((share) =>
      contrastOf(
        seal.map((value, at) => value * share + (blue[at] ?? 0) * (1 - share)),
        under,
      ),
    ),
  );
};
