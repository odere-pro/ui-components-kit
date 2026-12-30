'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/menu.css';
import { Fragment, useId, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  menu,
  menuEvents,
  menuList,
  menuParts,
  menuProblems,
  partId,
  rootAttributes,
  type MenuEntry,
  type MenuProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { iconNamed, missingIcons } from '../../icon-named.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'Menu'> & { icon?: ReactNode };
export type MenuProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const problemsOf = (given: ContractProps): string[] => [
  ...menuProblems(given),
  ...missingIcons(givenProps(menu.props, given).items ?? [], 16),
];

export default function Menu({ icon, ref: page, ...props }: MenuProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(menuEvents, props);
  const { label, items, iconAlone, ...attributes } = givenProps(
    menu.props,
    checked('Menu', others, problemsOf),
  );
  useEvents(root, listeners);
  useShown(root, menuList.bindMenu);
  const triggerId = partId('menu', 'trigger', uid);
  const listId = partId('menu', 'list', uid);
  const own = { className: 'ui-menu', 'data-part': 'root', 'data-ui-menu': '' };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <Button
        id={triggerId}
        label={label}
        iconAlone={iconAlone === true}
        aria-haspopup="menu"
        aria-expanded="false"
        aria-controls={listId}
        hidden
      >
        {icon}
      </Button>
      <div id={listId} data-part="list" role="menu" popover="manual" aria-labelledby={triggerId}>
        {menuParts(items).map(({ set, hasLine, entries }) => (
          <Fragment key={entries[0]?.value}>
            {hasLine && <div role="separator" data-part="divider" />}
            {set === undefined ? (
              <Entries entries={entries} />
            ) : (
              <div role="group" data-part="set" aria-label={set}>
                <Entries entries={entries} />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function Entries({ entries }: { entries: readonly MenuEntry[] }) {
  return entries.map((entry) => (
    <button key={entry.value} type="button" data-part="entry" tabIndex={-1} {...entry.attributes}>
      <EntryIcon name={entry.icon} />
      <span>{entry.label}</span>
      {entry.isCurrent && (
        <span data-part="check">
          <Icon svg={checkmark16} />
        </span>
      )}
    </button>
  ));
}

function EntryIcon({ name }: { name: string | undefined }) {
  const svg = name === undefined ? undefined : iconNamed(name, 16);
  return svg === undefined ? null : <Icon svg={svg} />;
}
