'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/pager.css';
import { useLayoutEffect, type ComponentProps, type ElementType, type ReactNode } from 'react';
import {
  givenProps,
  pageChoice,
  pager,
  pagerEvents,
  pagerForm,
  pagerProblems,
  rootAttributes,
  type PagerControl,
  type PagerProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronDown16, chevronLeft16, chevronRight16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & EventProps<'Pager'>;
export type PagerProps = Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>;

export default function Pager({ ref: page, ...props }: PagerProps) {
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(pagerEvents, props);
  const {
    label,
    page: current,
    pages,
    pageLabel,
    previousLabel,
    nextLabel,
    range,
    href,
    sizes,
    size,
    sizeLabel,
    loading,
    ...attributes
  } = givenProps(pager.props, checked('Pager', others, pagerProblems));
  const form = pagerForm({ label, page: current, pages, pageLabel, href, sizes, size, loading });
  const rows = form.size?.value;
  useEvents(root, listeners);
  useShown(root, pageChoice.bindPager);
  useLayoutEffect(() => {
    const select = root.current?.querySelector('select');
    if (select && rows !== undefined) select.value = String(rows);
  }, [root, rows]);
  return (
    <nav {...rootAttributes({ className: 'ui-pager', ...form.root }, attributes)} ref={ref}>
      {range !== undefined && (
        <p data-part="range" role="status">
          {range}
        </p>
      )}
      {form.pages !== undefined && (
        <ul role="list" data-part="pages">
          <li>
            <Control tag={form.pages.tag} control={form.pages.previous} className="ui-button">
              <Icon svg={chevronLeft16} />
              <span>{previousLabel}</span>
            </Control>
          </li>
          {form.pages.items.map(({ key, text, control }) => (
            <li key={key}>
              {control === undefined ? (
                <span data-part="gap" aria-hidden="true">
                  {text}
                </span>
              ) : (
                <Control tag={form.pages?.tag ?? 'button'} control={control}>
                  <span>{text}</span>
                </Control>
              )}
            </li>
          ))}
          <li>
            <Control tag={form.pages.tag} control={form.pages.next} className="ui-button">
              <span>{nextLabel}</span>
              <Icon svg={chevronRight16} />
            </Control>
          </li>
        </ul>
      )}
      {form.size !== undefined && (
        <label data-part="size">
          <span>{sizeLabel}</span>
          <span>
            <select {...form.size.attributes} defaultValue={form.size.value}>
              {form.size.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon svg={chevronDown16} />
          </span>
        </label>
      )}
    </nav>
  );
}

type ControlProps = {
  tag: 'a' | 'button';
  control: PagerControl;
  className?: string;
  children: ReactNode;
};

function Control({ tag, control, className, children }: ControlProps) {
  const Native: ElementType = tag;
  return (
    <Native className={className} {...control.attributes} tabIndex={control.stop}>
      {children}
    </Native>
  );
}
