'use client';

import '@odere-pro/ui-components-kit-css/theme.css';
import './example.css';
import type { ReactNode } from 'react';
import { useRoot, useShown } from '../../use-root.ts';
import type { Bind } from './bind-example.ts';

type Props = {
  name: string;
  bind?: Bind;
  children: ReactNode;
  bar?: ReactNode;
  overlays?: ReactNode;
};

const nothing: Bind = () => () => undefined;

export default function Example({ name, bind = nothing, children, bar, overlays }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bind);
  return (
    <div data-example={name} ref={ref}>
      {bar}
      <main className="example">{children}</main>
      {overlays}
    </div>
  );
}
