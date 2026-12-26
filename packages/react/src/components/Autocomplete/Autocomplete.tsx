'use client';

import '@odere-pro/ui-components-kit-css/components/autocomplete.css';
import { useCallback, useId, type ComponentProps } from 'react';
import {
  autocomplete as autocompleteContract,
  autocompleteList,
  autocompleteProblems,
  formControlParts,
  givenProps,
  partId,
  rootAttributes,
  type AutocompleteProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { textControl } from '../../form/controls.ts';
import FormControl from '../../form/FormControl.tsx';
import FormMessage from '../../form/FormMessage.tsx';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & {
  defaultValue?: string | undefined;
  onChange?: OnChange<string> | undefined;
};
export type AutocompleteProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function Autocomplete({
  value,
  defaultValue,
  onChange,
  autocomplete: asked,
  ref: page,
  ...props
}: AutocompleteProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const autocomplete = typeof asked === 'string' && asked.trim() ? asked : undefined;
  checked(
    'Autocomplete',
    { ...props, autocomplete: asked, value: value ?? defaultValue },
    autocompleteProblems,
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
    required,
    disabled,
    ...attributes
  } = givenProps(autocompleteContract.props, props);
  const unknownText = optionsOnly === true ? (unknownMessage ?? emptyLabel) : undefined;
  const bind = useCallback(
    (element: HTMLElement) => {
      const input = element.querySelector('input');
      if (autocomplete === undefined) input?.removeAttribute('autocomplete');
      else input?.setAttribute('autocomplete', autocomplete);
      return autocompleteList.bindAutocomplete(element);
    },
    [autocomplete],
  );
  useShown(root, bind, JSON.stringify([countLabel, unknownText]));
  const start = useFormValue(root, { value, defaultValue, onChange }, textControl);
  const parts = formControlParts('autocomplete', { help, message, invalidLabel }, uid);
  const sourceId = partId('autocomplete', 'source', uid);
  return (
    <FormControl
      root={rootAttributes(
        {
          className: 'ui-autocomplete',
          'data-part': 'root',
          'data-ui-autocomplete': '',
          'data-ui-count': countLabel,
          'data-ui-unknown': unknownText,
        },
        attributes,
      )}
      ref={ref}
      label={label}
      parts={parts}
      messages={
        <>
          <div className="ui-visually-hidden" role="status" />
          {unknownText !== undefined && (
            <FormMessage
              id={partId('autocomplete', 'unknown', uid)}
              word={invalidLabel}
              text={unknownText}
              unknown
            />
          )}
        </>
      }
    >
      <input
        data-part="control"
        id={parts.controlId}
        type="text"
        name={name}
        defaultValue={start}
        list={sourceId}
        autoComplete={autocomplete}
        required={required === true}
        disabled={disabled === true}
        aria-invalid={parts.message === undefined ? undefined : 'true'}
        aria-describedby={parts.describedBy}
      />
      <datalist id={sourceId}>
        {options.map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>
      <div data-part="panel" popover="manual">
        <div
          data-part="list"
          id={partId('autocomplete', 'list', uid)}
          role="listbox"
          aria-labelledby={parts.labelId}
        />
        <p data-part="empty" hidden>
          {emptyLabel}
        </p>
      </div>
    </FormControl>
  );
}
