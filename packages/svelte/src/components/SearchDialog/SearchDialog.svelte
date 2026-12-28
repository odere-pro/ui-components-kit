<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/dialog.css';
  import '@odere-pro/ui-components-kit-css/components/search-dialog.css';
  import {
    partId,
    searchDialog,
    searchDialogProblems,
    searchShortcut,
    searchWindow,
    type GivenGroup,
    type SearchDialogProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { dismiss16, filters16 } from '@odere-pro/ui-components-kit-icons';
  import { tick, untrack } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { hasFocus } from '../../focus.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { iconNamed, missingIcons } from '../../icon-named.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';
  import Link from '../Link/Link.svelte';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Props = SearchDialogProps &
    EventProps<'SearchDialog'> &
    Omit<HTMLAttributes<HTMLDivElement>, keyof SearchDialogProps>;
  type Groups = readonly Partial<GivenGroup>[] | null;
  const namesIn = (groups: Groups = null, icons: readonly string[] | null = null) => [
    ...(groups ?? []).flatMap(({ items }) => (items ?? []).map(({ icon }) => icon)),
    ...(icons ?? []),
  ];
  const problemsOf = (props: SearchDialogProps): string[] => {
    const { groups, icons } = givenProps(searchDialog.props, props);
    return [
      ...searchDialogProblems(props),
      ...missingIcons(
        namesIn(groups, icons).map((icon) => ({ icon })),
        16,
      ),
    ];
  };

  const uid = $props.id();
  const props: Props = $props();
  const {
    label,
    fieldLabel,
    closeLabel,
    resultsLabel,
    count,
    emptyText,
    groups,
    filtersLabel,
    filters = [],
    hints = [],
    shortcut,
    controlKey,
    searchPage,
    slashKey,
    omitButton,
    loadingText,
    loading,
    remote,
    icons = [],
    ...attributes
  } = $derived(givenProps(searchDialog.props, checked('SearchDialog', props, problemsOf)));

  const key = $derived(searchShortcut(shortcut));
  const inputId = partId('search-dialog', 'field', uid);
  const listId = partId('search-dialog', 'results', uid);
  const isLoading = $derived(loading === true);
  const names = $derived([...new Set(namesIn(groups, icons).filter((name) => name !== undefined))]);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-search-dialog',
        'data-part': 'root',
        'data-ui-search-dialog': '',
        'data-shortcut': key,
        'data-slash-key': slashKey === true ? '' : undefined,
        'data-count': count,
        'data-empty-text': emptyText,
        'data-loading-text': loadingText,
        'data-loading': isLoading ? '' : undefined,
        'data-remote': remote === true ? '' : undefined,
      },
      attributes,
    ),
  );

  const setup = $derived(
    JSON.stringify([
      [key, controlKey, searchPage !== undefined, remote === true],
      [slashKey === true, omitButton === true],
      [count, emptyText, loadingText, filters],
    ]),
  );
  let element: HTMLElement | undefined = $state.raw();
  let applied = $state.raw(untrack(() => setup));
  $effect.pre(() => {
    const next = setup;
    const root = untrack(() => element);
    if (!root || next === untrack(() => applied)) return;
    const trigger = () => root.querySelector<HTMLElement>(':scope > button');
    const apply = () => {
      const held = hasFocus(trigger());
      applied = next;
      if (held) void tick().then(() => trigger()?.focus());
    };
    const dialog = root.querySelector('dialog');
    if (!dialog?.open) return apply();
    dialog.addEventListener('close', apply, { once: true });
    return () => dialog.removeEventListener('close', apply);
  });
  const source = $derived(props.groups);
  const content = $derived(JSON.stringify([groups, isLoading]));
  const first = untrack(() => {
    const isEmpty = isLoading || groups.every(({ items }) => items.length === 0);
    const text = isLoading ? loadingText : emptyText;
    return { groups, isEmpty, text, noMessage: !isEmpty || text === undefined };
  });
  let shown = untrack(() => ({ source, content }));

  const showNew = (dialog: HTMLElement): void => {
    if (source === shown.source && content === shown.content) return;
    shown = { source, content };
    untrack(() => {
      if (!isLoading) return searchWindow.showResults(dialog, groups);
      searchWindow.showMessage(dialog, loadingText ?? '');
      dialog.dataset.loading = '';
    });
  };
</script>

{#snippet capsOf(keys: readonly string[])}{#each keys as cap, i (i)}<kbd>
      {cap}
    </kbd>{/each}{/snippet}

<div
  {...root}
  bind:this={element}
  {@attach whileShown(searchWindow.bindSearchDialog, applied)}
  {@attach showNew}
>
  {#key applied}
    {#if searchPage !== undefined}<Link
        href={searchPage}
        {label}
      />{/if}{#if omitButton !== true}<Button {label} aria-haspopup="dialog" hidden>
        {@html filters16}{#snippet labelContent()}
          <span data-part="label">
            {label}
          </span>{#if key !== undefined && controlKey !== undefined}<span
              data-part="keys"
              aria-hidden="true"
            >
              <kbd data-ui-mac="true" hidden>⌘</kbd><kbd data-ui-mac="false">{controlKey}</kbd><kbd>
                {key.toUpperCase()}
              </kbd>
            </span>{/if}
        {/snippet}
      </Button>{/if}
  {/key}
  <dialog class="ui-dialog" data-part="window" aria-label={label}>
    <div data-part="head">
      <label data-part="field" for={inputId}>
        {@html filters16}<VisuallyHidden text={fieldLabel} /><input
          id={inputId}
          type="text"
          role="combobox"
          placeholder={fieldLabel}
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={first.isEmpty ? 'false' : 'true'}
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          enterkeyhint="go"
        />
      </label><Button label={closeLabel} value="dismiss" iconAlone>{@html dismiss16}</Button>
    </div>
    {#key applied}
      {#if filters.length > 0}<div
          data-part="filters"
          role="toolbar"
          aria-label={filtersLabel ?? label}
        >
          {#each filters as filter, i (filter.value)}<Button
              label={filter.label}
              variant="chip"
              value={filter.value}
              pressed={i === 0}
              tabindex={i === 0 ? 0 : -1}
            />{/each}
        </div>{/if}
    {/key}
    <p data-part="message" aria-hidden="true" hidden={first.noMessage}>{first.text}</p>
    <div
      id={listId}
      data-part="results"
      role="listbox"
      aria-label={resultsLabel}
      tabindex="-1"
      hidden={first.isEmpty}
    >
      {#each first.groups as group, i (i)}<div
          data-part="group"
          role="group"
          aria-label={group.label}
        >
          <span data-part="group-label" aria-hidden="true">
            {group.label}
          </span>{#each group.items as item, j (j)}<svelte:element
              this={item.href === undefined ? 'button' : 'a'}
              {...item.href === undefined
                ? { type: 'button', 'data-value': item.value ?? item.label }
                : { href: item.href }}
              data-part="result"
              data-filter={item.filter}
              role="option"
              aria-selected="false"
              tabindex="-1"
            >
              {#if item.icon !== undefined}{@html iconNamed(item.icon, 16)}{/if}<span
                data-part="words"
              >
                <span data-part="name">{item.label}</span>{#if item.context !== undefined}{' '}<span
                    data-part="divider"
                    aria-hidden="true"
                  >
                    ·
                  </span>{' '}<span data-part="context">{item.context}</span>{/if}
              </span>{#if item.endText !== undefined}{' '}<span data-part="end">
                  {item.endText}
                </span>{/if}
            </svelte:element>{/each}
        </div>{/each}
    </div>
    {#if hints.length > 0}<p data-part="hints">
        {#each hints as hint, i (i)}<span data-part="hint">
            {hint.label}{' '}<span data-part="keys">{@render capsOf(hint.keys)}</span>
          </span>{/each}
      </p>{/if}
    <p class="ui-visually-hidden" role="status"></p>
    <template>
      {#if names.length > 0}{#each names as name (name)}<span data-icon={name}>
            {@html iconNamed(name, 16)}
          </span>{/each}{/if}
    </template>
  </dialog>
</div>
