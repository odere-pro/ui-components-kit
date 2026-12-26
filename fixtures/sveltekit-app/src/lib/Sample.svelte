<script lang="ts">
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import type { Snippet } from 'svelte';
  import type { Values } from './samples.ts';
  import { anyPart } from './types.ts';

  type Props = { name: string; values: Values };

  const { name, values }: Props = $props();
  const Part = $derived(anyPart(name));
  const snippets: Record<string, Record<string, Snippet>> = {
    AgentAura: { children: text },
    Button: { children: icon },
    ButtonGroup: { children: button },
    Callout: { children: text },
    Card: { children: text, actions: button },
    ChatBubble: { children: text },
    CopyButton: { children: code },
    Dialog: { children: text },
    DocLayout: { children: text },
    Figure: { children: text },
    Frame: { children: text, right: text },
    Part: { children: text },
    Popover: { children: text },
    Quote: { children: text },
    Section: { children: text },
    Tooltip: { children: button },
  };
</script>

{#snippet text()}<p>Text.</p>{/snippet}
{#snippet icon()}<svg width="16" height="16" aria-hidden="true"></svg>{/snippet}
{#snippet button()}<Button label="Copy" />{/snippet}
{#snippet code()}<pre>make check</pre>{/snippet}

<Part {...values} {...snippets[name]} data-sample={name} />
