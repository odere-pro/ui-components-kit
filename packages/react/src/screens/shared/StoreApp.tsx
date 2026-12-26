'use client';

import '../../compositions/shared/example.css';
import './store-app.css';
import type { ReactNode } from 'react';
import AppNav from '../../components/AppNav/AppNav.tsx';
import Frame from '../../components/Frame/Frame.tsx';
import PageTitle from '../../components/PageTitle/PageTitle.tsx';
import type { Bind } from '../../compositions/shared/bind-example.ts';
import { useRoot, useShown } from '../../use-root.ts';
import { pagesFor, type Screen } from './app.ts';

type Props = {
  name: string;
  current: Screen;
  title: string;
  lead: string;
  bind: Bind;
  children: ReactNode;
  overlays?: ReactNode;
};

export default function StoreApp({ name, current, title, lead, bind, children, overlays }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bind);
  return (
    <div ref={ref} data-example={name}>
      <Frame
        leftLabel="Navigation"
        skipLabel="Skip to the content"
        left={
          <AppNav
            label="Pages"
            appName="Store orders"
            menuLabel="List of pages"
            items={pagesFor(current)}
          />
        }
        header={<PageTitle title={title} lead={lead} />}
      >
        <div className="store-app">{children}</div>
      </Frame>
      {overlays}
    </div>
  );
}
