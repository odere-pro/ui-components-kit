'use client';

import './overview.css';
import { bot16 } from '@odere-pro/ui-components-kit-icons';
import BulletChart from '../../components/BulletChart/BulletChart.tsx';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import EmptyState from '../../components/EmptyState/EmptyState.tsx';
import ErrorNote from '../../components/ErrorNote/ErrorNote.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import LineChart from '../../components/LineChart/LineChart.tsx';
import Link from '../../components/Link/Link.tsx';
import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import Section from '../../components/Section/Section.tsx';
import Select from '../../components/Select/Select.tsx';
import StatTiles from '../../components/StatTiles/StatTiles.tsx';
import Table from '../../components/Table/Table.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import { answerAfter } from '../../compositions/shared/fake-server.ts';
import Icon from '../../Icon.tsx';
import StoreApp from '../shared/StoreApp.tsx';
import { orderHref } from '../shared/app.ts';
import { kronor } from '../shared/orders.ts';
import { late, periods, views } from './data.ts';
import { overview } from './overview-script.ts';

type Props = { state?: 'ready' | 'first-day' | 'no-answer' };

const leads = {
  ready: `${String(late.length)} orders are late. An agent found the reason.`,
  'first-day': 'The app is ready for the first order.',
  'no-answer': 'The numbers of this week did not come.',
};
const bind = overview(answerAfter(1));

const lateRows = (
  <>
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col">Store</th>
        <th scope="col" data-wide="">
          Day
        </th>
        <th scope="col" data-num="">
          Total
        </th>
      </tr>
    </thead>
    <tbody>
      {late.map(({ number, store, day, total }) => (
        <tr key={number}>
          <th scope="row" data-short="">
            <Link href={orderHref(number)} label={number} />
          </th>
          <td data-short="">{store}</td>
          <td data-short="" data-wide="">
            <time dateTime={day}>{day}</time>
          </td>
          <td data-short="" data-num="">
            {kronor(total)}
          </td>
        </tr>
      ))}
    </tbody>
  </>
);

export default function Overview({ state = 'ready' }: Props) {
  return (
    <StoreApp
      key={state}
      name="overview"
      current="overview"
      title="Overview"
      lead={leads[state]}
      bind={bind}
      overlays={<Toast closeLabel="Close" />}
    >
      {state === 'first-day' && (
        <EmptyState
          title="No orders yet"
          text="The numbers, the charts and the late orders show here after the first order."
          buttonLabel="Plan a delivery"
          level={2}
        />
      )}
      {state === 'no-answer' && (
        <ErrorNote
          errorLabel="Error."
          message="The order service did not answer."
          detail="The orders are safe. Only this page cannot read them now."
          buttonLabel="Try again"
          data-error
        />
      )}
      <div className="store-app" data-numbers="" hidden={state !== 'ready'}>
        <div className="overview-period">
          <Select name="period" label="Period" defaultValue="week" options={periods} />
        </div>
        {views.map(({ period, tiles, chart, target }, index) => (
          <div key={period} className="store-app" data-period={period} hidden={index > 0}>
            <StatTiles tiles={tiles} />
            <div className="store-app-pair">
              <LineChart {...chart} />
              <div className="store-app-block">
                <Kicker text={target.title} aria-hidden="true" />
                <BulletChart {...target} />
              </div>
            </div>
          </div>
        ))}
        <Section id="late" title="Late orders">
          <div className="overview-late">
            <Table
              caption="Late orders"
              captionHidden
              head={['Order']}
              rows={[]}
              rowsContent={lateRows}
            />
            <Card
              title="The 3 late orders wait for the same box"
              actions={
                <>
                  <Button label="Move 12 boxes" value="move" seal>
                    <Icon svg={bot16} />
                  </Button>
                  <Button label="Not now" value="later" />
                </>
              }
            >
              <div className="store-app-agent-text">
                <ProvenanceBadge label="Written by" agent="agent-2" />
                <p>
                  Box M is out of stock in Lund, Uppsala and Umeå. Malmö has 40. The agent can move
                  12 of them today.
                </p>
              </div>
            </Card>
          </div>
        </Section>
      </div>
    </StoreApp>
  );
}
