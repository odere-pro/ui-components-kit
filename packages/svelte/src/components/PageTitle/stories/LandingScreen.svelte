<script lang="ts">
  import type { FrameProps, PageTitleProps } from '@odere-pro/ui-components-kit-core';
  import Card from '../../Card/Card.svelte';
  import CardGrid from '../../CardGrid/CardGrid.svelte';
  import Frame from '../../Frame/Frame.svelte';
  import Link from '../../Link/Link.svelte';
  import Part from '../../Part/Part.svelte';
  import PageTitle from '../PageTitle.svelte';
  import StoryList from '../../../test/StoryList.svelte';
  import StoryText from '../../../test/StoryText.svelte';

  type Props = { frame: FrameProps; title: PageTitleProps; paragraphs: string[] };

  const { frame, title, paragraphs }: Props = $props();

  const cards = [
    {
      value: 'order',
      label: 'I order goods',
      text: 'Find what a store needs this week.',
      link: 'Read part 1',
    },
    {
      value: 'pack',
      label: 'I pack orders',
      text: 'See which shelf to go to first.',
      link: 'Read part 2',
    },
    {
      value: 'send',
      label: 'I send orders',
      text: 'Give each order to the right driver.',
      link: 'Read part 3',
    },
  ];
</script>

<Frame {...frame}>
  {#snippet left()}<StoryList items={['Order', 'Pack', 'Send']} />{/snippet}
  {#snippet header()}<PageTitle {...title} />{/snippet}
  <CardGrid label="Start here" items={cards.map(({ value, label }) => ({ value, label }))}>
    {#snippet card(item)}
      {#each cards.filter(({ value }) => value === item.value) as { value, label, text, link } (value)}
        <Card title={label} {text} level={2}><Link href={`#${value}`} label={link} /></Card>
      {/each}
    {/snippet}
  </CardGrid>
  <Part id="order" number="1" kicker="" title="Order goods" lead="What each store needs." level={2}>
    <StoryText {paragraphs} />
  </Part>
</Frame>
