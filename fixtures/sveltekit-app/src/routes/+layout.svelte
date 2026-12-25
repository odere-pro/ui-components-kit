<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { afterNavigate } from '$app/navigation';

  const { children } = $props();
  let visits = 0;

  afterNavigate(() => {
    visits += 1;
    document.documentElement.dataset.visits = String(visits);
  });
</script>

{@render children()}
