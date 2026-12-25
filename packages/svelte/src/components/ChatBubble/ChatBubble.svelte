<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/chat-bubble.css';
  import {
    chatBubble,
    chatBubbleProblems,
    type ChatBubbleProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Own = ChatBubbleProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { children, ...props }: Props = $props();
  const { author, isNew, ...attributes } = $derived(
    givenProps(chatBubble.props, checked('ChatBubble', props, chatBubbleProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-chat-bubble',
        'data-part': 'root',
        'data-new': isNew === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<div {...root}>
  <div data-part="bubble">
    <VisuallyHidden text={author} data-part="author" />{' '}{@render children?.()}
  </div>
</div>
