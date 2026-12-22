import { string, type Infer, type Shape } from './schema.ts';

export const leadProps = { text: string() } satisfies Shape;

export type LeadProps = Infer<typeof leadProps>;
