import { isHexColour } from './shared/colour-context.ts';
import { readFunction, readHex, type Colour } from './shared/colour-syntax.ts';

export type { Colour };

export type LinePart = { text: string; colour?: Colour };

const candidates =
  /(?<![\w-])(?:#([0-9a-f]{3,8})(?![\w-])|(rgba?|hsla?|oklch)\(([^()]{1,100})\))/gi;

export const splitColours = (line: string): LinePart[] => {
  const parts: LinePart[] = [];
  let end = 0;
  for (const match of line.matchAll(candidates)) {
    const [text, digits, name = '', inside = ''] = match;
    const colour =
      digits === undefined
        ? readFunction(name, inside)
        : isHexColour(line, match.index, digits)
          ? readHex(digits)
          : undefined;
    if (colour === undefined) continue;
    if (match.index > end) parts.push({ text: line.slice(end, match.index) });
    parts.push({ text, colour });
    end = match.index + text.length;
  }
  if (end < line.length) parts.push({ text: line.slice(end) });
  return parts;
};
