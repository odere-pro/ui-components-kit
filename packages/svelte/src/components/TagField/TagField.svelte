<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/tag-field.css';
  import {
    entriesText,
    entryList,
    entryText,
    formControlParts,
    partId,
    tagField,
    tagFieldProblems,
    type TagFieldProps,
  } from '@odere-pro/ui-components-kit-core';
  import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import { flushSync, untrack } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import FormControl from '../../form/FormControl.svelte';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = TagFieldProps & EventProps<'TagField'>;
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { ...props }: Props = $props();
  const {
    label,
    name,
    addLabel,
    removeLabel,
    addedText,
    removedText,
    knownText,
    values,
    suggestions,
    emptyLabel,
    countLabel,
    help,
    message,
    invalidLabel,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(tagField.props, checked('TagField', props, tagFieldProblems)));
  const given = $derived(JSON.stringify(values ?? []));
  let entries = $derived(JSON.parse(given) as string[]);
  const start = untrack(() => entriesText(entries));
  const parts = $derived(formControlParts('tag-field', { help, message, invalidLabel }, uid));
  const sourceId = partId('tag-field', 'source', uid);
  const listId = partId('tag-field', 'list', uid);
  const isDisabled = $derived(disabled === true);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-autocomplete ui-tag-field',
        'data-part': 'root',
        'data-ui-tag-field': '',
        'data-name': name,
        'data-required': required === true ? '' : undefined,
        'data-remove': removeLabel,
        'data-added': addedText,
        'data-removed': removedText,
        'data-known': knownText,
        'data-ui-count': countLabel,
      },
      attributes,
    ),
  );
  const bind = (element: HTMLElement) =>
    entryList.bindEntryList(element, (next) => {
      entries = next;
      flushSync();
    });
</script>

<FormControl
  {root}
  {label}
  {parts}
  behaviour={whileShown(bind, [name, required, countLabel, suggestions === undefined])}
>
  <input
    data-part="control"
    id={parts.controlId}
    type="text"
    {name}
    defaultValue={start}
    list={suggestions === undefined ? undefined : sourceId}
    required={required === true}
    disabled={isDisabled}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
  /><Button label={addLabel} data-part="add" disabled={isDisabled} hidden />
  {#if suggestions !== undefined}<datalist id={sourceId}>
      {#each suggestions as text (text)}<option value={text}></option>{/each}
    </datalist>
    <div data-part="panel" popover="manual">
      <div data-part="list" id={listId} role="listbox" aria-labelledby={parts.labelId}></div>
      <p data-part="empty" hidden>{emptyLabel}</p>
    </div>{/if}
  {#snippet messages()}
    <p class="ui-visually-hidden" role="status" data-part="status"></p>
  {/snippet}
  {#snippet after()}
    <ul role="list" data-part="entries" aria-labelledby={parts.labelId} hidden>
      {#each entries as text (text)}<li data-part="entry">
          <Button
            label={text}
            variant="chip"
            aria-label={entryText(removeLabel, text)}
            disabled={isDisabled}
          >
            {@html dismiss16}
          </Button><input type="hidden" value={text} disabled={isDisabled} />
        </li>{/each}
    </ul>
  {/snippet}
</FormControl>
