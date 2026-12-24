import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const pageTitle = defineContract({
  name: 'PageTitle',
  group: 'component',
  props: { title: string(), lead: optional(string()) },
  fixtures: {
    default: {
      title: 'Open orders',
      lead: 'The agent counts the orders of each store and shows each change before it happens.',
    },
    noLead: { title: 'Open orders' },
    long: {
      title: 'The open orders of each store in the last four weeks',
      lead: 'The agent counts the orders of each store, compares them with the week before and shows each change before it happens.',
    },
  },
});

export type PageTitleProps = PropsOf<typeof pageTitle>;

export const pageTitleProblems = problemsOf(pageTitle.props, (props) =>
  emptyText(props, ['title']),
);
