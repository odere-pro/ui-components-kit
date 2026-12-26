import { format } from 'node:util';
import { afterEach, beforeEach, expect } from 'vitest';

const own = console.error;
let warnings: string[] = [];

beforeEach(() => {
  warnings = [];
  console.error = (...parts: unknown[]) => void warnings.push(format(...parts));
});

afterEach(() => {
  console.error = own;
  expect(warnings, 'React wrote a warning').toEqual([]);
});
