import { defineContract, optional, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

const place = { href: string(), label: string() };
const label = 'After: Set up';
const previous = { href: '#start', label: 'Previous: Start' };
const next = { href: '#use', label: 'Next: Use it' };
const source = {
  href: 'https://example.com/guide/set-up.md',
  label: 'View source',
  externalHint: '(opens in a new tab)',
};

export const partEnd = defineContract({
  name: 'PartEnd',
  group: 'component',
  props: {
    label: string(),
    previous: optional(shape(place)),
    next: optional(shape(place)),
    source: optional(shape({ ...place, externalHint: string() })),
  },
  fixtures: {
    default: { label, previous, next, source },
    first: { label, next, source },
    last: { label, previous, source },
  },
});

export type PartEndProps = PropsOf<typeof partEnd>;

export const partEndProblems = problemsOf(partEnd.props, (props) =>
  [props.previous, props.next, props.source].every((link) => link === undefined)
    ? ['previous, next, source: the PartEnd needs 1 Link or more']
    : [],
);
