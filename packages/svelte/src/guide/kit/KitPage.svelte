<script lang="ts">
  import './page.css';
  import { untrack, type Snippet } from 'svelte';
  import Frame from '../../components/Frame/Frame.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import Link from '../../components/Link/Link.svelte';
  import Part from '../../components/Part/Part.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import KitSection from './KitSection.svelte';
  import KitWords from './KitWords.svelte';
  import { checkSections, keepSections } from './page-sections.ts';
  import type { WordId } from './words.ts';

  type Props = {
    title: string;
    goal: string;
    words: readonly WordId[];
    sections: readonly { id: string; title: string }[];
    children: Snippet;
  };

  const { title, goal, words, sections, children }: Props = $props();
  const made = keepSections();
  untrack(() => {
    if (words.length === 0) throw new Error(`${title}: "words" names no word of the page`);
  });
  const wordsTitle = 'Words on this page';
  const items = $derived([
    { id: 'words', label: wordsTitle },
    ...sections.map(({ id, title: label }) => ({ id, label })),
  ]);
</script>

<div class="kit-page">
  <Frame leftLabel="On this page" skipLabel="Skip to the content">
    {#snippet left()}
      <div class="kit-page-outline">
        <Kicker text="On this page" />
        <Toc label="Sections" part="1" {items} />
      </div>
      <div class="kit-page-bar"><Link href="#outline" label="On this page" /></div>
    {/snippet}
    <Part id="page" number="1" kicker="Guide" {title} lead={goal}>
      <div class="kit-page-jump" id="outline">
        <Kicker text="On this page" />
        <Toc label="On this page" part="1" {items} />
      </div>
      <KitSection id="words" title={wordsTitle}><KitWords terms={words} /></KitSection>
      {@render children()}{checkSections(title, sections, made)}
    </Part>
  </Frame>
</div>
