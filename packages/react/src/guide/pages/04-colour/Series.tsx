'use client';

import './colour.css';
import KitSwatch from '../../kit/KitSwatch.tsx';
import BothModes from './BothModes.tsx';
import { series } from './colours.ts';
import { bindInkNames } from './ink-names.ts';
import { useRoot, useShown } from '../../../use-root.ts';

export default function Series() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindInkNames);
  return (
    <>
      <div className="kit-swatches" ref={ref}>
        {series.map(({ colour, name }) => (
          <div key={colour} className="colour-swatch">
            <KitSwatch colour={colour} name={name} />
            <BothModes colour={colour} />
            <p data-ink-name={colour} hidden />
          </div>
        ))}
      </div>
      <p>
        A series colour is for a bar, a line or a dot, not for text. Name each series in words next
        to the chart, so that nobody needs the colour to understand it.
      </p>
    </>
  );
}
