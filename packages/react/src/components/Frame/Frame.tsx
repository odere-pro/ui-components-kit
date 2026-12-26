import '@odere-pro/ui-components-kit-css/theme.css';
import '@odere-pro/ui-components-kit-css/components/frame.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  frame,
  frameProblems,
  givenProps,
  rootAttributes,
  type FrameProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import { PageTexts } from '../../markdown/PageTexts.tsx';

type Own = ContractProps & {
  children?: ReactNode;
  header?: ReactNode;
  left?: ReactNode;
  right?: ReactNode;
};
export type FrameProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function Frame({ children, header, left, right, ...props }: FrameProps) {
  const { leftLabel, rightLabel, skipLabel, ...attributes } = givenProps(
    frame.props,
    checked('Frame', props, frameProblems),
  );
  return (
    <PageTexts>
      <div {...rootAttributes({ className: 'ui-frame' }, attributes)}>
        {skipLabel !== undefined && <a href="#main">{skipLabel}</a>}
        <aside aria-label={leftLabel} tabIndex={0} data-slot="left">
          {left}
        </aside>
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
        {hasContent(right) && (
          <aside aria-label={rightLabel} tabIndex={0} data-slot="right">
            {right}
          </aside>
        )}
      </div>
    </PageTexts>
  );
}
