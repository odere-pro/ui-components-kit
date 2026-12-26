'use client';

import '@odere-pro/ui-components-kit-css/theme.css';
import '@odere-pro/ui-components-kit-css/components/frame.css';
import { useId, useLayoutEffect, type ComponentProps, type ReactNode } from 'react';
import {
  frame,
  frameProblems,
  givenProps,
  partId,
  rootAttributes,
  sideColumns,
  type FrameProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { panelLeft16, panelRight16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { PageTexts } from '../../markdown/PageTexts.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & {
  children?: ReactNode;
  header?: ReactNode;
  left?: ReactNode;
  right?: ReactNode;
};
export type FrameProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

type ControlProps = { side: sideColumns.Side; label: string; column: string };

function Toggle({ side, label, column }: ControlProps) {
  return (
    <div data-part={`${side}-toggle`} hidden>
      <Button label={label} iconAlone aria-expanded="true" aria-controls={column}>
        <Icon svg={side === 'left' ? panelLeft16 : panelRight16} />
      </Button>
    </div>
  );
}

function Handle({ side, label, column }: ControlProps) {
  const { tabindex, ...attributes } = sideColumns.handleAttributes(side, label, column);
  return <div {...attributes} tabIndex={tabindex} />;
}

const bindControls = (element: HTMLElement) =>
  sideColumns.bindFrame(element, sideColumns.browserEnv(window));

export default function Frame({ ref: page, children, header, left, right, ...props }: FrameProps) {
  const { root, ref } = useRoot(page);
  const uid = useId();
  const twoSides = hasContent(right);
  const { leftLabel, rightLabel, skipLabel, sideControls, ...attributes } = givenProps(
    frame.props,
    checked('Frame', props, (given) => frameProblems(given, twoSides)),
  );
  const controls = sideControls === true;
  const leftId = partId('frame', 'left', uid);
  const rightId = partId('frame', 'right', uid);
  useLayoutEffect(() => {
    if (controls) sideColumns.restoreSides(sideColumns.browserEnv(window));
  }, [controls]);
  useShown(root, bindControls, JSON.stringify([controls, twoSides]));
  const own = { className: 'ui-frame', 'data-ui-side-controls': controls ? '' : undefined };
  return (
    <PageTexts>
      <div {...rootAttributes(own, attributes)} ref={ref}>
        {skipLabel !== undefined && <a href="#main">{skipLabel}</a>}
        {controls && <Toggle side="left" label={leftLabel} column={leftId} />}
        <aside
          id={controls ? leftId : undefined}
          aria-label={leftLabel}
          tabIndex={0}
          data-slot="left"
        >
          {left}
        </aside>
        {controls && <Handle side="left" label={leftLabel} column={leftId} />}
        <main id="main" tabIndex={-1}>
          {hasContent(header) ? (
            <>
              {header}
              <div data-slot="content">{children}</div>
            </>
          ) : (
            children
          )}
        </main>
        {controls && twoSides && rightLabel !== undefined && (
          <>
            <Handle side="right" label={rightLabel} column={rightId} />
            <Toggle side="right" label={rightLabel} column={rightId} />
          </>
        )}
        {twoSides && (
          <aside
            id={controls ? rightId : undefined}
            aria-label={rightLabel}
            tabIndex={0}
            data-slot="right"
          >
            {right}
          </aside>
        )}
      </div>
    </PageTexts>
  );
}
