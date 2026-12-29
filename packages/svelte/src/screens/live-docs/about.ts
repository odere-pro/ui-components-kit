import type { StatTilesProps } from '@odere-pro/ui-components-kit-core';
import { MEASURED, TARGET, milliseconds, verdictOf } from '../../compositions/budget-chart/data.ts';
import { cases, passes } from './cases.ts';

export const sections = [
  { id: 'jobs', title: 'What the service does' },
  { id: 'last-run', title: 'The results of the last run' },
] as const;

export const jobs = [
  { text: 'It shows each store the orders that wait.' },
  { text: 'It marks an order as sent and tells the customer.' },
  { text: 'It counts the orders and the sales of each day.' },
];

const GOAL = 90;
const passed = cases.filter(passes).length;
const share = Math.round((100 * passed) / cases.length);

export const tiles: StatTilesProps['tiles'] = [
  {
    name: 'Test cases that pass',
    value: `${String(share)}%`,
    detail: `${String(passed)} of ${String(cases.length)} cases`,
    base: `Goal: ${String(GOAL)}% or more`,
    verdict:
      share >= GOAL
        ? { label: 'Meets the goal', tone: 'pass' }
        : { label: 'Below the goal', tone: 'fail' },
  },
  {
    name: 'Time of the order page',
    value: milliseconds(MEASURED),
    detail: 'The middle value of 200 page views',
    base: `Goal: ${milliseconds(TARGET)} or less`,
    verdict: verdictOf(MEASURED),
  },
];
