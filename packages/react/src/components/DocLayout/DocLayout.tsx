import '@odere-pro/ui-components-kit-css/components/doc-layout.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  docLayout,
  docLayoutProblems,
  givenProps,
  type DocLayoutProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Frame from '../Frame/Frame.tsx';
import Kicker from '../Kicker/Kicker.tsx';

type Own = ContractProps & {
  children?: ReactNode;
  top?: ReactNode;
  left?: ReactNode;
  right?: ReactNode;
};
export type DocLayoutProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function DocLayout({ children, top, left, right, ...props }: DocLayoutProps) {
  const { title, kicker, ...frame } = givenProps(
    docLayout.props,
    checked('DocLayout', props, docLayoutProblems),
  );
  return (
    <Frame {...frame} top={top} left={left} right={right}>
      <article className="ui-doc-layout">
        {kicker !== undefined && <Kicker text={kicker} />}
        <h1>{title}</h1>
        {children}
      </article>
    </Frame>
  );
}
