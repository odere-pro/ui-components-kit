import '@odere-pro/ui-components-kit-css/components/breadcrumbs.css';
import type { ComponentProps } from 'react';
import {
  breadcrumbs,
  breadcrumbsProblems,
  givenProps,
  rootAttributes,
  type BreadcrumbsProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { chevronLeft16, chevronRight16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import Link from '../Link/Link.tsx';

export type BreadcrumbsProps = Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>;

export default function Breadcrumbs(props: BreadcrumbsProps) {
  const { label, items, inBar, ...attributes } = givenProps(
    breadcrumbs.props,
    checked('Breadcrumbs', props, breadcrumbsProblems),
  );
  const last = items.length - 1;
  const own = {
    className: 'ui-breadcrumbs',
    'data-part': 'root',
    'data-in-bar': inBar === true ? '' : undefined,
    'aria-label': label,
  };
  return (
    <nav {...rootAttributes(own, attributes)}>
      <ol role="list" data-part="list">
        {items.map((item, at) => (
          <li key={at} data-part="level">
            {at === last ? (
              <span data-part="current" aria-current="page">
                {item.label}
              </span>
            ) : (
              <>
                {at === last - 1 && (
                  <span data-part="back" aria-hidden="true">
                    <Icon svg={chevronLeft16} />
                  </span>
                )}
                <Link href={item.href ?? ''} label={item.label} />
                <span data-part="divider" aria-hidden="true">
                  <Icon svg={chevronRight16} />
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
