'use client';

import '@odere-pro/ui-components-kit-css/components/toc.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  rootAttributes,
  toc,
  tocProblems,
  tocText,
  type TocProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { bindPageScrollspy } from '../../page-scrollspy.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Link from '../Link/Link.tsx';

export type TocProps = Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>;

export default function Toc({ ref: page, ...props }: TocProps) {
  const { root, ref } = useRoot(page);
  const { part, label, items, ...attributes } = givenProps(
    toc.props,
    checked('Toc', props, tocProblems),
  );
  useShown(root, bindPageScrollspy, JSON.stringify([part, items]));
  const own = { className: 'ui-toc', 'aria-label': label, 'data-toc': part };
  return (
    <nav {...rootAttributes(own, attributes)} ref={ref}>
      <ul role="list">
        {items.map((item, i) => (
          <li key={i}>
            <Link href={`#${item.id}`} label={tocText(item)} title={tocText(item)} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
