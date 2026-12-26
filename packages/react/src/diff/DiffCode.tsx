import { Fragment } from 'react';
import { colourValues } from '@odere-pro/ui-components-kit-core';

type Part = ReturnType<typeof colourValues.splitColours>[number];
type Piece = { colour?: Part['colour']; start: string; after: string };

const withPart = (pieces: Piece[], { text, colour }: Part): Piece[] => {
  if (colour !== undefined) {
    const end = text.startsWith('#') ? text.length : text.indexOf('(') + 1;
    return [...pieces, { colour, start: text.slice(0, end), after: text.slice(end) }];
  }
  const last = pieces.at(-1) ?? { start: '', after: '' };
  return [...pieces.slice(0, -1), { ...last, after: last.after + text }];
};

export default function DiffCode({ text }: { text: string }) {
  const pieces = colourValues.splitColours(text).reduce<Piece[]>(withPart, []);
  return (
    <code>
      {pieces.map(({ colour, start, after }, i) => (
        <Fragment key={i}>
          {colour && (
            <span data-ui-colour="">
              <svg data-ui-swatch="" viewBox="0 0 2 2" aria-hidden="true" focusable="false">
                {colour.transparent && <path d="M0 0h1v1h-1zM1 1h1v1h-1z" />}
                <rect width="2" height="2" fill={colour.value} />
              </svg>
              {start}
            </span>
          )}
          {after}
        </Fragment>
      ))}
    </code>
  );
}
