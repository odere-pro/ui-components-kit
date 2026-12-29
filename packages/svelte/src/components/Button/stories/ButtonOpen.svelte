<script lang="ts">
  import { add16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '../Button.svelte';
</script>

<div>
  <Button label="Filters" aria-expanded="false">{@html add16}</Button><Button
    label="Columns"
    aria-expanded="true"
  >
    {@html add16}
  </Button>
</div>
