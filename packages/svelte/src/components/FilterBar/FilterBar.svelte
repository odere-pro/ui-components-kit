<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/filter-bar.css';
  import {
    filterBar,
    filterBarProblems,
    filters as filtering,
    type FilterBarProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Props = FilterBarProps & Omit<HTMLAttributes<HTMLDivElement>, keyof FilterBarProps>;

  const bindWithPart = (root: HTMLElement): (() => void) => {
    const findPart = () => filtering.filteredPart(root);
    let found = findPart();
    let stop = filtering.bindFilterBar(root);
    const bindAgain = () => {
      stop();
      found = findPart();
      stop = filtering.bindFilterBar(root);
    };
    const filterAgain = () =>
      root
        .querySelector('[data-value][aria-pressed="true"]')
        ?.dispatchEvent(new MouseEvent('click'));
    const observer = new MutationObserver((changes) => {
      if (findPart() !== found) bindAgain();
      else if (changes.some((change) => filtering.changesItems(root, change, found)))
        if (root.hidden) bindAgain();
        else filterAgain();
    });
    observer.observe(root.ownerDocument, {
      attributeFilter: ['data-values', 'data-name', 'id'],
      characterData: true,
      childList: true,
      subtree: true,
    });
    return () => {
      observer.disconnect();
      stop();
    };
  };

  const props: Props = $props();
  const { table, list, searchField, label, count, filters, ...attributes } = $derived(
    givenProps(filterBar.props, checked('FilterBar', props, filterBarProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-filter-bar',
        'data-ui-filter-bar': '',
        'data-table': table,
        'data-list': list,
        'data-search-field': searchField,
        'data-count': count,
        hidden: true,
      },
      attributes,
    ),
  );
</script>

<div {...root} {@attach whileShown(bindWithPart, [table, list, searchField, count, filters])}>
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
