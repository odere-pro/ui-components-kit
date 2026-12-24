<script lang="ts">
  import './rules.css';
  import Button from '../../../components/Button/Button.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import List from '../../../components/List/List.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import KitInspect from '../../kit/KitInspect.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import { spaceHead, spaceRows } from './part-data.ts';

  const card = { title: 'Weekly report', text: 'It is ready for 14 stores.' };
</script>

<KitSection id="padding" title="Padding">
  <p>
    The space gets smaller toward the content. Look at this Card: <KitValue size="space.5" /> at its edge,
    <KitValue size="space.4" /> between its blocks, <KitValue size="space.3" /> inside a block.
  </p>
  <KitInspect label="A Card with 2 buttons">
    <Card label="Report" {...card}>
      {#snippet actions()}
        <Button label="Open" /><Button label="Share" />
      {/snippet}
    </Card>
  </KitInspect>
  <KitRule
    title="Less space inside than outside"
    text="Things that are close together look like 1 group. With the same space everywhere, the reader cannot see which text belongs to which button."
    use="The title and its text are close, and the buttons are a little apart."
    avoid="The same large space everywhere. The Card falls apart."
  >
    {#snippet useExample()}
      <Card {...card} inert>
        {#snippet actions()}
          <Button label="Open" /><Button label="Share" />
        {/snippet}
      </Card>
    {/snippet}
    {#snippet avoidExample()}
      <div class="rules-flat" inert>
        <Card {...card}>
          {#snippet actions()}
            <Button label="Open" /><Button label="Share" />
          {/snippet}
        </Card>
      </div>
    {/snippet}
  </KitRule>
  <Table caption="The space in each component" head={spaceHead} rows={spaceRows} />
  <List>
    {#snippet itemsContent()}
      <li>The components have these numbers already. You need them for a component of your own.</li>
      <li>
        The padding includes the border. For <KitValue size="space.4" />, write a padding of
        <code>calc(var(--ui-space-4) - var(--ui-border-width))</code>.
      </li>
      <li>
        A component has no space around itself. Set the <code>gap</code> on its parent, and no
        <code>margin</code> on the component.
      </li>
    {/snippet}
  </List>
</KitSection>
