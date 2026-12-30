'use client';

import '@odere-pro/ui-components-kit-css/components/part-nav.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  partNav,
  partNavProblems,
  rootAttributes,
  type PartNavProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { bindPageScrollspy } from '../../page-scrollspy.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Link from '../Link/Link.tsx';

export type PartNavProps = Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>;

export default function PartNav({ ref: page, ...props }: PartNavProps) {
  const { root, ref } = useRoot(page);
  const { label, parts, ...attributes } = givenProps(
    partNav.props,
    checked('PartNav', props, partNavProblems),
  );
  useShown(root, bindPageScrollspy, JSON.stringify(parts));
  const own = { className: 'ui-part-nav', 'aria-label': label };
  return (
    <nav {...rootAttributes(own, attributes)} ref={ref}>
      <ol role="list">
        {parts.map((part, i) => (
          <li key={i} data-part-link={part.number}>
            <span aria-hidden="true">{part.number}</span>
            <span>
              <Link href={`#${part.id}`} label={part.label} title={part.label} />
            </span>
            {part.time !== undefined && (
              <>
                {' '}
                <span data-part="time">{part.time}</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
