<script lang="ts">
  import './layout.css';
  import Card from '../../../components/Card/Card.svelte';
  import ChangePreview from '../../../components/ChangePreview/ChangePreview.svelte';
  import ChatBubble from '../../../components/ChatBubble/ChatBubble.svelte';
  import DataTable from '../../../components/DataTable/DataTable.svelte';
  import KitCopy from '../../kit/KitCopy.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import { change, sessionStates, sessionsOf } from './app-data.ts';

  const columns = Array.from({ length: 13 }, (_, index) => index + 1);
  const gutter = 'gap: var(--ui-space-5)';
  const cards = [
    { title: 'Runs', text: '2,140 this week' },
    { title: 'Reviews', text: '1 waits for you' },
    { title: 'Agents', text: '4 are ready' },
  ];
</script>

<div class="layout-split">
  <h3 class="layout-title">5 and 8: a text and the thing it explains</h3>
  <p>
    The text takes 5 columns and the table takes 8. The larger side shows what matters most. The
    space between 2 columns is always <KitValue size="space.5" named />.
  </p>
  <div class="layout-copies">
    <KitCopy value="grid-template-columns: repeat(13, minmax(0, 1fr))" label="Copy the CSS" />
    <KitCopy value={gutter} label="Copy the CSS" />
    <KitCopy value="grid-column: span 5" label="Copy the CSS" />
    <KitCopy value="grid-column: span 8" label="Copy the CSS" />
  </div>
  <div class="layout-ruler" aria-hidden="true">
    {#each columns as column (column)}<span data-side={column <= 5 ? '' : undefined}>
        {column}
      </span>{/each}
  </div>
  <div class="layout-golden">
    <p>
      The table shows the runs of this week. A run with an error needs you: open its log and answer
      the agent.
    </p>
    <DataTable
      caption="Sessions"
      csv={sessionsOf('works')}
      agentStates={sessionStates}
      columns={{ Age: 'number' }}
      captionHidden
      compact
    />
  </div>
</div>
<div class="layout-split">
  <h3 class="layout-title">2 equal halves: 2 things of the same weight</h3>
  <p>
    The user looks from the chat to the change and back, so no side is larger. Compare 2 texts or 2
    pictures in the same way.
  </p>
  <div class="layout-copies">
    <KitCopy value="grid-template-columns: repeat(2, minmax(0, 1fr))" label="Copy the CSS" />
    <KitCopy value={gutter} label="Copy the CSS" />
  </div>
  <div class="layout-halves">
    <ChatBubble author="You"><p>Give the new file a free name and try again.</p></ChatBubble>
    <ChangePreview {...change} />
  </div>
</div>
<div class="layout-split">
  <h3 class="layout-title">Side columns: their own width, and the rest for the content</h3>
  <p>
    The Frame makes this split, so you write no CSS for it. A side column does not grow with the
    screen, so a larger screen gives more space to the content. There is no space between the 2
    sides, because the navigation has its own background. With <code>sideControls</code>, the user
    can change the width of a side column and collapse it.
  </p>
</div>
<p>
  A line of text takes the full width of its content, as a table does. In a long line the eye loses
  the start of the next line. So for a page that is only long text, set <code>--ui-width-text</code>
  to <code>var(--ui-width-measure)</code> on the content. A line is then never wider than <KitValue
    size="width.measure"
    named
  />, about 90 characters.
</p>
<KitRule
  title="Cards in 1 row have the same width"
  text="Cards next to each other show things of the same kind. If 1 card is larger, the user thinks that it is more important."
  use="3 cards of the same width. You compare them at once."
  avoid="Cards in mixed sizes. The size says something that is not true."
>
  {#snippet useExample()}
    <div class="layout-cards">
      {#each cards as card (card.title)}<Card {...card} level={4} />{/each}
    </div>
  {/snippet}
  {#snippet avoidExample()}
    <div class="layout-cards" data-mixed>
      {#each cards as card (card.title)}<Card {...card} level={4} />{/each}
    </div>
  {/snippet}
</KitRule>
