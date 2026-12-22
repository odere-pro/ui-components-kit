import { number, optional, string, type Infer, type Shape } from './schema.ts';

export const progressBarProps = {
  value: number(),
  label: string(),
  text: string(),
  max: optional(number()),
  template: optional(string()),
} satisfies Shape;

export type ProgressBarProps = Infer<typeof progressBarProps>;
