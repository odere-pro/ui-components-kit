<script lang="ts">
  import './screens.css';
  import { add16, arrowDownload16 } from '@odere-pro/ui-components-kit-icons';
  import AppNav from '../../../components/AppNav/AppNav.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import DataTable from '../../../components/DataTable/DataTable.svelte';
  import ErrorNote from '../../../components/ErrorNote/ErrorNote.svelte';
  import Frame from '../../../components/Frame/Frame.svelte';
  import Kicker from '../../../components/Kicker/Kicker.svelte';
  import PageTitle from '../../../components/PageTitle/PageTitle.svelte';
  import StatTiles from '../../../components/StatTiles/StatTiles.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import { bindApp } from './app-view.ts';
  import AppWork from './AppWork.svelte';
  import { note, pages, sessionStates, sessionsOf, tiles, views } from './app-data.ts';
</script>

<div data-guide-app="works" {@attach whileShown(bindApp)}>
  <Frame leftLabel="Navigation">
    {#snippet left()}
      <AppNav label="Pages" appName="Design library" menuLabel="List of pages" items={pages} />
    {/snippet}
    {#snippet header()}
      <PageTitle title="Agent runs" lead="Four agents ran this week. One is on the docs now." />
    {/snippet}
    <div class="screen-content">
      <div class="screen-actions">
        <Button label="New run">{@html add16}</Button><Button label="Export">
          {@html arrowDownload16}
        </Button>
      </div>
      <StatTiles {tiles} />
      <div class="screen-block">
        <Kicker text="Sessions" />
        {#each views as view (view)}<div data-when={view} hidden={view !== 'works'}>
            <DataTable
              caption="Sessions"
              csv={sessionsOf(view)}
              agentStates={sessionStates}
              columns={{ Age: 'number' }}
              captionHidden
            />
          </div>{/each}
      </div>
      <ErrorNote {...note} />
      <AppWork />
    </div>
  </Frame>
</div>
