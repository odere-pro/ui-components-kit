'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/dialog.css';
import '@odere-pro/ui-components-kit-css/components/menu.css';
import '@odere-pro/ui-components-kit-css/components/search-dialog.css';
import { Fragment, useId, useState, type ComponentProps } from 'react';
import {
  givenProps,
  cutNote,
  partId,
  rootAttributes,
  searchDialog,
  searchDialogEvents,
  searchDialogProblems,
  searchShortcut,
  type GivenGroup,
  type SearchDialogProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { dismiss16, filters16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { iconNamed, missingIcons } from '../../icon-named.ts';
import { useRoot } from '../../use-root.ts';
import Button from '../Button/Button.tsx';
import Link from '../Link/Link.tsx';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';
import EndRow from './parts/EndRow.tsx';
import SearchResults from './parts/SearchResults.tsx';
import { useSearchWindow } from './use-search-window.ts';

type Own = ContractProps & EventProps<'SearchDialog'>;
export type SearchDialogProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

type Groups = readonly Partial<GivenGroup>[] | null;

const namesIn = (groups: Groups = null, icons: readonly string[] | null = null) => [
  ...(groups ?? []).flatMap(({ items }) => (items ?? []).map(({ icon }) => icon)),
  ...(icons ?? []),
  ...(groups ?? []).flatMap(({ items }) =>
    (items ?? []).flatMap(({ actions }) => (actions ?? []).map(({ icon }) => icon)),
  ),
];

const problemsOf = (given: ContractProps): string[] => {
  const { groups, icons } = givenProps(searchDialog.props, given);
  const items = namesIn(groups, icons).map((icon) => ({ icon }));
  return [...searchDialogProblems(given), ...missingIcons(items, 16)];
};

const drawingsOf = (names: readonly (string | undefined)[]): string =>
  [...new Set(names)]
    .flatMap((name) => {
      const svg = name === undefined ? undefined : iconNamed(name, 16);
      return svg === undefined ? [] : [`<span data-icon="${String(name)}">${svg}</span>`];
    })
    .join('');

export default function SearchDialog({ ref: page, ...props }: SearchDialogProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(searchDialogEvents, props);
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
    filterKeys,
    markFirst,
    actionsLabel,
    composeLabel,
    altKey,
    cutText,
    total,
    ...attributes
  } = givenProps(searchDialog.props, checked('SearchDialog', others, problemsOf));
  const key = searchShortcut(shortcut);
  const isLoading = loading === true;
  const [first] = useState(() => {
    const isEmpty = isLoading || groups.every(({ items }) => items.length === 0);
    const text = isLoading ? loadingText : emptyText;
    const hasMenu = actionsLabel !== undefined;
    const noMessage = !isEmpty || text === undefined;
    const given = isEmpty ? 0 : groups.flatMap(({ items }) => items).length;
    const cut = cutNote(cutText, given, total);
    return { groups, isEmpty, text, noMessage, hasMenu, hasEnter: markFirst === true, cut };
  });
  useEvents(root, listeners);
  const applied = useSearchWindow(root, {
    setup: JSON.stringify([
      [actionsLabel !== undefined, markFirst === true],
      [filterKeys === true, actionsLabel, composeLabel, altKey],
      [key, controlKey, searchPage !== undefined, remote === true],
      [slashKey === true, omitButton === true],
      [count, emptyText, loadingText, filters, cutText],
    ]),
    source: others.groups,
    groups,
    isLoading,
    loadingText,
    total,
  });
  const inputId = partId('search-dialog', 'field', uid);
  const listId = partId('search-dialog', 'results', uid);
  const endId = partId('search-dialog', 'end-row', uid);
  const drawn = [
    ...namesIn(groups, icons),
    actionsLabel === undefined ? undefined : 'more_horizontal',
  ];
  const own = {
    className: 'ui-search-dialog',
    'data-part': 'root',
    'data-ui-search-dialog': '',
    'data-shortcut': key,
    'data-slash-key': slashKey === true ? '' : undefined,
    'data-count': count,
    'data-empty-text': emptyText,
    'data-loading-text': loadingText,
    'data-cut-text': cutText,
    'data-total': total,
    'data-loading': isLoading ? '' : undefined,
    'data-remote': remote === true ? '' : undefined,
    'data-filter-keys': filterKeys === true ? '' : undefined,
    'data-mark-first': markFirst === true ? '' : undefined,
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <Fragment key={applied}>
        {searchPage !== undefined && <Link href={searchPage} label={label} />}
        {omitButton !== true && (
          <Button
            label={label}
            aria-haspopup="dialog"
            hidden
            labelContent={
              <>
                <span data-part="label">{label}</span>
                {key !== undefined && controlKey !== undefined && (
                  <span data-part="keys" aria-hidden="true">
                    <kbd data-ui-mac="true" hidden>
                      ⌘
                    </kbd>
                    <kbd data-ui-mac="false">{controlKey}</kbd>
                    <kbd>{key.toUpperCase()}</kbd>
                  </span>
                )}
              </>
            }
          >
            <Icon svg={filters16} />
          </Button>
        )}
      </Fragment>
      <dialog className="ui-dialog" data-part="window" aria-label={label}>
        <div data-part="head">
          <label data-part="field" htmlFor={inputId}>
            <Icon svg={filters16} />
            <VisuallyHidden text={fieldLabel} />
            <input
              id={inputId}
              type="text"
              role="combobox"
              placeholder={fieldLabel}
              aria-autocomplete="list"
              aria-controls={listId}
              aria-expanded={first.isEmpty ? 'false' : 'true'}
              aria-describedby={composeLabel === undefined ? undefined : endId}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              enterKeyHint="go"
            />
          </label>
          <Button label={closeLabel} value="dismiss" iconAlone>
            <Icon svg={dismiss16} />
          </Button>
        </div>
        <Fragment key={applied}>
          {filters.length > 0 && (
            <div data-part="filters" role="toolbar" aria-label={filtersLabel ?? label}>
              {filters.map((filter, i) => (
                <Button
                  key={filter.value}
                  label={filter.label}
                  variant="chip"
                  value={filter.value}
                  pressed={i === 0}
                  tabIndex={i === 0 ? 0 : -1}
                />
              ))}
            </div>
          )}
        </Fragment>
        <SearchResults listId={listId} label={resultsLabel} first={first} />
        <EndRow
          key={`end ${applied}`}
          id={endId}
          menuId={partId('search-dialog', 'actions', uid)}
          hints={hints}
          actionsLabel={actionsLabel}
          composeLabel={composeLabel}
          altKey={altKey}
        />
        <p className="ui-visually-hidden" role="status" />
        <template dangerouslySetInnerHTML={{ __html: drawingsOf(drawn) }} />
      </dialog>
    </div>
  );
}
