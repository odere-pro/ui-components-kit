<script lang="ts">
  import { add16 } from '@odere-pro/icons';
  import Button from '@odere-pro/svelte/Button.svelte';
</script>

<Button label="Save the report" seal onclick={() => console.log('Save the report here')} />
<Button label="Add a store">{@html add16}</Button>
<Button label="Add a store" iconAlone>{@html add16}</Button>
