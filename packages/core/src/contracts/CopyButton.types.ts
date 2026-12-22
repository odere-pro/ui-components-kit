import { string, type Infer, type Shape } from './schema.ts';

export const copyButtonProps = {
  label: string(),
  done: string(),
  fallback: string(),
} satisfies Shape;

export type CopyButtonProps = Infer<typeof copyButtonProps>;
