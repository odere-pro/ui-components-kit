<script lang="ts">
  import './progress.css';
  import Link from '../../../components/Link/Link.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import { bindExample } from './progress.ts';
  import { exampleId } from './progress-data.ts';

  type Props = {
    title: string;
    phone?: boolean;
  };

  const { title, phone = false }: Props = $props();
</script>

<div
  class="progress-example"
  data-progress-example
  data-phone={phone ? '' : undefined}
  {@attach whileShown(bindExample)}
>
  <iframe {title} loading="lazy"></iframe>{#if !phone}<Link
      href={`iframe.html?id=${exampleId}&viewMode=story`}
      label="Open the example alone, with the full width"
    />{/if}
</div>
