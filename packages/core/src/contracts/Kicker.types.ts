import { string, type Infer, type Shape } from './schema.ts';

export const kickerProps = { text: string() } satisfies Shape;

export type KickerProps = Infer<typeof kickerProps>;
