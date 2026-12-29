<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import './example.css';
  import type { Snippet } from 'svelte';
  import { whileShown } from '../../while-shown.ts';
  import type { Bind } from './bind-example.ts';

  type Props = {
    name: string;
    bind?: Bind;
    children: Snippet;
    bar?: Snippet;
    overlays?: Snippet;
  };

  const nothing: Bind = () => () => undefined;
  const { name, bind = nothing, children, bar, overlays }: Props = $props();
</script>

<div data-example={name} {@attach whileShown(bind)}>
  {@render bar?.()}
  <main class="example">{@render children()}</main>
  {@render overlays?.()}
</div>
