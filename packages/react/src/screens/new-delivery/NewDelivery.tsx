'use client';

import './new-delivery.css';
import Button from '../../components/Button/Button.tsx';
import Callout from '../../components/Callout/Callout.tsx';
import Link from '../../components/Link/Link.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import { answerAfter } from '../../compositions/shared/fake-server.ts';
import StoreApp from '../shared/StoreApp.tsx';
import AgentPanel from './AgentPanel.tsx';
import DeliveryFields from './DeliveryFields.tsx';
import { checked } from './data.ts';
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
          <Callout icon="error" label="Fields to change" data-summary tabIndex={-1} hidden>
            <ul className="new-delivery-faults">
              {checked.map((name) => (
                <li key={name} data-fault={name} hidden>
                  <Link href={`#${name}`} label="Field to change" />
                </li>
              ))}
            </ul>
          </Callout>
          <DeliveryFields />
        </div>
        <div className="example-actions">
          <Button label="Plan the delivery" value="submit" seal hidden />
          <p className="example-small" role="status" data-sending="" />
        </div>
      </form>
    </StoreApp>
  );
}
