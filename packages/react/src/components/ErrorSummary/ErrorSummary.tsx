'use client';

import '@odere-pro/ui-components-kit-css/components/error-summary.css';
import { useId, type ComponentProps } from 'react';
import {
  errorHref,
  errorLinks,
  errorSummary,
  errorSummaryProblems,
  givenProps,
  partId,
  rootAttributes,
  type ErrorSummaryProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Link from '../Link/Link.tsx';

export type ErrorSummaryProps = ContractProps &
  Omit<ComponentProps<'div'>, keyof ContractProps | 'children'>;

export default function ErrorSummary({ ref: page, ...props }: ErrorSummaryProps) {
  const titleId = partId('error-summary', 'title', useId());
  const { root, ref } = useRoot(page);
  useShown(root, errorLinks.bindErrorSummary);
  const { label, errors, ...attributes } = givenProps(
    errorSummary.props,
    checked('ErrorSummary', props, errorSummaryProblems),
  );
  return (
    <div
      {...rootAttributes(
        {
          className: 'ui-error-summary',
          'data-part': 'root',
          'data-ui-error-summary': '',
          role: 'group',
          tabIndex: -1,
          'aria-labelledby': titleId,
          hidden: errors.length === 0,
        },
        attributes,
      )}
      ref={ref}
    >
      <p data-part="title">
        <Icon svg={errorCircle16} />
        <span id={titleId}>{label}</span>
      </p>
      <ul data-part="list" role="list">
        {errors.map(({ name, text }, index) => (
          <li key={index}>
            <Link href={errorHref(name)} label={text} />
          </li>
        ))}
      </ul>
    </div>
  );
}
