'use client';

import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import '@odere-pro/ui-components-kit-css/components/work-summary.css';
import { Fragment, type ComponentProps } from 'react';
import {
  givenProps,
  rootAttributes,
  summary,
  workSummary,
  workSummaryItems,
  workSummaryProblems,
  type WorkSummaryProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronRight16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & EventProps<'WorkSummary'>;
export type WorkSummaryProps = Own & Omit<ComponentProps<'button'>, keyof Own | 'children'>;

export default function WorkSummary({ ref: page, ...props }: WorkSummaryProps) {
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(['summaryToggle'], props);
  const { filesRead, filesChanged, commands, duration, texts, label, open, ...attributes } =
    givenProps(workSummary.props, checked('WorkSummary', others, workSummaryProblems));
  useEvents(root, listeners);
  useShown(root, summary.bindSummary);
  const items = workSummaryItems({ filesRead, filesChanged, commands, duration, texts });
  const own = {
    className: 'ui-work-summary',
    type: 'button' as const,
    'aria-expanded': open === true,
    'data-ui-summary': '',
  };
  return (
    <button {...rootAttributes(own, attributes)} ref={ref}>
      <Icon svg={chevronRight16} />
      <span>
        {items.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <>
                {' '}
                <span aria-hidden="true">·</span>{' '}
              </>
            )}
            {item}
          </Fragment>
        ))}
      </span>
      {label !== undefined && (
        <>
          {' '}
          <span className="ui-visually-hidden">{label}</span>
        </>
      )}
    </button>
  );
}
