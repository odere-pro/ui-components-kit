<script lang="ts">
  import type { FormControlParts } from '@odere-pro/ui-components-kit-core';
  import type { Snippet } from 'svelte';
  import type { Attachment } from 'svelte/attachments';
  import FormMessage from './FormMessage.svelte';

  type Props = {
    root: Record<string, unknown>;
    label: string;
    parts: FormControlParts;
    children: Snippet;
    value?: Snippet;
    messages?: Snippet;
    behaviour?: Attachment<HTMLElement>;
    follow?: Attachment<HTMLElement>;
    settle?: Attachment<HTMLElement>;
  };

  const { root, label, parts, children, value, messages, behaviour, follow, settle }: Props =
    $props();
  const { labelId, controlId, help } = $derived(parts);
  const message = $derived(parts.message ?? parts.emptyMessage);
</script>

<div {...root} {@attach behaviour} {@attach follow} {@attach settle}>
  <label data-part="label" id={labelId} for={controlId}>{label}</label>{@render value?.()}
  <div data-part="box">{@render children()}</div>
  {@render messages?.()}
  {#if message !== undefined}<FormMessage {...message} />{/if}
  {#if help !== undefined}<p data-part="help" id={help.id}>{help.text}</p>{/if}
</div>
