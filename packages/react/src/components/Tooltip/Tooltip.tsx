'use client';

import '@odere-pro/ui-components-kit-css/components/tooltip.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  partId,
  rootAttributes,
  tooltipProblems,
  type TooltipProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import { bindToControl } from './bind-to-control.ts';

type Own = ContractProps & { children?: ReactNode };
export type TooltipProps = Own & Omit<ComponentProps<'span'>, keyof Own>;

export default function Tooltip({ children, ref: page, ...props }: TooltipProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  useShown(root, bindToControl);
  const { text, ...attributes } = checked('Tooltip', props, tooltipProblems);
  const own = { className: 'ui-tooltip', 'data-part': 'root', 'data-ui-tooltip': '' };
  return (
    <span {...rootAttributes(own, attributes)} ref={ref}>
      {children}
      <span id={partId('tooltip', 'text', uid)} data-part="text" role="tooltip" popover="manual">
        {text}
      </span>
    </span>
  );
}
