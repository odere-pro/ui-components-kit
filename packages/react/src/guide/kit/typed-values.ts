import { pixelsOf, tokensOf } from './tokens.ts';

export type TypedValue = { line: number; typed: string; fix: string };

const HEX = /(?<![&\w])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])/gi;
const COLOUR = /\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(\s*[\d.]/gi;
const RATIO = /\b\d+(?:\.\d+)?\s?:\s?1\b(?![:\d])/g;
const SIZE = /\b(\d+(?:\.\d+)?)(?:\s|&nbsp;|\{' '\})?px\b/g;
const LINK = /\bhref=(["'])#[\w-]+\1/g;

const sizes = new Map(
  tokensOf('type', 'width', 'focus', 'border', 'height', 'radius', 'space')
    .filter((path) => !/weight|letter-spacing|width\.text/.test(path))
    .map((path) => [pixelsOf(path), path]),
);

const all = (text: string, pattern: RegExp): string[] =>
  [...text.matchAll(pattern)].map(([typed]) => typed);

export const typedValues = (source: string): TypedValue[] =>
  source.split('\n').flatMap((content, index) => {
    const text = content.replaceAll(LINK, '');
    const line = index + 1;
    const colours = [...all(text, HEX), ...all(text, COLOUR)].map((typed) => ({
      line,
      typed,
      fix: 'show the colour with KitSwatch',
    }));
    const ratios = all(text, RATIO).map((typed) => ({
      line,
      typed,
      fix: 'show the pair with KitContrast',
    }));
    const lengths = [...text.matchAll(SIZE)].flatMap(([typed, number]) => {
      const token = sizes.get(Number(number));
      return token === undefined
        ? []
        : [{ line, typed, fix: `write <KitValue size="${token}" />` }];
    });
    return [...colours, ...ratios, ...lengths];
  });
