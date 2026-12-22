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
} satisfies Fixtures<ProgressBarProps>;
