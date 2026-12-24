<script lang="ts">
  import './search-the-app.css';
  import Card from '../../components/Card/Card.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import SearchDialog from '../../components/SearchDialog/SearchDialog.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import Example from '../shared/Example.svelte';
  import { filters, groups, hints, sections } from './data.ts';
  import { bindSearchTheApp } from './search-the-app.ts';
</script>

<Example name="search-the-app" bind={bindSearchTheApp}>
  {#snippet bar()}
    <header class="search-the-app-bar">
      <Kicker text="Store orders" />
      <SearchDialog
        label="Search the app"
        fieldLabel="Search orders, stores and reports"
        closeLabel="Close the search"
        resultsLabel="Results"
        count={'Results: {shown}'}
        emptyText="Nothing matches. Try the number of an order or the name of a store."
        controlKey="Ctrl"
        filtersLabel="Type of result"
        {filters}
        {groups}
        {hints}
      />
    </header>
  {/snippet}
  {#each sections as { id, title, cards } (id)}
    <Section {id} {title}>
      <div class="search-the-app-cards">
        {#each cards as card (card.id)}
          <Card {...card} />
        {/each}
      </div>
    </Section>
  {/each}
  {#snippet overlays()}
    <Toast closeLabel="Close" />
  {/snippet}
</Example>
