import { kronor, orders, stateOf, type Order, type OrderState } from '../shared/orders.ts';

export type StageName = OrderState | 'later' | 'moved';

type Step = { text: string; checked: boolean };
export type Stage = {
  names: string;
  label: string;
  tone: ReturnType<typeof stateOf>['tone'];
  reason: string;
  steps: Step[];
  card?: { title: string; text: string; action?: { label: string; value: StageName } };
};

const others = orders.filter(({ state }) => state === 'late').length - 1;

export const proposal = `Malmö has 40 of them. The agent can move 12 today. That is enough for this order and the ${String(others)} other late orders.`;

const picked = ({ items, store }: Order): string => {
  const words = ['', 'The item', 'Both items'][items] ?? `All ${String(items)} items`;
  return `${words} picked in ${store}`;
};

const stepsOf = (order: Order, texts: string[], done: number): Step[] =>
  [`Ordered on ${order.day}`, `Paid, ${kronor(order.total)}`, picked(order), ...texts].map(
    (text, index) => ({ text, checked: index < done }),
  );

const badgeOf = (state: OrderState) => {
  const { label, tone } = stateOf(state);
  return { label, tone };
};

const SENT = 'Sent to the customer';

const plainStages = (order: Order): Record<'new' | 'packing' | 'sent', Stage> => ({
  new: {
    names: 'new',
    ...badgeOf('new'),
    reason: `The order waits for the store in ${order.store}.`,
    steps: stepsOf(order, ['Packed', SENT], 2),
    card: {
      title: `${order.store} can pack it now`,
      text: 'The store has all that the order needs, also the box.',
      action: { label: 'Start packing', value: 'packing' },
    },
  },
  packing: {
    names: 'packing',
    ...badgeOf('packing'),
    reason: `${order.store} packs the order now.`,
    steps: stepsOf(order, ['Packed', SENT], 3),
    card: {
      title: 'The van comes today',
      text: 'Mark the order as sent when the van has it. The customer then gets a message.',
      action: { label: 'Mark as sent', value: 'sent' },
    },
  },
  sent: {
    names: 'sent',
    ...badgeOf('sent'),
    reason: `The order left ${order.store} on time.`,
    steps: stepsOf(order, ['Packed', SENT], 5),
    card: {
      title: 'Nothing left to do',
      text: 'The order is on its way, and the customer has a message about it.',
    },
  },
});

const lateStages = (order: Order): Stage[] => [
  {
    names: 'late later',
    ...badgeOf('late'),
    reason: `Box M is out of stock in ${order.store}.`,
    steps: stepsOf(order, ['Packed. Waits for box M', SENT], 3),
  },
  {
    names: 'moved',
    ...badgeOf('packing'),
    reason: 'Box M comes from Malmö today.',
    steps: stepsOf(order, ['Box M sent from Malmö', 'Packed. Box M comes today', SENT], 4),
  },
];

export const stagesOf = (order: Order): Stage[] => {
  const plain = plainStages(order);
  if (order.state === 'late') return lateStages(order);
  if (order.state === 'new') return [plain.new, plain.packing, plain.sent];
  return order.state === 'packing' ? [plain.packing, plain.sent] : [plain.sent];
};
