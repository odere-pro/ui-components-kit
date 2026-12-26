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

export function LeftToggle({ twoSides, ...props }: ToggleProps & { twoSides: boolean }) {
  const frame = useRef<HTMLElement>(null);
  const ref = useCallback((node: HTMLElement | null) => {
    frame.current = node?.closest<HTMLElement>('.ui-frame') ?? null;
  }, []);
  useLayoutEffect(() => sideColumns.restoreSides(sideColumns.browserEnv(window)), []);
  useShown(frame, bindControls, String(twoSides));
  return (
    <div ref={ref} data-part="left-toggle" hidden>
      {toggle(panelLeft16, props)}
    </div>
  );
}

export function RightToggle(props: ToggleProps) {
  return (
    <div data-part="right-toggle" hidden>
      {toggle(panelRight16, props)}
    </div>
  );
}
