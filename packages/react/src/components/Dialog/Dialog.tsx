'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/dialog.css';
import { useEffect, useId, type ComponentProps, type ReactNode } from 'react';
import {
  dialog,
  dialogEvents,
  dialogOpening,
  dialogProblems,
  givenProps,
  partId,
  rootAttributes,
  type DialogProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';
import { bindWithOpeners } from './bind-with-openers.ts';

type Own = ContractProps & EventProps<'Dialog'> & { children?: ReactNode };
export type DialogProps = Own & Omit<ComponentProps<'dialog'>, keyof Own>;

export default function Dialog({ children, ref: page, ...props }: DialogProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(dialogEvents, props);
  const {
    id,
    title,
    text,
    confirmLabel,
    cancelLabel,
    closeLabel,
    destructive,
    open,
    wide,
    ...attributes
  } = givenProps(dialog.props, checked('Dialog', others, dialogProblems));
  useEvents(root, listeners);
  useShown(root, bindWithOpeners, id);
  useEffect(() => {
    if (open !== undefined && root.current) dialogOpening.setOpen(root.current, open);
  }, [root, open, id]);
  const titleId = partId('dialog', 'title', uid);
  const textId = partId('dialog', 'text', uid);
  const own = {
    className: 'ui-dialog',
    'data-part': 'root',
    'data-ui-dialog': '',
    'data-destructive': destructive === true ? '' : undefined,
    'data-close-only': closeLabel === undefined ? undefined : '',
    'data-wide': wide === true ? '' : undefined,
    'data-ui-open': open === true ? '' : undefined,
    id,
    'aria-labelledby': titleId,
    'aria-describedby': text === undefined ? undefined : textId,
  };
  return (
    <dialog {...rootAttributes(own, attributes)} ref={ref}>
      {closeLabel !== undefined && (
        <Button label={closeLabel} value="dismiss" iconAlone>
          <Icon svg={dismiss16} />
        </Button>
      )}
      <h2 id={titleId} data-part="title">
        {title}
      </h2>
      {text !== undefined && (
        <p id={textId} data-part="text">
          {text}
        </p>
      )}
      {hasContent(children) && <div data-part="content">{children}</div>}
      {confirmLabel !== undefined && cancelLabel !== undefined && (
        <div data-part="actions">
          <Button label={cancelLabel} value="dismiss" />
          <Button label={confirmLabel} value="confirm" seal />
        </div>
      )}
    </dialog>
  );
}
