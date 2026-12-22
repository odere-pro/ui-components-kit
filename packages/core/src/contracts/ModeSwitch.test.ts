import { describe, expect, it } from 'vitest';
import { modeSwitch, modeSwitchProblems } from './index.ts';

describe('W21-12 ModeSwitch: the problems of its props', () => {
  it('gives no problem for each fixture', () => {
    for (const fixture of Object.values(modeSwitch.fixtures))
      expect(
        modeSwitchProblems(fixture ?? { dark: '', light: '', toDark: '', toLight: '' }),
      ).toEqual([]);
  });

  it('refuses an empty text and a shortcut that is not one character', () => {
    expect(
      modeSwitchProblems({ dark: '', light: 'Light', toDark: ' ', toLight: 'x', shortcut: 'mm' }),
    ).toEqual([
      'dark: the text is empty',
      'toDark: the text is empty',
      'shortcut: the shortcut is one character',
    ]);
    expect(
      modeSwitchProblems({ dark: 'D', light: 'L', toDark: 'a', toLight: 'b', shortcut: ' ' }),
    ).toEqual(['shortcut: the shortcut is one character']);
  });
});
