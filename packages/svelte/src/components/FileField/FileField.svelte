<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/file-field.css';
  import {
    fileChoice,
    fileField,
    fileFieldProblems,
    formControlParts,
    type FileFieldProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import FormControl from '../../form/FormControl.svelte';

  type Own = FileFieldProps & EventProps<'FileField'>;
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const props: Props = $props();
  const {
    label,
    name,
    accept,
    multiple,
    dropLabel,
    help,
    message,
    invalidLabel,
    required,
    disabled,
    ...attributes
  } = $derived(givenProps(fileField.props, checked('FileField', props, fileFieldProblems)));
  const parts = $derived(formControlParts('file-field', { help, message, invalidLabel }, uid));
  const root = $derived(
    rootAttributes(
      { class: 'ui-file-field', 'data-part': 'root', 'data-ui-file-field': '' },
      attributes,
    ),
  );
</script>

<FormControl
  {root}
  {label}
  {parts}
  behaviour={whileShown(fileChoice.bindFileChoice, [dropLabel === undefined])}
>
  <input
    data-part="control"
    id={parts.controlId}
    type="file"
    {name}
    {accept}
    multiple={multiple === true}
    required={required === true}
    disabled={disabled === true}
    aria-invalid={parts.message === undefined ? undefined : 'true'}
    aria-describedby={parts.describedBy}
  />{#if dropLabel !== undefined}<p data-part="drop" hidden>{dropLabel}</p>{/if}
</FormControl>
