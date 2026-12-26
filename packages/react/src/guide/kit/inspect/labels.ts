import { rounded, type Band, type Box } from './boxes.ts';

type Point = { x: number; y: number };

export type Label = {
  text: string;
  left: number;
  top: number;
  width: number;
  line?: { from: Point; to: Point };
};

export const LABEL_HEIGHT = 21;
const DIGIT = 8;
const SPACE = 3;
const AWAY = 13;
const FREE = 2;

const widthOf = (text: string): number => text.length * DIGIT;
const middle = (first: number, second: number): number => (first + second) / 2;
const textOf = (band: Band): string => String(rounded(band.size));

const fits = (band: Band): boolean =>
  band.box.right - band.box.left >= widthOf(textOf(band)) + FREE &&
  band.box.bottom - band.box.top >= LABEL_HEIGHT - 1;

const spread = (places: readonly number[], length: number): number[] => {
  const out: number[] = [];
  for (const place of places) {
    const last = out.at(-1);
    out.push(last === undefined ? place : Math.max(place, last + length + SPACE));
  }
  return out;
};

const centreOf = ({ box }: Band): Point => ({
  x: middle(box.left, box.right),
  y: middle(box.top, box.bottom),
});

const besideLines = (at: number, lines: readonly number[], length: number): number => {
  const steps = [0, 1, -1, 2, -2].map((step) => at + (step * (length + LABEL_HEIGHT)) / 2);
  return steps.find((place) => lines.every((line) => Math.abs(line - place) > length / 2)) ?? at;
};

const inside = (band: Band, outer: readonly Label[]): Label => {
  const text = textOf(band);
  const width = widthOf(text);
  const { x, y } = centreOf(band);
  const crossing = outer.flatMap(({ line }) => {
    if (line === undefined) return [];
    const isLevel = Math.abs(line.from.y - line.to.y) < Math.abs(line.from.x - line.to.x);
    return isLevel === (band.across === 'x') ? [isLevel ? line.from.y : line.from.x] : [];
  });
  const left = band.across === 'y' ? besideLines(x, crossing, width) : x;
  const top = band.across === 'x' ? besideLines(y, crossing, LABEL_HEIGHT) : y;
  return { text, width, left: left - width / 2, top: top - LABEL_HEIGHT / 2 };
};

const below = (bands: readonly Band[], part: Box): Label[] => {
  const sorted = [...bands].sort((a, b) => centreOf(a).x - centreOf(b).x);
  const width = Math.max(0, ...sorted.map((band) => widthOf(textOf(band)))) + SPACE * 2;
  const top = part.bottom + AWAY;
  const places = spread(
    sorted.map((band) => centreOf(band).x - width / 2),
    width,
  );
  return sorted.map((band, index) => {
    const from = centreOf(band);
    const left = places[index] ?? from.x;
    return {
      text: textOf(band),
      left,
      top,
      width,
      line: { from, to: { x: left + width / 2, y: top } },
    };
  });
};

const beside = (bands: readonly Band[], part: Box): Label[] => {
  const sorted = [...bands].sort((a, b) => centreOf(a).y - centreOf(b).y);
  const width = Math.max(0, ...sorted.map((band) => widthOf(textOf(band)))) + SPACE * 2;
  const left = part.right + AWAY;
  const places = spread(
    sorted.map((band) => centreOf(band).y - LABEL_HEIGHT / 2),
    LABEL_HEIGHT,
  );
  return sorted.map((band, index) => {
    const from = centreOf(band);
    const top = places[index] ?? from.y;
    return {
      text: textOf(band),
      left,
      top,
      width,
      line: { from, to: { x: left, y: top + LABEL_HEIGHT / 2 } },
    };
  });
};

export const labelsOf = (bands: readonly Band[], part: Box): Label[] => {
  const small = bands.filter((band) => !fits(band));
  const outer = [
    ...below(
      small.filter(({ across }) => across === 'x'),
      part,
    ),
    ...beside(
      small.filter(({ across }) => across === 'y'),
      part,
    ),
  ];
  return [...bands.filter(fits).map((band) => inside(band, outer)), ...outer];
};
