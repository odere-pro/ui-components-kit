import '@odere-pro/ui-components-kit-css/components/callout.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  callout,
  calloutProblems,
  givenProps,
  partId,
  rootAttributes,
  type CalloutProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import {
  checkmark16,
  errorCircle16,
  info16,
  questionCircle16,
  warning16,
} from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';

type Own = ContractProps & { children?: ReactNode };
export type CalloutProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

const drawings = {
  info: info16,
  check: checkmark16,
  warning: warning16,
  error: errorCircle16,
  help: questionCircle16,
};

export default function Callout({ children, ...props }: CalloutProps) {
  const labelId = partId('callout', 'label', useId());
  const {
    label,
    icon = 'info',
    ...attributes
  } = givenProps(callout.props, checked('Callout', props, calloutProblems));
  const root = rootAttributes(
    { className: 'ui-callout', role: 'note', 'aria-labelledby': labelId },
    attributes,
  );
  return (
    <div {...root}>
      <p>
        <Icon svg={drawings[icon]} />
        <span id={labelId}>{label}</span>
      </p>
      {children}
    </div>
  );
}
