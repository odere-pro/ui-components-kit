export type Look = {
  name: string;
  mode: 'light' | 'dark';
  theme: 'default' | 'classic';
  width: number;
};

const WIDE = 1200;
const NARROW = 390;

const each: readonly Look[] = [
  { name: 'light', mode: 'light', theme: 'default', width: WIDE },
  { name: 'dark', mode: 'dark', theme: 'default', width: WIDE },
];
const onlyDefault: readonly Look[] = [
  { name: 'classic-light', mode: 'light', theme: 'classic', width: WIDE },
  { name: 'classic-dark', mode: 'dark', theme: 'classic', width: WIDE },
  { name: 'narrow-dark', mode: 'dark', theme: 'default', width: NARROW },
];

export const looksOf = (story: string): readonly Look[] =>
  story.endsWith('--default') ? [...each, ...onlyDefault] : each;
