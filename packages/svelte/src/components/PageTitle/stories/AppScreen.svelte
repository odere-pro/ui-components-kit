<script lang="ts">
  import type { FrameProps, PageTitleProps } from '@odere-pro/ui-components-kit-core';
  import Frame from '../../Frame/Frame.svelte';
  import PageTitle from '../PageTitle.svelte';
  import StoryList from '../../../test/StoryList.svelte';
  import StoryText from '../../../test/StoryText.svelte';

  type Props = { frame: FrameProps; title: PageTitleProps; paragraphs: string[] };

  const { frame, title, paragraphs }: Props = $props();
</script>

<Frame {...frame}>
  {#snippet left()}<StoryList items={['Home', 'Chats', 'Files']} />{/snippet}
  {#snippet header()}<PageTitle {...title} />{/snippet}
  <StoryText {paragraphs} />
</Frame>
