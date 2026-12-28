'use client';

import { useCallback, useLayoutEffect, useRef } from 'react';
import { sideColumns } from '@odere-pro/ui-components-kit-core';
import { panelLeft16, panelRight16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../Icon.tsx';
import { useShown } from '../use-root.ts';
import Button from '../components/Button/Button.tsx';

type ToggleProps = { label: string; column: string };

const bindControls = (frame: HTMLElement) =>
  sideColumns.bindFrame(frame, sideColumns.browserEnv(window));

const toggle = (icon: string, { label, column }: ToggleProps) => (
  <Button label={label} iconAlone aria-expanded="true" aria-controls={column}>
    <Icon svg={icon} />
  </Button>
);

type BoundProps = ToggleProps & { side: sideColumns.Side; again: string };

function BoundToggle({ side, again, ...props }: BoundProps) {
  const frame = useRef<HTMLElement>(null);
  const ref = useCallback((node: HTMLElement | null) => {
    frame.current = node?.closest<HTMLElement>('.ui-frame') ?? null;
  }, []);
  useLayoutEffect(() => sideColumns.restoreSides(sideColumns.browserEnv(window)), []);
  useShown(frame, bindControls, again);
  return (
    <div ref={ref} data-part={`${side}-toggle`} hidden>
      {toggle(side === 'left' ? panelLeft16 : panelRight16, props)}
    </div>
  );
}

export function LeftToggle({ twoSides, ...props }: ToggleProps & { twoSides: boolean }) {
  return <BoundToggle {...props} side="left" again={String(twoSides)} />;
}

export function RightToggle({ binds, ...props }: ToggleProps & { binds: boolean }) {
  return binds ? (
    <BoundToggle {...props} side="right" again="" />
  ) : (
    <div data-part="right-toggle" hidden>
      {toggle(panelRight16, props)}
    </div>
  );
}
