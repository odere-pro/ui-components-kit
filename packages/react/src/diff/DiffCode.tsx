import { Fragment } from 'react';
import { colourValues } from '@odere-pro/ui-components-kit-core';

export default function DiffCode({ text }: { text: string }) {
  const parts = colourValues.splitColours(text).map((part) => {
    const start = part.text.startsWith('#') ? part.text.length : part.text.indexOf('(') + 1;
    return { ...part, start: part.text.slice(0, start), rest: part.text.slice(start) };
  });
  return (
    <code>
      {parts.map(({ text: plain, colour, start, rest }, i) => (
        <Fragment key={i}>
          {colour === undefined ? (
            plain
          ) : (
            <>
              <span data-ui-colour="">
                <svg data-ui-swatch="" viewBox="0 0 2 2" aria-hidden="true" focusable="false">
                  {colour.transparent && <path d="M0 0h1v1h-1zM1 1h1v1h-1z" />}
                  <rect width="2" height="2" fill={colour.value} />
                </svg>
                {start}
              </span>
              {rest}
            </>
          )}
        </Fragment>
      ))}
    </code>
  );
}
