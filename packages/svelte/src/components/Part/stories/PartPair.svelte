<script lang="ts">
  import { part } from '@odere-pro/ui-components-kit-core';
  import Part from '../Part.svelte';
  import SectionPair from '../../../test/SectionPair.svelte';

  type Props = { paragraphs: string[] };

  const { paragraphs }: Props = $props();
  const first = part.fixtures.default;
  const second = part.fixtures.noLead ?? part.fixtures.default;
</script>

<Part {...first}><SectionPair {paragraphs} prefix="first-" /></Part>
<Part {...second}><SectionPair {paragraphs} prefix="second-" /></Part>
