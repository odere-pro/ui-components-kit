<script lang="ts">
  import { stateLabels, type FilterBarProps } from '@odere-pro/ui-components-kit-core';
  import Field from '../../Field/Field.svelte';
  import TaskCard from '../../TaskCard/TaskCard.svelte';
  import FilterBar from '../FilterBar.svelte';

  const props: FilterBarProps = $props();
  const tasks = [
    { title: 'Count only the open orders', state: 'waiting-for-input', branch: 'open-orders' },
    { title: 'Write the weekly report', state: 'working', branch: 'weekly-report' },
    { title: 'Sort the refunds by date', state: 'waiting-for-input', branch: 'sort-refunds' },
    { title: 'Add the list of stores', state: 'done', branch: 'store-list' },
  ] as const;
  const texts = {
    age: 'Age',
    branch: 'Branch',
    diffSize: 'Diff size',
    added: 'Added',
    removed: 'Removed',
  };
</script>

<div style="display: grid; gap: var(--ui-space-5)">
  {#if props.searchField}
    <Field id={props.searchField} type="search" label="Find a task" name="task" />
  {/if}
  <FilterBar {...props} />
  <ul
    id={props.list}
    role="list"
    aria-label="Agent tasks"
    style="display: grid; gap: var(--ui-space-5); margin: 0; padding: 0; list-style: none"
  >
    {#each tasks as { title, state, branch } (branch)}<li data-values={state}>
        <TaskCard
          {title}
          {state}
          stateLabel={stateLabels[state]}
          age="4 min"
          {branch}
          added={16}
          removed={1}
          openLabel="Open the review"
          {texts}
        />
      </li>{/each}
  </ul>
</div>
