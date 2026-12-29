import type { Code } from '../shared/code.ts';

export const sections = [
  { id: 'endpoints', title: 'Endpoints' },
  { id: 'example-call', title: 'An example call' },
  { id: 'status-codes', title: 'Status codes' },
  { id: 'not-in-the-api', title: 'What the API does not have' },
] as const;

export const endpoints = [
  { method: 'GET', path: '/orders', does: 'Lists the orders of a store', codes: '200, 401' },
  { method: 'GET', path: '/orders/{number}', does: 'Reads 1 order', codes: '200, 401, 404' },
  {
    method: 'POST',
    path: '/orders/{number}/sent',
    does: 'Marks an order as sent',
    codes: '200, 401, 404, 409',
  },
  { method: 'GET', path: '/health', does: 'Tells if the service is ready', codes: '200, 503' },
];

export const call: Code = {
  language: 'Shell',
  description: 'the example call',
  pieces: [
    ['curl '],
    ['--request', 'option'],
    [' POST http://localhost:8080/orders/1042/sent \\\n  '],
    ['--header', 'option'],
    [' '],
    ['"Authorization: Bearer $STORE_KEY"', 'string'],
  ],
};

export const answer: Code = {
  language: 'JSON',
  description: 'the example answer',
  pieces: [
    ['{\n  '],
    ['"number"', 'name'],
    [': 1042,\n  '],
    ['"state"', 'name'],
    [': '],
    ['"sent"', 'string'],
    [',\n  '],
    ['"sentAt"', 'name'],
    [': '],
    ['"2026-12-18T08:15:00+01:00"', 'string'],
    ['\n}'],
  ],
};

export const statusCodes = [
  ['200', 'The call did its work', 'Read the answer'],
  ['401', 'The key is missing or wrong', 'Send the key of the store'],
  ['404', 'No order has this number', 'Check the number'],
  ['409', 'The order was sent before', 'Read the order, then stop'],
  ['503', 'The database does not answer', 'Wait 30 s, then try again'],
];

export const missing = {
  label: 'No endpoint deletes an order',
  text: 'An order stays for 7 years. To stop one, cancel it on the page of the order.',
};

export const noApi = {
  label: 'This service has no API',
  text: 'Use the website to read and change an order. To get many orders, export a file on the page Orders.',
};
