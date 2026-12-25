<script lang="ts">
  import Link from '@odere-pro/ui-components-kit-svelte/Link.svelte';
</script>

<p>
  A run stops at the first error. <Link href="/guides/runs/" label="Read the guide of the runs" />
</p>
<p>
  <Link
    href="https://example.org/"
    label="The site of the store system"
    external
    externalHint="(opens in a new tab)"
  />
</p>
<p>
  <Link href="/guides/check/" label="How make check works">
    {#snippet labelContent()}How <code>make check</code> works{/snippet}
  </Link>
</p>
