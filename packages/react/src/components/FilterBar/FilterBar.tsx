'use client';

import '@odere-pro/ui-components-kit-css/components/filter-bar.css';
import type { ComponentProps } from 'react';
import {
  filterBar,
  filterBarProblems,
  givenProps,
  rootAttributes,
  type FilterBarProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';
import { bindWithPart } from './bind-with-part.ts';

export type FilterBarProps = ContractProps &
  Omit<ComponentProps<'div'>, keyof ContractProps | 'children'>;

export default function FilterBar({ ref: page, ...props }: FilterBarProps) {
  const { root, ref } = useRoot(page);
  const { table, list, searchField, label, count, filters, ...attributes } = givenProps(
    filterBar.props,
    checked('FilterBar', props, filterBarProblems),
  );
  useShown(root, bindWithPart, JSON.stringify([table, list, searchField, count, filters]));
  const own = {
    className: 'ui-filter-bar',
    'data-ui-filter-bar': '',
    'data-table': table,
    'data-list': list,
    'data-search-field': searchField,
    'data-count': count,
    hidden: true,
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <div role="group" aria-label={label}>
        {filters.map((filter, i) => (
          <Button
            key={filter.value}
            label={filter.label}
            variant="chip"
            data-value={filter.value}
            pressed={i === 0}
          />
        ))}
      </div>
      <p role="status" />
    </div>
  );
}
