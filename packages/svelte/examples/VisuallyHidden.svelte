<script lang="ts">
  import VisuallyHidden from '@odere-pro/svelte/VisuallyHidden.svelte';
</script>

<p>
  Orders of this week:
  <span aria-hidden="true">+12%</span>
  <VisuallyHidden text="12% more than last week" />
</p>
