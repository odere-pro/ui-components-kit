<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/autocomplete.css';
  import {
    autocomplete as autocompleteContract,
    autocompleteList,
    autocompleteProblems,
    formControlParts,
    partId,
    type AutocompleteProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { textControl } from '../../form/controls.ts';
  import { filledBy } from '../../form/filled-by.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormControl from '../../form/FormControl.svelte';
  import FormMessage from '../../form/FormMessage.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { keepUnknown } from './keep-unknown.ts';

  type Props = AutocompleteProps & Omit<HTMLAttributes<HTMLDivElement>, keyof AutocompleteProps>;

  const isOnServer = typeof document === 'undefined';
  const uid = $props.id();
  let {
    value: held = $bindable(),
    value: given,
    filledLabel = $bindable(),
    ...rest
  }: Props = $props();
  const filler = filledBy(
    () => filledLabel,
    (next) => (filledLabel = next),
  );
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    {
      ...textControl,
      show: (root, next) => {
        textControl.show(root, next);
        keepUnknown(root, options);
      },
    },
  );
  const others = $derived(
    checked(
      'Autocomplete',
      { ...rest, value: given, filledLabel } as Props,
      autocompleteProblems,
    ) && {
      ...rest,
      filledLabel,
    },
  );
  const {
    label,
    name,
    options,
    emptyLabel,
    countLabel,
    optionsOnly,
    unknownMessage,
    help,
    message,
    invalidLabel,
    filledLabel: filled,
    autocomplete,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(autocompleteContract.props, others));
  const parts = $derived(
    formControlParts('autocomplete', { help, message, invalidLabel, filledLabel: filled }, uid),
  );
  const sourceId = partId('autocomplete', 'source', uid);
  const listId = partId('autocomplete', 'list', uid);
  const unknownText = $derived(optionsOnly === true ? (unknownMessage ?? emptyLabel) : undefined);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-autocomplete',
        'data-part': 'root',
        'data-ui-autocomplete': '',
        'data-ui-count': countLabel,
        'data-ui-unknown': unknownText,
      },
      attributes,
    ),
  );

  const settle = $derived.by(() => {
    const known = [...options];
    return parts && ((element: HTMLElement) => keepUnknown(element, known));
  });
  const bind = (element: HTMLElement) => {
    const input = element.querySelector('input');
    if (autocomplete === undefined) input?.removeAttribute('autocomplete');
    else input?.setAttribute('autocomplete', autocomplete);
    return autocompleteList.bindAutocomplete(element);
  };
</script>

<FormControl
  {root}
  {label}
  {parts}
  follow={bound.follow}
  {filler}
  {settle}
  behaviour={whileShown(bind, [countLabel, unknownText, autocomplete])}
>
  <input
    data-part="control"
    id={parts.controlId}
    type="text"
    {name}
    defaultValue={bound.start ?? (isOnServer ? undefined : '')}
    list={sourceId}
    autocomplete={autocomplete as HTMLInputAttributes['autocomplete']}
    required={required === true}
    disabled={disabled === true}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
  />
  <datalist id={sourceId}>
    {#each options as option (option)}<option value={option}></option>{/each}
  </datalist>
  <div data-part="panel" popover="manual">
    <div data-part="list" id={listId} role="listbox" aria-labelledby={parts.labelId}></div>
    <p data-part="empty" hidden>{emptyLabel}</p>
  </div>
  {#snippet messages()}
    <div class="ui-visually-hidden" role="status"></div>
    {#if unknownText !== undefined}<FormMessage
        id={partId('autocomplete', 'unknown', uid)}
        word={invalidLabel}
        text={unknownText}
        unknown
      />{/if}
  {/snippet}
</FormControl>
