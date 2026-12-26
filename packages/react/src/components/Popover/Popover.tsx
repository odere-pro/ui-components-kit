'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/popover.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  partId,
  popover,
  popoverPanel,
  popoverProblems,
  rootAttributes,
  type PopoverProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & { children?: ReactNode; icon?: ReactNode };
export type PopoverProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function Popover({ children, icon, ref: page, ...props }: PopoverProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  useShown(root, popoverPanel.bindPopover);
  const { label, iconAlone, ...attributes } = givenProps(
    popover.props,
    checked('Popover', props, popoverProblems),
  );
  const triggerId = partId('popover', 'trigger', uid);
  const panelId = partId('popover', 'panel', uid);
  const own = { className: 'ui-popover', 'data-part': 'root', 'data-ui-popover': '' };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <Button
        id={triggerId}
        label={label}
        iconAlone={iconAlone === true}
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls={panelId}
        hidden
      >
        {icon}
      </Button>
      <div
        id={panelId}
        data-part="panel"
        role="dialog"
        popover="manual"
        tabIndex={-1}
        aria-labelledby={triggerId}
      >
        {children}
      </div>
    </div>
  );
}
