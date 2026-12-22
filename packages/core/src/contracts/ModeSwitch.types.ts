import { optional, string, type Infer, type Shape } from './schema.ts';

export const modeSwitchProps = {
  dark: string(),
  light: string(),
  toDark: string(),
  toLight: string(),
  shortcut: optional(string()),
} satisfies Shape;

export type ModeSwitchProps = Infer<typeof modeSwitchProps>;
