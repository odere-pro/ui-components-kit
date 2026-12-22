import { boolean, optional, string, type Infer, type Shape } from './schema.ts';

export const leadProps = { text: string(), onMesh: optional(boolean()) } satisfies Shape;

export type LeadProps = Infer<typeof leadProps>;
