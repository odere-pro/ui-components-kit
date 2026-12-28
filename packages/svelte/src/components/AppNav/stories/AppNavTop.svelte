<script lang="ts">
  import { modeSwitch, type AppNavProps, type FrameProps } from '@odere-pro/ui-components-kit-core';
  import AppNav from '../AppNav.svelte';
  import Frame from '../../Frame/Frame.svelte';
  import ModeSwitch from '../../ModeSwitch/ModeSwitch.svelte';
  import StoryText from '../../../test/StoryText.svelte';

  type Props = { frame: FrameProps; nav: AppNavProps; paragraphs: string[] };

  const { frame, nav, paragraphs }: Props = $props();
</script>

<Frame {...frame}>
  {#snippet top()}
    <AppNav {...nav}>
      {#snippet end()}<ModeSwitch {...modeSwitch.fixtures.default} />{/snippet}
    </AppNav>
  {/snippet}
  <StoryText {paragraphs} />
</Frame>
