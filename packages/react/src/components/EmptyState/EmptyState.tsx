'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/empty-state.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  emptyStart,
  emptyState,
  emptyStateEvents,
  emptyStateProblems,
  givenProps,
  partId,
  rootAttributes,
  type EmptyStateProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasContent } from '../../has-content.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'EmptyState'> & { icon?: ReactNode; buttonIcon?: ReactNode };
export type EmptyStateProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function EmptyState({ icon, buttonIcon, ref: page, ...props }: EmptyStateProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(emptyStateEvents, props);
  const {
    title,
    text,
    buttonLabel,
    seal = false,
    level = 3,
    ...attributes
  } = givenProps(emptyState.props, checked('EmptyState', others, emptyStateProblems));
  useEvents(root, listeners);
  useShown(root, emptyStart.bindEmptyState);
  const heading = partId('empty-state', 'heading', uid);
  const Heading = `h${level}` as 'h3';
  const own = { className: 'ui-empty-state', 'data-part': 'root', 'data-ui-empty-state': '' };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      {hasContent(icon) && (
        <span data-part="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <Heading id={heading} data-part="title">
        {title}
      </Heading>
      <p data-part="text">{text}</p>
      <Button label={buttonLabel} value="start" seal={seal} describedBy={heading} hidden>
        {buttonIcon}
      </Button>
    </div>
  );
}
