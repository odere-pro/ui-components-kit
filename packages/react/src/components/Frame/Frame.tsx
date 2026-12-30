import '@odere-pro/ui-components-kit-css/theme.css';
import '@odere-pro/ui-components-kit-css/components/frame.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  frame,
  frameProblems,
  givenProps,
  partId,
  rootAttributes,
  sideColumns,
  type FrameProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import type { EventProps } from '../../events.ts';
import { LeftToggle, RightToggle } from '../../frame/SideToggles.tsx';
import { hasContent } from '../../has-content.ts';
import { PageTexts } from '../../markdown/PageTexts.tsx';

type Own = ContractProps &
  EventProps<'Frame'> & {
    children?: ReactNode;
    top?: ReactNode;
    header?: ReactNode;
    left?: ReactNode;
    right?: ReactNode;
    bottom?: ReactNode;
    status?: ReactNode;
    phoneNav?: ReactNode;
  };
export type FrameProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

type HandleProps = { side: sideColumns.Side; label: string; column: string };

function Handle({ side, label, column }: HandleProps) {
  const { tabindex, ...attributes } = sideColumns.handleAttributes(side, label, column);
  return <div {...attributes} tabIndex={tabindex} />;
}

export default function Frame({
  children,
  top,
  header,
  left,
  right,
  bottom,
  status,
  phoneNav,
  onChangeSide,
  ...props
}: FrameProps) {
  const uid = useId();
  const twoSides = hasContent(right);
  const hasLeft = !hasContent(top) || hasContent(left);
  const hasBottom = hasContent(bottom);
  const {
    leftLabel,
    rightLabel,
    skipLabel,
    sideControls,
    rightWideOnly,
    leftRail,
    rightOverlay,
    bottomLabel,
    bottomClosed,
    ...attributes
  } = givenProps(
    frame.props,
    checked('Frame', props, (given) =>
      frameProblems(given, { right: twoSides, bottom: hasBottom }),
    ),
  );
  const bound = { onChangeSide, overlay: rightOverlay === true };
  const controls = sideControls === true;
  const leftId = partId('frame', 'left', uid);
  const rightId = partId('frame', 'right', uid);
  const own = {
    className: 'ui-frame',
    'data-ui-side-controls': controls ? '' : undefined,
    'data-ui-right-wide-only': rightWideOnly === true ? '' : undefined,
    'data-ui-left-rail': leftRail === true ? '' : undefined,
    'data-ui-right-overlay': rightOverlay === true ? '' : undefined,
  };
  return (
    <PageTexts>
      <div {...rootAttributes(own, attributes)}>
        {skipLabel !== undefined && <a href="#main">{skipLabel}</a>}
        {hasContent(top) && <header data-slot="top">{top}</header>}
        {controls && hasLeft && (
          <LeftToggle {...bound} label={leftLabel} column={leftId} twoSides={twoSides} />
        )}
        {hasLeft && (
          <aside
            id={controls ? leftId : undefined}
            aria-label={leftLabel}
            tabIndex={0}
            data-slot="left"
          >
            {left}
          </aside>
        )}
        {controls && hasLeft && <Handle side="left" label={leftLabel} column={leftId} />}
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
          <Handle side="right" label={rightLabel} column={rightId} />
        )}
        {hasBottom && (
          <section
            aria-label={bottomLabel}
            tabIndex={0}
            data-slot="bottom"
            hidden={bottomClosed === true}
          >
            {bottom}
          </section>
        )}
        {controls && twoSides && rightLabel !== undefined && (
          <RightToggle {...bound} label={rightLabel} column={rightId} binds={!hasLeft} />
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
        {hasContent(status) && <div data-slot="status">{status}</div>}
        {hasContent(phoneNav) && <div data-slot="phone-nav">{phoneNav}</div>}
      </div>
    </PageTexts>
  );
}
