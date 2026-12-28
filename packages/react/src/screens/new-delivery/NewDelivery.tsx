'use client';

import './new-delivery.css';
import Button from '../../components/Button/Button.tsx';
import ErrorSummary from '../../components/ErrorSummary/ErrorSummary.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import { answerAfter } from '../../compositions/shared/fake-server.ts';
import StoreApp from '../shared/StoreApp.tsx';
import AgentPanel from './AgentPanel.tsx';
import DeliveryFields from './DeliveryFields.tsx';
import { newDelivery } from './new-delivery.ts';

const bind = newDelivery({ agent: answerAfter(1), server: answerAfter(1) });

export default function NewDelivery() {
  return (
    <StoreApp
      name="new-delivery"
      current="new-delivery"
      title="New delivery"
      lead="Send goods and orders from 1 store to another."
      bind={bind}
      overlays={<Toast closeLabel="Close" />}
    >
      <form className="new-delivery" noValidate>
        <AgentPanel />
        <div className="new-delivery-fields">
          <ErrorSummary label="Error: 0 fields need a change" errors={[]} />
          <DeliveryFields />
        </div>
        <div className="example-actions">
          <Button label="Plan the delivery" sendingLabel="Planning" submit seal hidden />
          <p className="example-small" role="status" data-sending-status="" />
        </div>
      </form>
    </StoreApp>
  );
}
