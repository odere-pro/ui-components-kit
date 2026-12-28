import { defineContract, listOf, optional, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

export const breadcrumbs = defineContract({
  name: 'Breadcrumbs',
  group: 'component',
  props: {
    label: string(),
    items: listOf(shape({ label: string(), href: optional(string()) })),
  },
  fixtures: {
    default: {
      label: 'Path',
      items: [
        { label: 'Stores', href: '/stores' },
        { label: 'Malmö', href: '/stores/malmo' },
        { label: 'Opening hours' },
      ],
    },
    onlyCurrent: { label: 'Path', items: [{ label: 'Stores' }] },
    long: {
      label: 'Path',
      items: [
        { label: 'Stores in the south of Sweden', href: '/stores' },
        { label: 'Malmö and the towns around it', href: '/stores/malmo' },
        { label: 'The store at the central station', href: '/stores/malmo/station' },
        { label: 'Opening hours and days off', href: '/stores/malmo/station/hours' },
        { label: 'The hours of the last week of December' },
      ],
    },
  },
});

export type BreadcrumbsProps = PropsOf<typeof breadcrumbs>;

export const breadcrumbsProblems = problemsOf(breadcrumbs.props, ({ items }) =>
  items
    .slice(0, -1)
    .flatMap(({ href }, i) =>
      href === undefined
        ? [`items[${String(i)}].href: each item before the last one needs an address`]
        : [],
    ),
);
