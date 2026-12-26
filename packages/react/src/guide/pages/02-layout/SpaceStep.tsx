import type { ReactNode } from 'react';
import KitCopy from '../../kit/KitCopy.tsx';
import KitValue from '../../kit/KitValue.tsx';
import { cssVariable } from '../../kit/tokens.ts';

type Props = {
  size: string;
  when: string;
  from?: string;
  to?: string;
  sideways?: boolean;
  children: ReactNode;
};

export default function SpaceStep({ size, when, from, to, sideways = false, children }: Props) {
  return (
    <div className="layout-step">
      <div>
        <p>
          <KitValue size={size} named />
        </p>
        <p>{when}</p>
        <KitCopy value={cssVariable(size)} label="Copy the CSS variable" />
      </div>
      <div
        className="gap-specimen"
        data-gap={size}
        data-from={from}
        data-to={to}
        data-sideways={sideways ? '' : undefined}
      >
        <div data-gap-part="">{children}</div>
        {from !== undefined && (
          <div data-gap-band="" aria-hidden="true">
            <span />
          </div>
        )}
      </div>
    </div>
  );
}
