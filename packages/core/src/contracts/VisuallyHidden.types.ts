import { string, type Infer, type Shape } from './schema.ts';

export const visuallyHiddenProps = { text: string() } satisfies Shape;

export type VisuallyHiddenProps = Infer<typeof visuallyHiddenProps>;
