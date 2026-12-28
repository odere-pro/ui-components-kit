<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/pager.css';
  import {
    pageChoice,
    pager,
    pagerForm,
    pagerProblems,
    type PagerProps,
  } from '@odere-pro/ui-components-kit-core';
  import { chevronDown16, chevronLeft16, chevronRight16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';

  type Own = PagerProps & EventProps<'Pager'>;
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const props: Props = $props();
  const {
    label,
    page,
    pages,
    pageLabel,
    previousLabel,
    nextLabel,
    range,
    href,
    sizes,
    size,
    sizeLabel,
    loading,
    ...attributes
  } = $derived(givenProps(pager.props, checked('Pager', props, pagerProblems)));
  const form = $derived(pagerForm({ label, page, pages, pageLabel, href, sizes, size, loading }));
  const root = $derived(rootAttributes({ class: 'ui-pager', ...form.root }, attributes));
</script>

<nav {...root} {@attach whileShown(pageChoice.bindPager)}>
  {#if range !== undefined}<p data-part="range" role="status">{range}</p>{/if}
  {#if form.pages !== undefined}
    <ul role="list" data-part="pages">
      <li>
        <svelte:element
          this={form.pages.tag}
          class="ui-button"
          {...form.pages.previous.attributes}
          tabindex={form.pages.previous.stop}
        >
          {@html chevronLeft16}<span>{previousLabel}</span>
        </svelte:element>
      </li>
      {#each form.pages.items as { key, text, control } (key)}
        <li>
          {#if control === undefined}<span data-part="gap" aria-hidden="true">{text}</span>
          {:else}<svelte:element
              this={form.pages.tag}
              {...control.attributes}
              tabindex={control.stop}
            >
              <span>{text}</span>
            </svelte:element>{/if}
        </li>
      {/each}
      <li>
        <svelte:element
          this={form.pages.tag}
          class="ui-button"
          {...form.pages.next.attributes}
          tabindex={form.pages.next.stop}
        >
          <span>{nextLabel}</span>{@html chevronRight16}
        </svelte:element>
      </li>
    </ul>
  {/if}
  {#if form.size !== undefined}
    <label data-part="size">
      <span>{sizeLabel}</span>
      <span>
        <select {...form.size.attributes}>
          {#each form.size.options as rows (rows)}
            <option value={rows} selected={rows === form.size.value}>{rows}</option>
          {/each}
        </select>{@html chevronDown16}
      </span>
    </label>
  {/if}
</nav>
