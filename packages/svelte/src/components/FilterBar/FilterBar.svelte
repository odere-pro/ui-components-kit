<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/filter-bar.css';
  import {
    filterBarProblems,
    filters as filtering,
    type FilterBarProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Props = FilterBarProps & Omit<HTMLAttributes<HTMLDivElement>, keyof FilterBarProps>;

  const changesRows = ({ type, target }: MutationRecord, table: Element | null): boolean =>
    table?.contains(target) === true &&
    (type === 'attributes' || (target as Element).matches('table, tbody'));

  const bindWithTable = (root: HTMLElement): (() => void) => {
    const page = root.ownerDocument;
    const findTable = () => page.getElementById(root.dataset.table ?? '');
    let found = findTable();
    let stop = filtering.bindFilterBar(root);
    const bindAgain = () => {
      stop();
      found = findTable();
      stop = filtering.bindFilterBar(root);
    };
    const filterAgain = () =>
      root
        .querySelector('[data-value][aria-pressed="true"]')
        ?.dispatchEvent(new MouseEvent('click'));
    const observer = new MutationObserver((changes) => {
      if (findTable() !== found) bindAgain();
      else if (changes.some((change) => changesRows(change, found)))
        if (root.hidden) bindAgain();
        else filterAgain();
    });
    observer.observe(page, {
      attributeFilter: ['data-values', 'id'],
      childList: true,
      subtree: true,
    });
    return () => {
      observer.disconnect();
      stop();
    };
  };

  const props: Props = $props();
  const { table, label, count, filters, ...attributes } = $derived(
    checked('FilterBar', props, filterBarProblems),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-filter-bar',
        'data-ui-filter-bar': '',
        'data-table': table,
        'data-count': count,
        hidden: true,
      },
      attributes,
    ),
  );
</script>

<div {...root} {@attach whileShown(bindWithTable, [table, count, filters])}>
  <div role="group" aria-label={label}>
    {#each filters as filter, i (filter.value)}<Button
        label={filter.label}
        variant="chip"
        data-value={filter.value}
        pressed={i === 0}
      />{/each}
  </div>
  <p role="status"></p>
</div>
