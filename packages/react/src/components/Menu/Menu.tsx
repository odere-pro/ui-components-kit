'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/menu.css';
import { Fragment, useId, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  menu,
  menuEvents,
  menuList,
  menuProblems,
  partId,
  rootAttributes,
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
        {items.map((item, i) => (
          <Fragment key={item.value}>
            {item.divider === true && i > 0 && <div role="separator" data-part="divider" />}
            <button
              type="button"
              data-part="entry"
              role="menuitem"
              tabIndex={-1}
              data-value={item.value}
              aria-current={item.current === true ? 'true' : undefined}
              aria-disabled={item.disabled === true ? 'true' : undefined}
            >
              <EntryIcon name={item.icon} />
              <span>{item.label}</span>
              {item.current === true && (
                <span data-part="check">
                  <Icon svg={checkmark16} />
                </span>
              )}
            </button>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function EntryIcon({ name }: { name: string | undefined }) {
  const svg = name === undefined ? undefined : iconNamed(name, 16);
  return svg === undefined ? null : <Icon svg={svg} />;
}
