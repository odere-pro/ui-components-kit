import { oneOf, optional, string, type Infer, type Shape } from './schema.ts';

export const tones = ['pass', 'fail', 'warn', 'neutral'] as const;

export const badgeProps = {
  label: string(),
  tone: optional(oneOf(tones, 'neutral')),
} satisfies Shape;

export type BadgeProps = Infer<typeof badgeProps>;
