export const modes = ['light', 'dark'] as const;

export type Mode = (typeof modes)[number];

export const isMode = (value: unknown): value is Mode =>
  typeof value === 'string' && (modes as readonly string[]).includes(value);
