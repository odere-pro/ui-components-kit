<script lang="ts">
  import './layout.css';
  import Card from '../../../components/Card/Card.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import SpaceSteps from './SpaceSteps.svelte';

  const answers = [
    { say: 'They are 1 thing: a label and its field, a card title and its text', size: 'space.3' },
    { say: 'They are in the same block: the text of a card and its buttons', size: 'space.4' },
    { say: 'They are neighbours: 2 cards, the heading of a Section and its text', size: 'space.5' },
    { say: 'They are 2 groups of 1 page: the large numbers and the table', size: 'space.7' },
    { say: 'They are 2 topics: 2 Sections', size: 'space.8' },
  ];
  const cards = ['Run 41', 'Run 42', 'Run 43'];
</script>

<h3 class="layout-title">How much do 2 things belong together?</h3>
<p>
  These 5 answers are enough for most screens. Each step outward is a larger space, so the user sees
  the groups before they read a word.
</p>
<dl class="layout-answers">
  {#each answers as { say, size } (size)}<div>
      <dt>{say}</dt>
      <dd><KitValue {size} named /></dd>
    </div>{/each}
</dl>
<h3 class="layout-title">All 9 sizes on real components</h3>
<p>
  The striped band is the empty space. The number next to it is measured on the page, so it is the
  space that the user sees.
</p>
<SpaceSteps />
<KitRule
  title="The parent sets the space"
  text="A component has no margin of its own. Put the components in a grid or a flex box and give the parent a gap. Then you can use the same card in a list, in a dialog and in a column."
  use="The list has a gap. The first and the last card touch the edge of the list."
  avoid="Each card has a margin at the bottom. The last card leaves a space that nobody asked for."
>
  {#snippet useExample()}
    <div class="layout-list">
      {#each cards as title (title)}<Card {title} level={4} />{/each}
    </div>
  {/snippet}
  {#snippet avoidExample()}
    <div class="layout-list" data-margins>
      {#each cards as title (title)}<Card {title} level={4} />{/each}
    </div>
  {/snippet}
</KitRule>
