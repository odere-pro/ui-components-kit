import { channelsOf, contrastOf } from './computed.ts';

export const colourOf = (root: HTMLElement, name: string): string => {
  const probe = document.createElement('i');
  probe.style.color = `var(${name})`;
  root.append(probe);
  const colour = getComputedStyle(probe).color;
  probe.remove();
  return colour;
};

const alphaOf = (colour: string): number =>
  colour.startsWith('rgba') ? Number(/,\s*([\d.]+)\)$/.exec(colour)?.[1] ?? 1) : 1;

export const solid = (colour: string, ground: string): number[] => {
  const alpha = alphaOf(colour);
  const top = channelsOf(colour);
  return channelsOf(ground).map((value, i) => (top[i] ?? 0) * alpha + value * (1 - alpha));
};

export const contrastOn = (colour: string, ground: string): number =>
  contrastOf(solid(colour, ground), channelsOf(ground));

export const printOn = (root: HTMLElement): void => {
  root.dataset.mode = 'print';
  root.style.background = 'var(--ui-color-page)';
};
