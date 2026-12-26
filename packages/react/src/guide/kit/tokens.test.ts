import { describe, expect, it } from 'vitest';
import { inkWithRatio, verdictOf } from './contrast.ts';
import {
  colourOf,
  contrastOf,
  cssVariable,
  groundOf,
  inkOn,
  looks,
  paletteNameOf,
  pathOf,
  pixelsOf,
  tokenValue,
  typeRoles,
  type Look,
} from './tokens.ts';

const look = (name: string): Look => {
  const found = looks.find((each) => each.name === name);
  if (found === undefined) throw new Error(name);
  return found;
};

describe('GK-3 the token reader gives the value of each look', () => {
  it.each([
    ['Ink, light', '#BD4D00', '#FFFFFF', '4.97:1'],
    ['Ink, dark', '#D96629', '#0D0D0D', '5.44:1'],
    ['Classic, light', '#A84D2B', '#FFFFFF', '5.58:1'],
    ['Classic, dark', '#D97757', '#171717', '5.74:1'],
  ])('%s: the seal, its label and their ratio', (name, seal, label, ratio) => {
    expect(colourOf('seal', look(name))).toBe(seal);
    expect(colourOf('on-seal', look(name))).toBe(label);
    expect(verdictOf('on-seal', 'seal', 'text', look(name))).toEqual({ ratio, pass: true });
  });

  it('puts a see-through colour on the page before it measures', () => {
    expect(colourOf('fill-quiet', look('Ink, light'))).toBe('rgba(13, 13, 13, 0.07)');
    expect(groundOf('fill-quiet', look('Ink, light'))).toBe('#E5E4E0');
    expect(contrastOf('text', 'fill-quiet', look('Ink, light'))).toBeCloseTo(15.28, 1);
  });

  it('says that the line colour is too weak for a mark', () => {
    for (const each of looks) expect(verdictOf('line', 'page', 'mark', each).pass).toBe(false);
  });

  it('writes black on a light colour and white on a dark colour', () => {
    expect(inkOn('#F5F4F0', look('Ink, light'))).toBe('#000000');
    expect(inkOn('#BD4D00', look('Ink, light'))).toBe('#FFFFFF');
  });

  it('finds an ink that has the ratio of a step', () => {
    for (const each of looks) {
      const page = groundOf('page', each);
      expect(inkWithRatio(1, each)).not.toBe(inkWithRatio(3, each));
      expect(page).not.toBe(inkWithRatio(3, each));
    }
  });

  it('reads a name in each form and stops on a name that does not exist', () => {
    expect(['seal', 'color.seal', 'color-seal'].map(pathOf)).toEqual(Array(3).fill('color.seal'));
    expect(['space.3', 'space-3'].map(pixelsOf)).toEqual([8, 8]);
    expect(cssVariable('agent-error-wash')).toBe('var(--ui-color-agent-error-wash)');
    expect(tokenValue('space-6')).toBe('34px');
    expect(() => pathOf('sael')).toThrow('There is no token "sael"');
  });

  it('reads the name of a colour from its alias in the look', () => {
    const names = (each: Look) => [1, 2, 3, 4, 5, 6].map((n) => paletteNameOf(`series-${n}`, each));
    const ink = ['indigo', 'cyan', 'teal', 'green', 'sand', 'rose'];
    expect(names(look('Ink, light'))).toEqual(ink);
    expect(names(look('Ink, dark'))).toEqual(ink);
    expect(names(look('Classic, light'))).toEqual(Array(6).fill(undefined));
    expect(paletteNameOf('fill-quiet', look('Ink, light'))).toBeUndefined();
  });

  it('knows the type roles', () => {
    expect(typeRoles.find(({ name }) => name === 'Button')).toEqual({
      name: 'Button',
      token: 'type.button',
      size: 16,
      lineHeight: 26,
      weight: 450,
      letterSpacing: 0,
    });
  });
});
