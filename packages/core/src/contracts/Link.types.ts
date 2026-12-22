import { boolean, oneOf, optional, string, type Infer, type Shape } from './schema.ts';

export const linkProps = {
  href: string(),
  label: string(),
  variant: optional(oneOf(['default', 'quiet'], 'default')),
  current: optional(boolean()),
  external: optional(boolean()),
} satisfies Shape;

export type LinkProps = Infer<typeof linkProps>;
