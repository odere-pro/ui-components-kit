import { steps } from './data.ts';

export const wordsOf = (name: string): string =>
  steps.find((step) => step.name === name)?.words ?? '';
