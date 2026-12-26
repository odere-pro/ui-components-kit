import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  button,
  buttonProblems,
  givenProps,
  rootAttributes,
  type ButtonProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';

type Own = ContractProps & { children?: ReactNode; labelContent?: ReactNode };
export type ButtonProps = Own & Omit<ComponentProps<'button'>, keyof Own>;

export default function Button({ children, labelContent, ...props }: ButtonProps) {
  const {
    label,
    variant = 'plain',
    seal,
    large,
    iconAlone,
    pressed,
    disabled,
    value,
    describedBy,
    current,
    hidden,
    ...attributes
  } = givenProps(button.props, checked('Button', props, buttonProblems));
  const alone = iconAlone === true && hasContent(children);
  const root = rootAttributes(
    {
      className: 'ui-button',
      type: 'button',
      'data-variant': variant,
      'data-seal': seal === true ? '' : undefined,
      'data-large': large === true ? '' : undefined,
      'data-icon-alone': alone ? '' : undefined,
      'data-value': value,
      'aria-pressed': pressed === undefined ? undefined : String(pressed),
      'aria-describedby': describedBy,
      'aria-current': current === true ? 'true' : undefined,
      hidden: hidden === true,
      disabled: disabled === true,
    },
    attributes,
  );
  const hasLabelContent = hasContent(labelContent);
  return (
    <button {...root}>
      {children}
      {alone && (
        <span className="ui-visually-hidden">{hasLabelContent ? labelContent : label}</span>
      )}
      {!alone && (hasLabelContent ? labelContent : <span data-part="label">{label}</span>)}
    </button>
  );
}
