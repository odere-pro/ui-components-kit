'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/error-note.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  errorNote,
  errorNoteEvents,
  errorNoteProblems,
  errorRetry,
  givenProps,
  partId,
  rootAttributes,
  type ErrorNoteProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { errorCircle20 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'ErrorNote'> & { buttonIcon?: ReactNode };
export type ErrorNoteProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function ErrorNote({ buttonIcon, ref: page, ...props }: ErrorNoteProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(errorNoteEvents, props);
  const { errorLabel, message, detail, buttonLabel, ...attributes } = givenProps(
    errorNote.props,
    checked('ErrorNote', others, errorNoteProblems),
  );
  useEvents(root, listeners);
  useShown(root, errorRetry.bindErrorNote, buttonLabel);
  const messageId = partId('error-note', 'message', uid);
  const own = { className: 'ui-error-note', 'data-part': 'root', 'data-ui-error-note': '' };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <div data-part="body">
        <span data-part="icon" aria-hidden="true">
          <Icon svg={errorCircle20} />
        </span>
        <p id={messageId} data-part="message">
          <strong data-part="word">{errorLabel}</strong>
          {` ${message}`}
        </p>
        {detail !== undefined && <p data-part="detail">{detail}</p>}
        {buttonLabel !== undefined && (
          <Button label={buttonLabel} value="retry" describedBy={messageId} hidden>
            {buttonIcon}
          </Button>
        )}
      </div>
    </div>
  );
}
