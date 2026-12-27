import { kronor, orders, type Order } from '../shared/orders.ts';
import { catalogue, itemsOf } from './items.ts';

export const orderOf = (number: string): Order | undefined =>
  orders.find((order) => order.number === number);

const onOneLine = (day: string): string => day.replaceAll('-', '-\u2060');

export const leadOf = ({ items, store, day }: Order): string =>
  `${items === 1 ? '1 item' : `${String(items)} items`} for a customer of ${store}, ordered on ${onOneLine(day)}.`;

export const rowsOf = ({ number }: Order): string[][] =>
  itemsOf(number).map(([product, pieces]) => {
    const { name, price } = catalogue[product];
    return [
      pieces === 1 ? name : `${name}, ${kronor(price)} each`,
      String(pieces),
      kronor(pieces * price),
    ];
  });

export const totalOf = ({ items, total }: Order): string[] => [
  'Total',
  String(items),
  kronor(total),
];

const messages: Record<string, string> = {
  2184: 'The coat is a present. Please leave the prices out of the box.',
  2178: 'The blanket is a present for Monday. Can you send the order before the weekend? If not, send the blanket first.',
  2172: 'Is my coat on its way? I go to the mountains on Monday, and I need it there.',
};

export const messageOf = ({ number }: Order): string | undefined => messages[number];
