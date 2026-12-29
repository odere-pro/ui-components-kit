import { ancestorsOf, nameOf, type Finding, type Text } from './dom.ts';

type Rgba = [number, number, number, number];

const context = document
  .createElement('canvas')
  .getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;

const rgbaOf = (colour: string): Rgba => {
  const [r = 0, g = 0, b = 0, alpha = 1] = (/^rgba?\((.+)\)$/.exec(colour)?.[1] ?? '')
    .split(/[\s,/]+/)
    .map(Number);
  if (colour.startsWith('rgb')) return [r, g, b, alpha];
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = colour;
  context.fillRect(0, 0, 1, 1);
  const [x = 0, y = 0, z = 0, a = 0] = context.getImageData(0, 0, 1, 1).data;
  return [x, y, z, a / 255];
};

const over = ([r, g, b, alpha]: Rgba, ground: Rgba): Rgba => {
  const mix = (top: number, under: number) => top * alpha + under * (1 - alpha);
  return [mix(r, ground[0]), mix(g, ground[1]), mix(b, ground[2]), 1];
};

const luminance = (colour: Rgba): number => {
  const [r = 0, g = 0, b = 0] = colour.slice(0, 3).map((value) => {
    const unit = value / 255;
    return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (first: Rgba, second: Rgba): number => {
  const [low = 0, high = 0] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};

const CANVAS: Rgba = [255, 255, 255, 1];

const groundOf = (element: Element): Rgba | undefined => {
  const layers: Rgba[] = [];
  for (let e: Element | null = element; e; e = e.parentElement) {
    const { backgroundColor, backgroundImage } = getComputedStyle(e);
    if (backgroundImage !== 'none') return undefined;
    const layer = rgbaOf(backgroundColor);
    layers.unshift(layer);
    if (layer[3] === 1) break;
  }
  return layers.reduce((ground, layer) => over(layer, ground), CANVAS);
};

const systemColour = (name: string): Rgba => {
  const probe = document.createElement('i');
  probe.style.cssText = `forced-color-adjust: none; color: ${name}`;
  document.body.append(probe);
  const colour = rgbaOf(getComputedStyle(probe).color);
  probe.remove();
  return colour;
};

const neededFor = (style: CSSStyleDeclaration): number => {
  const size = Number.parseFloat(style.fontSize);
  return size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
};

const isDisabled = (element: Element): boolean =>
  element.closest(':disabled, [aria-disabled="true"]') !== null ||
  element.closest('label')?.control?.matches(':disabled, [aria-disabled="true"]') === true;

export const contrastFindings = (texts: Text[]): Finding[] =>
  texts.flatMap(({ parent, label, svg }) => {
    const style = getComputedStyle(parent);
    const ground = groundOf(parent);
    if (ground === undefined || isDisabled(parent)) return [];
    const [r, g, b, alpha] = rgbaOf(svg ? style.fill : style.color);
    const opacity = ancestorsOf(parent).reduce(
      (all, e) => all * Number(getComputedStyle(e).opacity),
      alpha,
    );
    const ratio = contrast(over([r, g, b, opacity], ground), ground);
    if (ratio >= neededFor(style)) return [];
    const detail = `${label} ${ratio.toFixed(2)}:1`;
    return [{ fault: 'the contrast is too low', element: nameOf(parent), detail }];
  });

export const forcedColourFindings = (texts: Text[]): Finding[] => {
  const canvas = systemColour('Canvas');
  return texts.flatMap(({ parent, label, svg }) => {
    const style = getComputedStyle(parent);
    const ground = groundOf(parent);
    if (svg || ground === undefined || isDisabled(parent)) return [];
    const behind = style.forcedColorAdjust === 'none' ? ground : canvas;
    const ratio = contrast(rgbaOf(style.color), behind);
    if (ratio >= 4.5) return [];
    const detail = `${label} ${ratio.toFixed(2)}:1`;
    return [{ fault: 'the forced colours hide the text', element: nameOf(parent), detail }];
  });
};
