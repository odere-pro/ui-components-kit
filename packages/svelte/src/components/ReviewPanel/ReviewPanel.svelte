<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/review-panel.css';
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import {
    partId,
    reviewFlow,
    reviewPanel,
    reviewPanelProblems,
    type ReviewPanelProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { tick, untrack, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { hasFocus } from '../../focus.ts';
  import { roundOf } from '../../new-change.svelte.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = ReviewPanelProps & EventProps<'ReviewPanel'> & { changes?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;
  type Entry = ReviewPanelProps['files'][number];

  const uid = $props.id();
  const { changes, ...props }: Props = $props();
  const {
    task,
    files,
    currentFile,
    closed,
    commitLabel,
    closedLabel,
    addedText,
    removedText,
    ...attributes
  } = $derived(givenProps(reviewPanel.props, checked('ReviewPanel', props, reviewPanelProblems)));
  const heading = partId('review-panel', 'heading', uid);
  const current = $derived(currentFile ?? files[0]?.file);
  const statusText = $derived(closed ? closedLabel : '');
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-review-panel',
        'data-ui-review-panel': '',
        'aria-labelledby': heading,
        'data-ui-closed-label': closedLabel,
        'data-closed': closed ? '' : undefined,
      },
      attributes,
    ),
  );
  const writeStatus = (status: HTMLElement) => {
    if (status.textContent !== statusText) status.textContent = statusText;
  };
  let asked = untrack(() => currentFile);
  const markCurrent = (list: HTMLElement) => {
    const buttons = [...list.querySelectorAll<HTMLElement>(':scope > li > button')];
    const isNew = currentFile !== undefined && currentFile !== asked;
    asked = currentFile;
    const chosen = buttons.find(
      (button) => button.ariaCurrent === 'true' && button.dataset.value !== current,
    );
    const shown = isNew ? current : (listed && chosen?.dataset.value) || current;
    for (const button of buttons)
      if (button.dataset.value === shown) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
  };
  let element: HTMLElement | undefined = $state.raw();
  const listed = $derived(JSON.stringify(files));
  const round = roundOf({
    change: () => JSON.stringify([task, listed]),
    root: () => element,
    isDecidedByUser: ({ dataset }) => !closed && dataset.closed !== undefined,
  });
  $effect.pre(() => {
    const root = untrack(() => element);
    if (!closed || !root || root.dataset.closed !== undefined || !hasFocus(root)) return;
    void tick().then(() => root.querySelector<HTMLElement>(':scope > h3')?.focus());
  });
  $effect.pre(() => {
    const names = files.map(({ file }) => file);
    untrack(() => {
      const held = element?.querySelector<HTMLElement>(':scope > ul > li > button:focus');
      if (!held || names.includes(held.dataset.value ?? '')) return;
      void tick().then(() => element?.querySelector<HTMLElement>(':scope > h3')?.focus());
    });
  });
</script>

{#snippet entryText({ file, added, removed }: Entry)}<code>{file}</code>{' '}<span>
    <span aria-hidden="true">+</span><span class="ui-visually-hidden">{addedText}{' '}</span>{added}
  </span>{' '}<span>
    <span aria-hidden="true">-</span><span class="ui-visually-hidden">
      {removedText}{' '}
    </span>{removed}
  </span>{/snippet}

{#key round.count}<section
    {...root}
    bind:this={element}
    {@attach whileShown(reviewFlow.bindReviewPanel, [listed, closed])}
  >
    <h3 id={heading} tabindex="-1">{task}</h3>
    <ul role="list" {@attach markCurrent}>
      {#each files as entry (entry.file)}<li>
          {#if !closed}<Button
              label={`${entry.file} ${addedText} ${entry.added} ${removedText} ${entry.removed}`}
              value={entry.file}
              current={entry.file === current}
              hidden
            >
              {#snippet labelContent()}{@render entryText(entry)}{/snippet}
            </Button>{/if}<span data-ui-file-text>{@render entryText(entry)}</span>
        </li>{/each}
    </ul>
    {#if !closed}<div data-ui-changes>{@render changes?.()}</div>{/if}
    {#if !closed}<div data-ui-actions hidden>
        <Button label={commitLabel} value="commit" />
      </div>{/if}
    <p role="status" data-ui-status {@attach writeStatus}>{statusText}</p>
  </section>{/key}
