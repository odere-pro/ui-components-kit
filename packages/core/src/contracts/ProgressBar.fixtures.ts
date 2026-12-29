import type { Fixtures } from './schema.ts';
import type { ProgressBarProps } from './ProgressBar.types.ts';

export const progressBarFixtures = {
  default: { value: 30, label: 'Read so far', text: '30%', template: '{percent}%' },
  empty: { value: 0, label: 'Read so far', text: '0%' },
  full: { value: 100, label: 'Read so far', text: '100%' },
  long: {
    value: 5,
    max: 8,
    label: 'Parts of the long guide that you read so far',
    text: '63% of the long guide',
    template: '{percent}% of the long guide',
  },
  plain: {
    value: 2,
    max: 9,
    label: 'Parts that are done',
    text: '22%',
    detail: 'Part 2 of 9',
    variant: 'plain',
  },
  dotted: {
    value: 11,
    label: 'Read so far',
    text: '11%',
    detail: 'Part 2 of 9',
    variant: 'dotted',
  },
  dottedStart: {
    value: 0,
    label: 'Read so far',
    text: '0%',
    template: '{percent}%',
    detail: 'Start',
    detailTemplate: 'Part {part} of {total}',
    detailStart: 'Start',
    variant: 'dotted',
  },
  dottedEmpty: { value: 0, label: 'Read so far', text: '0%', variant: 'dotted' },
  dottedFull: { value: 100, label: 'Read so far', text: '100%', variant: 'dotted' },
  dottedLong: {
    value: 5,
    max: 8,
    label: 'Parts of the long guide that you read so far',
    text: '63% of the long guide',
    template: '{percent}% of the long guide',
    detail: 'Part 1 of the long guide, which has 9 parts',
    detailTemplate: 'Part {part} of the long guide, which has {total} parts',
    variant: 'dotted',
  },
} satisfies Fixtures<ProgressBarProps>;
