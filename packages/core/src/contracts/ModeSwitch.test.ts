import { describe, expect, it } from 'vitest';
import { modeSwitch, modeSwitchProblems } from './index.ts';

describe('W21-12 ModeSwitch: the problems of its props', () => {
  it('gives no problem for each fixture', () => {
    for (const fixture of Object.values(modeSwitch.fixtures))
      expect(modeSwitchProblems(fixture ?? { label: '' })).toEqual([]);
  });

  it('Q-10 has 1 label and no text for each mode', () => {
    expect(Object.keys(modeSwitch.props)).toEqual(['label', 'shortcut']);
  });

  it('refuses an empty label and a shortcut that is not one character', () => {
    expect(modeSwitchProblems({ label: ' ', shortcut: 'mm' })).toEqual([
      'label: the text is empty',
      'shortcut: the shortcut is one character',
    ]);
    expect(modeSwitchProblems({ label: 'Dark mode', shortcut: ' ' })).toEqual([]);
  });
});
