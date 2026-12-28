<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/multi-select.css';
  import {
    formControlParts,
    multiSelect,
    multiSelectPanel,
    multiSelectProblems,
    multiSelectSummary,
    partId,
    type MultiSelectProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { chevronDown16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { listControl } from '../../form/controls.ts';
  import { filledBy } from '../../form/filled-by.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormControl from '../../form/FormControl.svelte';
  import { whileShown } from '../../while-shown.ts';
  import Checkbox from '../Checkbox/Checkbox.svelte';

  type Props = MultiSelectProps & Omit<HTMLAttributes<HTMLDivElement>, keyof MultiSelectProps>;

  const uid = $props.id();
  let {
    values: held = $bindable(),
    values: given,
    filledLabel = $bindable(),
    ...rest
  }: Props = $props();
  const filler = filledBy(
    () => filledLabel,
    (next) => (filledLabel = next),
  );
  const bound = twoWay(
    { given: () => given, held: () => held, write: (next) => (held = next) },
    listControl((root) => showSummary(root)),
  );
  const others = $derived(
    checked(
      'MultiSelect',
      { ...rest, values: given, filledLabel } as Props,
      multiSelectProblems,
    ) && {
      ...rest,
      filledLabel,
    },
  );
  const {
    label,
    name,
    options,
    noneLabel,
    countLabel,
    requiredMessage,
    help,
    message,
    invalidLabel,
    filledLabel: filled,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(multiSelect.props, others));
  const parts = $derived(
    formControlParts('multi-select', { help, message, invalidLabel, filledLabel: filled }, uid),
  );
  const summaryId = partId('multi-select', 'summary', uid);
  const panelId = partId('multi-select', 'panel', uid);
  const values = $derived(bound.start ?? []);
  const chosen = $derived(options.filter((option) => values.includes(option.value)));
  const summaryOf = (picked: typeof options) =>
    multiSelectSummary(
      picked.map((option) => option.label),
      { noneLabel, countLabel },
    );
  const summary = $derived(summaryOf(chosen));
  const demand = $derived(required === true ? (requiredMessage ?? '') : undefined);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-multi-select',
        'data-part': 'root',
        'data-ui-multi-select': '',
        'data-ui-none': noneLabel,
        'data-ui-count': countLabel,
        'data-ui-required': demand,
      },
      attributes,
    ),
  );

  const bind = (element: HTMLElement) => {
    const page = element.ownerDocument;
    const show = () => showSummary(element);
    const onReset = () => void requestAnimationFrame(show);
    const stop = multiSelectPanel.bindMultiSelect(element);
    element.addEventListener('change', show);
    page.addEventListener('reset', onReset);
    return () => {
      element.removeEventListener('change', show);
      page.removeEventListener('reset', onReset);
      stop();
    };
  };
  const showSummary = (element: HTMLElement) => {
    const control = element.querySelector<HTMLElement>('button[data-part="control"]');
    if (control) showValues(control);
  };
  const showValues = (control: HTMLElement) => {
    const boxes = [...(control.parentElement?.querySelectorAll('input') ?? [])];
    const ticked = values && options.filter((_, index) => boxes[index]?.checked);
    const shown = control.querySelector('[data-part="summary"]');
    const text = summaryOf(ticked);
    if (shown && shown.textContent !== text) shown.textContent = text;
    const missing = ticked.length === 0 ? demand : undefined;
    for (const [index, box] of boxes.entries()) {
      const asked = index === 0 ? missing : undefined;
      box.required = asked === '';
      box.setCustomValidity(asked ?? '');
    }
  };
</script>

<FormControl {root} {label} {parts} follow={bound.follow} {filler} behaviour={whileShown(bind)}>
  <button
    type="button"
    data-part="control"
    id={parts.controlId}
    popovertarget={panelId}
    disabled={disabled === true}
    data-invalid={parts.message === undefined ? undefined : ''}
    aria-labelledby={`${parts.labelId} ${summaryId}`}
    aria-describedby={parts.describedBy}
    aria-controls={panelId}
    {@attach showValues}
  >
    <span data-part="summary" id={summaryId}>{summary}</span>
  </button><span data-part="chevron">{@html chevronDown16}</span>
  <div
    data-part="panel"
    id={panelId}
    role="group"
    popover="auto"
    tabindex="-1"
    aria-labelledby={parts.labelId}
    aria-describedby={parts.describedBy}
  >
    {#each options as option (option.value)}
      <Checkbox
        {name}
        value={option.value}
        label={option.label}
        checked={values.includes(option.value)}
        disabled={disabled === true}
      />
    {/each}
  </div>
</FormControl>
