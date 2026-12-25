<script lang="ts">
  import { formMessages } from '@odere-pro/ui-components-kit-core';
  import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import { untrack } from 'svelte';

  type Props = { id: string; word?: string | undefined; text?: string; unknown?: boolean };

  const { id, word, text, unknown = false }: Props = $props();
  let shown = untrack(() => text);
  const showNew = (message: HTMLElement) => {
    if (text === shown) return;
    shown = text;
    const isDrawn =
      message.hidden === isHidden && (message.textContent ?? '').trimEnd().endsWith(text ?? '');
    if (!unknown && !isDrawn) formMessages.setMessage(message, text);
  };
  const isHidden = $derived(unknown || text === undefined);
</script>

<p
  data-part="message"
  {id}
  data-ui-unknown={unknown ? '' : undefined}
  hidden={isHidden}
  {@attach showNew}
>
  {@html errorCircle16}{#if word === undefined}<span>{text}</span>{:else}<span>
      <span data-part="word">{word}</span>
      {text}
    </span>{/if}
</p>
