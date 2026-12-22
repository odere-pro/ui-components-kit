import { boolean, oneOf, optional, string, type Infer, type Shape } from './schema.ts';

export const buttonProps = {
  label: string(),
  variant: optional(oneOf(['plain', 'chip'], 'plain')),
  pressed: optional(boolean()),
  disabled: optional(boolean()),
  value: optional(string()),
} satisfies Shape;

export type ButtonProps = Infer<typeof buttonProps>;
