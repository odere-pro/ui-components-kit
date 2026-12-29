import '@odere-pro/ui-components-kit-css/components/part-end.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  partEnd,
  partEndProblems,
  rootAttributes,
  type PartEndProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { chevronLeft16, chevronRight16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import Link from '../Link/Link.tsx';

export type PartEndProps = Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>;

export default function PartEnd(props: PartEndProps) {
  const { label, previous, next, source, ...attributes } = givenProps(
    partEnd.props,
    checked('PartEnd', props, partEndProblems),
  );
  const own = { className: 'ui-part-end', 'data-part': 'root', 'aria-label': label };
  return (
    <nav {...rootAttributes(own, attributes)}>
      {previous && (
        <Link
          {...previous}
          data-part="previous"
          labelContent={
            <>
              <Icon svg={chevronLeft16} />
              {previous.label}
            </>
          }
        />
      )}
      {next && (
        <Link
          {...next}
          data-part="next"
          labelContent={
            <>
              {next.label}
              <Icon svg={chevronRight16} />
            </>
          }
        />
      )}
      {source && <Link {...source} external data-part="source" />}
    </nav>
  );
}
