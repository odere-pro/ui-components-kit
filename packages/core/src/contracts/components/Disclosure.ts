import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

const label = 'How the total is counted';

export const disclosure = defineContract({
  name: 'Disclosure',
  group: 'component',
  props: { label: string(), open: optional(boolean()) },
  fixtures: {
    default: { label },
    open: { label, open: true },
    long: {
      label:
        'How the total is counted when a customer sends back a part of an order after the month end',
    },
  },
});

export type DisclosureProps = PropsOf<typeof disclosure>;

export const disclosureProblems = problemsOf(disclosure.props);
