<script lang="ts">
  import type { AppNavProps, FrameProps } from '@odere-pro/ui-components-kit-core';
  import { filters16 } from '@odere-pro/ui-components-kit-icons';
  import AppNav from '../components/AppNav/AppNav.svelte';
  import Button from '../components/Button/Button.svelte';
  import Frame from '../components/Frame/Frame.svelte';
  import StoryText from './StoryText.svelte';

  type Props = { frame: FrameProps; nav: AppNavProps; paragraphs: string[]; end?: boolean };

  const { frame, nav, paragraphs, end: hasEnd = false }: Props = $props();
</script>

<Frame {...frame}>
  {#snippet left()}
    <AppNav {...nav}>
      {#snippet end()}{#if hasEnd}<Button label="Filters" iconAlone>
            {@html filters16}
          </Button>{/if}{/snippet}
    </AppNav>
  {/snippet}
  <StoryText {paragraphs} />
</Frame>
