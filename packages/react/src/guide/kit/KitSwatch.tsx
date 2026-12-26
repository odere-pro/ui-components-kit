'use client';

import './swatch.css';
import type { CSSProperties } from 'react';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import KitCopy from './KitCopy.tsx';
import { cssVariable, pathOf } from './tokens.ts';
import { useKitTool } from './use-kit-tool.ts';

type Props = { colour: string; name?: string; note?: string; small?: boolean };

const nameOf = (colour: string): string => {
  const words = pathOf(colour)
    .replace(/^color\./, '')
    .replaceAll(/[.-]/g, ' ');
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}`;
};

export default function KitSwatch({ colour, name = nameOf(colour), note, small = false }: Props) {
  const ref = useKitTool<HTMLSpanElement>(colour);
  const variable = cssVariable(colour);
  const fill = { '--kit-fill': variable } as CSSProperties;
  return (
    <span
      className="kit-swatch"
      data-kit-swatch={colour}
      data-small={small ? '' : undefined}
      ref={ref}
    >
      <span className="kit-swatch-ground" style={fill} data-kit-code="">
        <button
          type="button"
          data-label=""
          data-done="Copied"
          data-error="Select the text"
          data-error-label="Error"
          hidden
        >
          {small ? <VisuallyHidden text={`${name} `} /> : <span>{name}</span>}
          <span data-ui-copy-label="" />
          <VisuallyHidden text=" Copy the code" />
        </button>
        <span data-ui-copy-live="" aria-live="polite">
          <VisuallyHidden text="" />
        </span>
      </span>
      {!small && <KitCopy value={variable} label="Copy the CSS variable" />}
      {note !== undefined && <span data-note="">{note}</span>}
    </span>
  );
}
