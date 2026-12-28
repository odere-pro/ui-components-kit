<script lang="ts">
  import Field from '../components/Field/Field.svelte';
  import FilterBar from '../components/FilterBar/FilterBar.svelte';

  type Props = { tasks: { id: string; title: string; values: string }[] };

  const { tasks }: Props = $props();
  const filters = [
    { value: '', label: 'All' },
    { value: 'error', label: 'Error' },
    { value: 'done', label: 'Done' },
  ];
</script>

<Field id="find" type="search" label="Find a task" name="task" />
<FilterBar
  list="tasks"
  searchField="find"
  label="Filter"
  count={'{shown} of {total} in {caption}'}
  {filters}
/>
<ul id="tasks" aria-label="Tasks">
  {#each tasks as { id, title, values } (id)}
    <li data-values={values}><h3>{title}</h3></li>
  {/each}
</ul>
