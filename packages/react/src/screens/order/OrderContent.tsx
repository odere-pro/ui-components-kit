import Badge from '../../components/Badge/Badge.tsx';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import List from '../../components/List/List.tsx';
import Quote from '../../components/Quote/Quote.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import TextArea from '../../components/TextArea/TextArea.tsx';
import type { Order } from '../shared/orders.ts';
import Proposal from './Proposal.tsx';
import { messageOf, rowsOf, totalOf } from './data.ts';
import { stagesOf } from './stages.ts';

type Props = { order: Order };

export default function OrderContent({ order }: Props) {
  const stages = stagesOf(order);
  const message = messageOf(order);
  return (
    <div>
      <Section id="progress" title="Progress">
        <div className="store-app-pair">
          <div className="store-app-block">
            {stages.map(({ names, label, tone, reason }, index) => (
              <p key={names} className="order-state" data-stage={names} hidden={index > 0}>
                <Badge label={label} tone={tone} />
                <span>{reason}</span>
              </p>
            ))}
            {stages.map(({ names, steps }, index) => (
              <List
                key={names}
                items={steps}
                doneLabel="Done:"
                openLabel="Open:"
                data-stage={names}
                hidden={index > 0}
              />
            ))}
          </div>
          {order.state === 'late' && <Proposal store={order.store} />}
          {stages.map(({ names, card }, index) => {
            if (card === undefined) return null;
            const { action, ...texts } = card;
            return (
              <Card
                key={names}
                {...texts}
                data-stage={names}
                hidden={index > 0}
                actions={action && <Button {...action} seal />}
              />
            );
          })}
        </div>
      </Section>
      <Section id="items" title="Items">
        <Table
          caption={`Items of order ${order.number}`}
          captionHidden
          head={['Item', 'Pieces', 'Price']}
          rows={rowsOf(order)}
          total={totalOf(order)}
          numeric={[1, 2]}
        />
      </Section>
      <Section id="words" title={message === undefined ? 'Note' : 'Message and note'}>
        <div className="store-app-pair">
          {message !== undefined && (
            <div className="store-app-block">
              <Kicker text="The customer, 2026-12-18" />
              <Quote text={message} />
            </div>
          )}
          <form className="store-app-block" noValidate>
            <TextArea
              name="note"
              label="Note for the team"
              help="Only the people of the stores see it."
              rows={3}
            />
            <div className="example-actions">
              <Button label="Save the note" sendingLabel="Saving" submit hidden />
              <p className="example-small" role="status" data-sending-status="" />
            </div>
          </form>
        </div>
      </Section>
    </div>
  );
}
