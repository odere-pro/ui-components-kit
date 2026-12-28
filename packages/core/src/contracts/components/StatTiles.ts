import {
  defineContract,
  listOf,
  mayBeEmpty,
  oneOf,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { tones } from '../Badge.types.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const statTiles = defineContract({
  name: 'StatTiles',
  group: 'component',
  props: {
    tiles: mayBeEmpty(
      listOf(
        shape({
          name: string(),
          value: string(),
          detail: optional(string()),
          base: optional(string()),
          verdict: optional(shape({ label: string(), tone: oneOf(tones) })),
        }),
      ),
      'no part shows',
    ),
  },
  fixtures: {
    default: {
      tiles: [
        {
          name: 'Orders on time',
          value: '92%',
          detail: 'The share of orders that arrive on the day',
          base: 'Before: 85% · Goal: 90% or more',
        },
        {
          name: 'Returns',
          value: '3%',
          detail: '6 of 200 orders came back',
          base: 'Before: 5% · Goal: 4% or less',
        },
      ],
    },
    long: {
      tiles: Array.from({ length: 6 }, (_, i) => ({
        name: `Measure ${i + 1} with a long name that wraps`,
        value: `${80 + i}.5%`,
        detail: 'The share of the orders that pass each step of the full week',
        base: 'Before: 70% · Goal: 80% or more · Last week: 78%',
      })),
    },
    short: {
      tiles: [
        { name: 'Runs', value: '2,140' },
        { name: 'Median', value: '1.2 s' },
        { name: 'Errors', value: '1' },
        { name: 'Agents', value: '4' },
      ],
    },
    verdict: {
      tiles: [
        {
          name: 'Orders on time',
          value: '92%',
          detail: 'The share of orders that arrive on the day',
          base: 'Before: 85% · Goal: 90% or more',
          verdict: { label: 'Goal met', tone: 'pass' },
        },
        {
          name: 'Returns',
          value: '3%',
          detail: '6 of 200 orders came back',
          base: 'Before: 5% · Goal: 4% or less',
        },
        {
          name: 'Answers',
          value: '74%',
          detail: 'The share of questions with an answer in 1 day',
          base: 'Before: 78% · Goal: 80% or more',
          verdict: { label: 'Goal not met', tone: 'fail' },
        },
      ],
    },
  },
});

export type StatTilesProps = PropsOf<typeof statTiles>;

export const statTilesProblems = problemsOf(statTiles.props, (props) =>
  props.tiles.flatMap((tile, i) => emptyText(tile, ['name', 'value'], `tiles[${i}].`)),
);
