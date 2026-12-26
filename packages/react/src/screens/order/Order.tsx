'use client';

import './order.css';
import { arrowUndo16 } from '@odere-pro/ui-components-kit-icons';
import EmptyState from '../../components/EmptyState/EmptyState.tsx';
import Link from '../../components/Link/Link.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import { answerAfter } from '../../compositions/shared/fake-server.ts';
import Icon from '../../Icon.tsx';
import StoreApp from '../shared/StoreApp.tsx';
import { hrefOf } from '../shared/app.ts';
import OrderContent from './OrderContent.tsx';
import { leadOf, orderOf } from './data.ts';
import { orderPage } from './order-script.ts';

type Props = { number?: string };

const bind = orderPage(answerAfter(1));

export default function Order({ number = '2178' }: Props) {
  const order = orderOf(number);
  return (
    <StoreApp
      key={number}
      name="order"
      current="orders"
      title={`Order ${number}`}
      lead={order ? leadOf(order) : 'The app does not know this number.'}
      bind={bind}
      overlays={<Toast closeLabel="Close" buttonIcon={<Icon svg={arrowUndo16} />} />}
    >
      <p className="example-text">
        <Link href={hrefOf('orders')} label="Back to the orders" data-back />
      </p>
      {order === undefined ? (
        <EmptyState
          title={`There is no order ${number}`}
          text="Check the number, or find the order in the list of this week."
          buttonLabel="Show all orders"
          level={2}
        />
      ) : (
        <OrderContent order={order} />
      )}
    </StoreApp>
  );
}
