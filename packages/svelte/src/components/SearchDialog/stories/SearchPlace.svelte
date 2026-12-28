<script lang="ts">
  import type { FrameProps, SearchDialogProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../../Button/Button.svelte';
  import Field from '../../Field/Field.svelte';
  import Frame from '../../Frame/Frame.svelte';
  import SearchDialog from '../SearchDialog.svelte';

  type Props = SearchDialogProps & { frame: FrameProps };

  const { frame, ...props }: Props = $props();
  const opener = { 'data-ui-search-open': 'search-place', 'aria-haspopup': 'dialog' } as const;
</script>

<Frame {...frame}>
  {#snippet left()}
    {#if props.omitButton}<Button label="Search" {...opener} />{/if}
  {/snippet}
  {#if props.omitButton}<Button label="Search the shop" {...opener} />{/if}
  <SearchDialog id="search-place" {...props} />
  <Field label="Name of the store" name="store" />
</Frame>
