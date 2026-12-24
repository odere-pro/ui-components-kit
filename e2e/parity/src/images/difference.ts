import type { Picture } from './png.ts';

export type Difference = {
  sizes: [string, string];
  pixels: number;
  levels: number;
  box: { left: number; top: number; right: number; bottom: number } | undefined;
  picture: Picture;
};

const CHANGED = [255, 0, 80, 255];
const FADED = 0.2;

const sizeOf = ({ width, height }: Picture): string => `${width}x${height}`;

const levelsAt = (first: Picture, second: Picture, x: number, y: number): number => {
  const [one, two] = [(y * first.width + x) * 4, (y * second.width + x) * 4];
  let most = 0;
  for (let channel = 0; channel < 4; channel += 1) {
    const change = (first.rgba[one + channel] ?? 0) - (second.rgba[two + channel] ?? 0);
    most = Math.max(most, Math.abs(change));
  }
  return most;
};

const isIn = ({ width, height }: Picture, x: number, y: number): boolean => x < width && y < height;

const faded = ({ width, rgba }: Picture, x: number, y: number): number[] => {
  const at = (y * width + x) * 4;
  const light = [0, 1, 2].map((channel) => 255 - (255 - (rgba[at + channel] ?? 0)) * FADED);
  return [...light, 255];
};

export const differenceOf = (first: Picture, second: Picture): Difference | undefined => {
  const width = Math.max(first.width, second.width);
  const height = Math.max(first.height, second.height);
  const rgba = new Uint8Array(width * height * 4);
  const box = { left: width, top: height, right: 0, bottom: 0 };
  let [pixels, levels] = [0, 0];
  for (let y = 0; y < height; y += 1)
    for (let x = 0; x < width; x += 1) {
      const inBoth = isIn(first, x, y) && isIn(second, x, y);
      const change = inBoth ? levelsAt(first, second, x, y) : 255;
      if (change > 0) {
        pixels += 1;
        if (inBoth) levels = Math.max(levels, change);
        box.left = Math.min(box.left, x);
        box.top = Math.min(box.top, y);
        box.right = Math.max(box.right, x + 1);
        box.bottom = Math.max(box.bottom, y + 1);
      }
      rgba.set(change > 0 ? CHANGED : faded(first, x, y), (y * width + x) * 4);
    }
  if (pixels === 0) return undefined;
  return {
    sizes: [sizeOf(first), sizeOf(second)],
    pixels,
    levels,
    box,
    picture: { width, height, rgba },
  };
};
