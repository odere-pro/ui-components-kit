<script lang="ts">
  import Badge from '@odere-pro/svelte/Badge.svelte';
  import Button from '@odere-pro/svelte/Button.svelte';
  import Card from '@odere-pro/svelte/Card.svelte';
  import Link from '@odere-pro/svelte/Link.svelte';
</script>

<h2>Runs of today</h2>
<Card
  label="Run 41"
  title="Count only the open orders"
  text="The run read 12 files and changed 2 files."
>
  <Badge label="Review" tone="warn" />
  {#snippet actions()}
    <Button label="Start the run again" />
    <Link href="/runs/41/" label="Read the log of run 41" />
  {/snippet}
</Card>
