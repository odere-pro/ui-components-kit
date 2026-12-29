<script lang="ts">
  import type { FormControlParts } from '@odere-pro/ui-components-kit-core';
  import type { Snippet } from 'svelte';
  import type { Attachment } from 'svelte/attachments';
  import type { Filler } from './filled-by.ts';
  import FilledLine from './FilledLine.svelte';
  import FormMessage from './FormMessage.svelte';

  type Props = {
    root: Record<string, unknown>;
    label: string;
    labelHidden?: boolean | undefined;
    parts: FormControlParts;
    children: Snippet;
    value?: Snippet;
    messages?: Snippet;
    after?: Snippet;
    behaviour?: Attachment<HTMLElement>;
    follow?: Attachment<HTMLElement>;
    settle?: Attachment<HTMLElement>;
    filler?: Filler;
  };

  const {
    root,
    label,
    labelHidden,
    parts,
    children,
    value,
    messages,
    after,
    behaviour,
    follow,
    settle,
    filler,
  }: Props = $props();
  const { labelId, controlId, filled, help } = $derived(parts);
  const message = $derived(parts.message ?? parts.emptyMessage);
</script>

<div {...root} {@attach behaviour} {@attach follow} {@attach settle}>
  <label
    class={labelHidden === true ? 'ui-visually-hidden' : undefined}
    data-part="label"
    id={labelId}
    for={controlId}
  >
    {label}
  </label>{@render value?.()}
  <div data-part="box">{@render children()}</div>
  {@render messages?.()}
  {#if message !== undefined}<FormMessage {...message} />{/if}
  {#if filled !== undefined && filler}<FilledLine {...filled} {filler} />{/if}
  {#if help !== undefined}<p data-part="help" id={help.id}>{help.text}</p>{/if}
  {@render after?.()}
</div>
