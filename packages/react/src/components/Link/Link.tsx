import '@odere-pro/ui-components-kit-css/components/link.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  givenProps,
  link,
  linkProblems,
  rootAttributes,
  type LinkProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { open16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

type Own = ContractProps & { labelContent?: ReactNode };
export type LinkProps = Own & Omit<ComponentProps<'a'>, keyof Own | 'children'>;

export default function Link({ labelContent, ...props }: LinkProps) {
  const { href, label, current, external, externalHint, ...attributes } = givenProps(
    link.props,
    checked('Link', props, linkProblems),
  );
  const outside = external === true;
  const root = rootAttributes(
    {
      className: 'ui-link',
      href,
      'aria-current': current === true ? 'page' : undefined,
      target: outside ? '_blank' : undefined,
      rel: outside ? 'noopener' : undefined,
    },
    attributes,
  );
  return (
    <a {...root}>
      {hasContent(labelContent) ? labelContent : label}
      {outside && <Icon svg={open16} />}
      {outside && externalHint !== undefined && <VisuallyHidden text={` ${externalHint}`} />}
    </a>
  );
}
