import '@odere-pro/ui-components-kit-css/components/part-menu.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  partMenu,
  partMenuProblems,
  rootAttributes,
  tocText,
  type PartMenuProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Disclosure from '../Disclosure/Disclosure.tsx';
import Link from '../Link/Link.tsx';

export type PartMenuProps = Own & Omit<ComponentProps<'details'>, keyof Own | 'children'>;

export default function PartMenu(props: PartMenuProps) {
  const { label, navLabel, items, ...attributes } = givenProps(
    partMenu.props,
    checked('PartMenu', props, partMenuProblems),
  );
  return (
    <Disclosure {...rootAttributes({ className: 'ui-part-menu' }, attributes)} label={label}>
      <nav data-part="nav" aria-label={navLabel}>
        <ul role="list" data-part="list">
          {items.map((item, i) => (
            <li key={i}>
              <Link href={`#${item.id}`} label={tocText(item)} />
              {item.items !== undefined && (
                <ul role="list" data-part="list">
                  {item.items.map((heading, j) => (
                    <li key={j}>
                      <Link href={`#${heading.id}`} label={tocText(heading)} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </Disclosure>
  );
}
