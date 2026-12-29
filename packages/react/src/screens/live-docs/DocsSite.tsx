'use client';

import '../../compositions/shared/content.css';
import '../../compositions/shared/example.css';
import './live-docs.css';
import type { ReactNode } from 'react';
import Button from '../../components/Button/Button.tsx';
import Frame from '../../components/Frame/Frame.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import ModeSwitch from '../../components/ModeSwitch/ModeSwitch.tsx';
import PageFoot from '../../components/PageFoot/PageFoot.tsx';
import SearchDialog from '../../components/SearchDialog/SearchDialog.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import { bindLiveDocs } from './live-docs.ts';
import { pageFoot, searchFor, searchId } from './page.ts';

type Props = {
  isHome: boolean;
  nav: ReactNode;
  children: ReactNode;
  outline: ReactNode;
  foot?: ReactNode;
  header?: ReactNode;
};

const opener = { 'data-ui-search-open': searchId, 'aria-haspopup': 'dialog' } as const;

export default function DocsSite({ isHome, nav, children, outline, foot, header }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindLiveDocs);
  const left = (
    <div className="live-docs-side">
      <Kicker text="Store orders docs" className="live-docs-name" />
      <Button label="Search" className="live-docs-search" {...opener} />
      {nav}
      <div className="live-docs-foot">
        {foot}
        <ModeSwitch label="Dark mode" />
      </div>
    </div>
  );
  return (
    <div data-example="live-docs" ref={ref}>
      <Frame
        leftLabel="Site"
        rightLabel="On this page"
        skipLabel="Skip to the content"
        sideControls
        rightWideOnly
        left={left}
        header={header}
        right={outline}
      >
        <div className="live-docs">
          <Button label="Search the docs" className="live-docs-search-again" {...opener} />
          <SearchDialog id={searchId} {...searchFor(isHome)} />
          {children}
          <PageFoot {...pageFoot} />
        </div>
      </Frame>
    </div>
  );
}
