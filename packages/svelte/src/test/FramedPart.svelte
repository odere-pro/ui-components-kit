<script lang="ts">
  import { part } from '@odere-pro/ui-components-kit-core';
  import Frame from '../components/Frame/Frame.svelte';
  import Part from '../components/Part/Part.svelte';
  import SectionPair from './SectionPair.svelte';

  type Props = { paragraphs: string[] };

  const { paragraphs }: Props = $props();
</script>

<Frame leftLabel="Site" rightLabel="On this page">
  <Part {...part.fixtures.default}><SectionPair {paragraphs} /></Part>
</Frame>
