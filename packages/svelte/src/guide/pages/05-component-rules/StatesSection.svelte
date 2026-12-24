<script lang="ts">
  import './states.css';
  import { onMount } from 'svelte';
  import List from '../../../components/List/List.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import StateCell from './StateCell.svelte';
  import { stateRows, timeOf } from './part-data.ts';
  import { bindShownStates } from './show-states.ts';

  onMount(() => bindShownStates(document));
</script>

<KitSection
  id="states"
  title="States"
  text="A state shows what the user can do now. The first one of each row is live: point at it, press it, or go to it with the Tab key. The others are pictures of 1 state each."
>
  {#each stateRows as { part, title, text, states } (part)}<div class="rules-states">
      <h3>{title}</h3>
      <p>{text}</p>
      <div>
        {#each states as state (state)}<StateCell {part} {state} />{/each}
      </div>
    </div>{/each}
  <List>
    {#snippet itemsContent()}
      <li>
        Do not take the focus ring away with <code>outline: none</code>. It is <KitValue
          size="focus.width"
        /> wide on each control.
      </li>
      <li>
        Each change of colour takes {timeOf('duration.hover')}. A control keeps its size in each
        state.
      </li>
    {/snippet}
  </List>
</KitSection>
