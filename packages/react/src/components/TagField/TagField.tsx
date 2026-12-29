'use client';

import '@odere-pro/ui-components-kit-css/components/tag-field.css';
import { useCallback, useId, useLayoutEffect, useState, type ComponentProps } from 'react';
import { flushSync } from 'react-dom';
import {
  entriesText,
  entryList,
  entryText,
  formControlParts,
  givenProps,
  partId,
  rootAttributes,
  tagField,
  tagFieldEvents,
  tagFieldProblems,
  type TagFieldProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import FormControl from '../../form/FormControl.tsx';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'TagField'>;
export type TagFieldProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const useEntries = (values: readonly string[]) => {
  const given = JSON.stringify(values);
  const [held, setHeld] = useState({ given, entries: [...values] });
  if (held.given !== given) setHeld({ given, entries: [...values] });
  const showEntries = useCallback(
    (next: string[]) => flushSync(() => setHeld((last) => ({ ...last, entries: next }))),
    [],
  );
  return { entries: held.given === given ? held.entries : values, showEntries };
};

export default function TagField({ ref: page, ...props }: TagFieldProps) {
  const uid = useId();
  const { root, ref } = useRoot<HTMLDivElement>(page);
  const { listeners, others } = takeEvents(tagFieldEvents, props);
  const {
    label,
    name,
    addLabel,
    removeLabel,
    addedText,
    removedText,
    knownText,
    values = [],
    suggestions,
    emptyLabel,
    countLabel,
    help,
    message,
    invalidLabel,
    required,
    disabled,
    ...attributes
  } = givenProps(tagField.props, checked('TagField', others, tagFieldProblems));
  const { entries, showEntries } = useEntries(values);
  const parts = formControlParts('tag-field', { help, message, invalidLabel }, uid);
  const sourceId = partId('tag-field', 'source', uid);
  const isDisabled = disabled === true;
  const bind = useCallback(
    (element: HTMLElement) => entryList.bindEntryList(element, showEntries),
    [showEntries],
  );
  useEvents(root, listeners);
  useShown(
    root,
    bind,
    JSON.stringify([name, required === true, countLabel, suggestions === undefined]),
  );
  useLayoutEffect(() => {
    if (root.current) entryList.keepNames(root.current);
  });
  const own = {
    className: 'ui-autocomplete ui-tag-field',
    'data-part': 'root',
    'data-ui-tag-field': '',
    'data-name': name,
    'data-required': required === true ? '' : undefined,
    'data-remove': removeLabel,
    'data-added': addedText,
    'data-removed': removedText,
    'data-known': knownText,
    'data-ui-count': countLabel,
  };
  return (
    <FormControl
      root={rootAttributes(own, attributes)}
      ref={ref}
      label={label}
      parts={parts}
      messages={<p className="ui-visually-hidden" role="status" data-part="status" />}
      after={
        <ul role="list" data-part="entries" aria-labelledby={parts.labelId} hidden>
          {entries.map((text) => (
            <li key={text} data-part="entry">
              <Button
                label={text}
                variant="chip"
                aria-label={entryText(removeLabel, text)}
                disabled={isDisabled}
              >
                <Icon svg={dismiss16} />
              </Button>
              <input type="hidden" value={text} disabled={isDisabled} />
            </li>
          ))}
        </ul>
      }
    >
      <input
        data-part="control"
        id={parts.controlId}
        type="text"
        name={name}
        defaultValue={entriesText(values)}
        list={suggestions === undefined ? undefined : sourceId}
        required={required === true}
        disabled={isDisabled}
        aria-invalid={parts.message === undefined ? undefined : 'true'}
        aria-describedby={parts.describedBy}
      />
      <Button label={addLabel} data-part="add" disabled={isDisabled} hidden />
      {suggestions !== undefined && (
        <>
          <datalist id={sourceId}>
            {suggestions.map((text) => (
              <option key={text} value={text} />
            ))}
          </datalist>
          <div data-part="panel" popover="manual">
            <div
              data-part="list"
              id={partId('tag-field', 'list', uid)}
              role="listbox"
              aria-labelledby={parts.labelId}
            />
            <p data-part="empty" hidden>
              {emptyLabel}
            </p>
          </div>
        </>
      )}
    </FormControl>
  );
}
