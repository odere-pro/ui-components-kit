'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/copy-button.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  copyButton,
  copyButtonProblems,
  givenProps,
  rootAttributes,
  type CopyButtonProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16, copy16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';
import { bindWithCode } from './bind-with-code.ts';

type Own = ContractProps & { children?: ReactNode };
export type CopyButtonProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function CopyButton({ children, ref: page, ...props }: CopyButtonProps) {
  const { root, ref } = useRoot(page);
  const { label, done, error, errorLabel, description, language, labelHidden, ...attributes } =
    givenProps(copyButton.props, checked('CopyButton', props, copyButtonProblems));
  useShown(root, bindWithCode, label);
  const own = {
    className: 'ui-copy-button',
    'data-ui-copy': '',
    'data-label-hidden': labelHidden === true ? '' : undefined,
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <button
        className="ui-button"
        type="button"
        data-variant="plain"
        data-label={label}
        data-done={done}
        data-error={error}
        data-error-label={errorLabel}
        hidden
      >
        <Icon svg={copy16} />
        <Icon svg={checkmark16} />
        <Icon svg={errorCircle16} />
        <span key={label} data-ui-copy-label="">
          {label}
        </span>
        {description !== undefined && (
          <>
            {' '}
            <VisuallyHidden text={description} />
          </>
        )}
      </button>
      {language !== undefined && <span data-part="language">{language}</span>}
      {children}
      <span data-ui-copy-live="" aria-live="polite">
        <VisuallyHidden text="" />
      </span>
    </div>
  );
}
