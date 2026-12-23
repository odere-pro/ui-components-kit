import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

export const quote = defineContract({
  name: 'Quote',
  group: 'component',
  props: { text: optional(string()) },
  fixtures: {
    default: { text: 'Count only the open orders, and leave out the late ones.' },
    long: {
      text: 'The report counts the open orders of each store. It reads the file reports/2026/orders-of-each-store-with-the-late-orders-and-the-open-orders.csv at 8:00 each day. A store with no order shows the number 0 in the report, and not an empty cell.',
    },
  },
});

export type QuoteProps = PropsOf<typeof quote>;

export const quoteProblems = problemsOf(quote.props);
