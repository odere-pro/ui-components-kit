import { contrastRatio, mix } from '../../../../tokens/src/contrast.ts';
import { colourOf, contrastOf, groundOf, type Ground, type Look } from './tokens.ts';

export const uses = {
  text: { need: 4.5 },
  'large-text': { need: 3 },
  mark: { need: 3 },
} as const;

export type Use = keyof typeof uses;

export type Verdict = { ratio: string; pass: boolean };

export const needOf = (use: Use): string => `Needs ${String(uses[use].need)}:1`;

export const ratioText = (ratio: number): string => `${ratio.toFixed(2)}:1`;

export const verdictOf = (text: string, ground: Ground, use: Use, look: Look): Verdict => {
  const ratio = contrastOf(text, ground, look);
  return { ratio: ratioText(ratio), pass: ratio >= uses[use].need };
};

const STEPS = 24;

export const inkWithRatio = (target: number, look: Look): string => {
  const page = groundOf('color.page', look);
  const ink = colourOf('color.text', look);
  let [low, high] = [0, 1];
  for (let step = 0; step < STEPS; step += 1) {
    const middle = (low + high) / 2;
    if (contrastRatio(mix(ink, middle, page), page) < target) low = middle;
    else high = middle;
  }
  return mix(ink, high, page);
};
