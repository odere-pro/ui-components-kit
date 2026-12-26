'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/toast.css';
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import {
  givenProps,
  rootAttributes,
  toast,
  toastEvents,
  toastMessages,
  toastProblems,
  type ToastProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'Toast'> & { buttonIcon?: ReactNode };
export type ToastProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function Toast({ buttonIcon, ref: page, ...props }: ToastProps) {
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(toastEvents, props);
  const { message, actionLabel, closeLabel, ...attributes } = givenProps(
    toast.props,
    checked('Toast', others, toastProblems),
  );
  const [first] = useState(() => ({ message, actionLabel }));
  const shown = useRef(first);
  const bind = useCallback((region: HTMLDivElement): (() => void) => {
    const stop = toastMessages.bindToast(region);
    return () => {
      const wasOpen = region.dataset.open !== undefined;
      stop();
      const text = region.querySelector(':scope > [role="status"]');
      if (!wasOpen || !text || shown.current.message === undefined) return;
      text.textContent = shown.current.message;
      region.dataset.open = '';
    };
  }, []);
  useEvents(root, listeners);
  useShown(root, bind);
  useLayoutEffect(() => {
    const region = root.current;
    const last = shown.current;
    if (region === null || (message === last.message && actionLabel === last.actionLabel)) return;
    shown.current = { message, actionLabel };
    if (message === undefined) toastMessages.closeToast(region);
    else
      toastMessages.showToast(region, {
        message,
        ...(actionLabel === undefined ? {} : { actionLabel }),
      });
  }, [root, message, actionLabel]);
  const own = {
    className: 'ui-toast',
    'data-part': 'root',
    'data-ui-toast': '',
    'data-open': message === undefined ? undefined : '',
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <span data-part="mark" aria-hidden="true" />
      <div data-part="message" role="status">
        {first.message}
      </div>
      <div data-part="actions">
        <Button
          label={actionLabel ?? closeLabel}
          value="action"
          hidden
          labelContent={<span data-ui-toast-label="">{first.actionLabel}</span>}
        >
          {buttonIcon}
        </Button>
        <Button label={closeLabel} value="dismiss" iconAlone hidden>
          <Icon svg={dismiss16} />
        </Button>
      </div>
    </div>
  );
}
