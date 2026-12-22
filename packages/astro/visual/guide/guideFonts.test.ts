import { describe, expect, it } from 'vitest';
import { guideFontStyle } from './guideFonts.ts';

const TOKENS = `:root {
  --ui-font-sans: Geist, sans-serif;
  --ui-font-mono: 'Fragment Mono', monospace;
  --ui-type-button-weight: 450;
}`;

describe('the fonts of the guide', () => {
  it('GF-1 takes the fonts and the button weight from the default theme', () => {
    expect(guideFontStyle(TOKENS)).toBe(TOKENS);
  });

  it('GF-2 stops when the default theme has no value', () => {
    expect(() => guideFontStyle(':root {}')).toThrow('--ui-font-sans');
  });
});
