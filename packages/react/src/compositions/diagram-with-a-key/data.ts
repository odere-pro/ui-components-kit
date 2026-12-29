export const sections = [
  { id: 'parts-of-the-service', title: 'The parts of the service' },
  { id: 'website', title: 'Website' },
  { id: 'orders-api', title: 'Orders API' },
  { id: 'database', title: 'Database' },
  { id: 'mail-worker', title: 'Mail worker' },
] as const;

export type Box = {
  id: 'website' | 'orders-api' | 'database' | 'mail-worker';
  name: string;
  detail: string;
  does: string;
  text: string;
  x: number;
  y: number;
};

export const boxes: readonly Box[] = [
  {
    id: 'website',
    name: 'Website',
    detail: 'Astro',
    does: 'Shows the orders of a store',
    text: 'The website draws each page on the server. It holds no order. It asks the Orders API for each page.',
    x: 1,
    y: 89,
  },
  {
    id: 'orders-api',
    name: 'Orders API',
    detail: 'Node.js',
    does: 'Reads and changes an order',
    text: 'The Orders API checks who asks, then reads or changes the order. No other part writes to the database.',
    x: 322,
    y: 89,
  },
  {
    id: 'database',
    name: 'Database',
    detail: 'PostgreSQL',
    does: 'Keeps each order for 7 years',
    text: 'The database keeps 1 row for each order and 1 row for each change of its state.',
    x: 643,
    y: 1,
  },
  {
    id: 'mail-worker',
    name: 'Mail worker',
    detail: 'Node.js',
    does: 'Sends a mail when a state changes',
    text: 'The mail worker takes 1 job at a time. If a mail fails 3 times, the order shows a warning.',
    x: 643,
    y: 177,
  },
];

export const caption = 'The 4 parts of the service and the calls between them';

const WIDTH = 220;
const HEIGHT = 88;

const boxOf = ({ name, detail, x, y }: Box): string =>
  `<rect x="${String(x)}" y="${String(y)}" width="${String(WIDTH)}" height="${String(HEIGHT)}" rx="8"/>` +
  `<text x="${String(x + WIDTH / 2)}" y="${String(y + 38)}" data-name="">${name}</text>` +
  `<text x="${String(x + WIDTH / 2)}" y="${String(y + 62)}">${detail}</text>`;

const calls = [
  { path: 'M221 133H314', text: 'asks', x: 268, y: 123 },
  { path: 'M542 115L635 58', text: 'reads, writes', x: 566, y: 72 },
  { path: 'M542 151L635 208', text: 'adds a job', x: 566, y: 204 },
];

const callOf = ({ path, text, x, y }: (typeof calls)[number]): string =>
  `<path d="${path}" marker-end="url(#diagram-arrow)"/>` +
  `<text x="${String(x)}" y="${String(y)}">${text}</text>`;

export const drawing =
  '<svg class="diagram" role="img" aria-labelledby="diagram-title" viewBox="0 0 864 266" width="864" height="266">' +
  '<title id="diagram-title">The website asks the Orders API. The API reads and writes the database, and it adds a job for the mail worker.</title>' +
  '<defs><marker id="diagram-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8Z"/></marker></defs>' +
  `<g data-part="calls">${calls.map(callOf).join('')}</g>` +
  `<g data-part="boxes">${boxes.map(boxOf).join('')}</g></svg>`;
