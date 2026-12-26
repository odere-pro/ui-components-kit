'use client';

import './inspect.css';
import type { ReactNode } from 'react';
import Checkbox from '../../components/Checkbox/Checkbox.tsx';
import Select from '../../components/Select/Select.tsx';
import { useKitTool } from './use-kit-tool.ts';

type Props = { label: string; children?: ReactNode };

export default function KitInspect({ label, children }: Props) {
  const ref = useKitTool();
  return (
    <div
      className="kit-inspect"
      role="group"
      aria-label={`Inspect: ${label}`}
      data-kit-inspect=""
      data-on="true"
      ref={ref}
    >
      <div className="kit-inspect-bar">
        <div data-kit-switch="">
          <Checkbox label="Inspect" name="inspect" defaultChecked />
        </div>
        <p>Point at a piece, press Tab to go to a control, or choose a piece in the list.</p>
      </div>
      <div className="kit-inspect-view">
        <div className="kit-inspect-stage">
          <div data-kit-part="">{children}</div>
          <div data-kit-layer="" aria-hidden="true" />
        </div>
        <div className="kit-inspect-panel">
          <div data-kit-choice="">
            <Select label="Piece" name="piece" options={[{ value: '0', label }]} />
          </div>
          <dl data-kit-facts="" />
        </div>
      </div>
    </div>
  );
}
