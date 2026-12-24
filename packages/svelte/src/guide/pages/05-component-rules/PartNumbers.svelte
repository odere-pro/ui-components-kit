<script lang="ts">
  import type { Snippet } from 'svelte';
  import './rules.css';
  import { whileShown } from '../../../while-shown.ts';
  import KitInspect from '../../kit/KitInspect.svelte';

  type Props = {
    title: string;
    text: string;
    layout?: 'row' | 'stack';
    children: Snippet;
  };

  const { title, text, layout, children }: Props = $props();

  const keepOpen = (root: HTMLElement): (() => void) => {
    const stopStill = (event: Event): void => {
      const { target } = event;
      if (target instanceof Element && target.closest('[data-rules-still]') !== null)
        event.stopPropagation();
    };
    root.addEventListener('click', stopStill, { capture: true });
    return () => root.removeEventListener('click', stopStill, { capture: true });
  };
</script>

<div class="rules-part" data-layout={layout} {@attach whileShown(keepOpen)}>
  <h3>{title}</h3>
  <p>{text}</p>
  <KitInspect label={title}>{@render children()}</KitInspect>
</div>
