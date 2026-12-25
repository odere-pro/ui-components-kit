<script lang="ts">
  import { part } from '@odere-pro/ui-components-kit-core';
  import Part from '../../Part/Part.svelte';
  import SectionPair from '../../../test/SectionPair.svelte';

  type Props = { paragraphs: string[] };

  const { paragraphs }: Props = $props();
  const fixture = part.fixtures.inDocLayout ?? part.fixtures.default;
</script>

<Part {...fixture}><SectionPair {paragraphs} level={3} /></Part>
