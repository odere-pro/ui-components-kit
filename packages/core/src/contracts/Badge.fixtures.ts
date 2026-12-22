import type { Fixtures } from './schema.ts';
import type { BadgeProps } from './Badge.types.ts';

export const badgeFixtures = {
  default: { label: 'Draft' },
  pass: { label: 'Pass', tone: 'pass' },
  fail: { label: 'Fail', tone: 'fail' },
  warn: { label: 'Review', tone: 'warn' },
  neutral: { label: 'Draft', tone: 'neutral' },
  long: { label: 'Review by a second person before the next release', tone: 'warn' },
} satisfies Fixtures<BadgeProps>;
