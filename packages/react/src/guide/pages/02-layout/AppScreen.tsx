'use client';

import './screens.css';
import { add16, arrowDownload16 } from '@odere-pro/ui-components-kit-icons';
import AppNav from '../../../components/AppNav/AppNav.tsx';
import Button from '../../../components/Button/Button.tsx';
import DataTable from '../../../components/DataTable/DataTable.tsx';
import ErrorNote from '../../../components/ErrorNote/ErrorNote.tsx';
import Frame from '../../../components/Frame/Frame.tsx';
import Kicker from '../../../components/Kicker/Kicker.tsx';
import PageTitle from '../../../components/PageTitle/PageTitle.tsx';
import StatTiles from '../../../components/StatTiles/StatTiles.tsx';
import { bindApp } from './app-view.ts';
import AppWork from './AppWork.tsx';
import { note, pages, sessionStates, sessionsOf, tiles, views } from './app-data.ts';
import Icon from '../../../Icon.tsx';
import { useRoot, useShown } from '../../../use-root.ts';

export default function AppScreen() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindApp);
  return (
    <div data-guide-app="works" ref={ref}>
      <Frame
        leftLabel="Navigation"
        left={
          <AppNav label="Pages" appName="Design library" menuLabel="List of pages" items={pages} />
        }
        header={
          <PageTitle title="Agent runs" lead="Four agents ran this week. One is on the docs now." />
        }
      >
        <div className="screen-content">
          <div className="screen-actions">
            <Button label="New run">
              <Icon svg={add16} />
            </Button>
            <Button label="Export">
              <Icon svg={arrowDownload16} />
            </Button>
          </div>
          <StatTiles tiles={tiles} />
          <div className="screen-block">
            <Kicker text="Sessions" />
            {views.map((view) => (
              <div key={view} data-when={view} hidden={view !== 'works'}>
                <DataTable
                  caption="Sessions"
                  csv={sessionsOf(view)}
                  agentStates={sessionStates}
                  columns={{ Age: 'number' }}
                  captionHidden
                />
              </div>
            ))}
          </div>
          <ErrorNote {...note} />
          <AppWork />
        </div>
      </Frame>
    </div>
  );
}
