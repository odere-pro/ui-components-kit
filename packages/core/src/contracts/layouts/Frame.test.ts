import { describe, expect, it } from 'vitest';
import { frame, frameProblems } from './Frame.ts';

describe('W23-2 the names of the Frame', () => {
  it('takes each fixture, and refuses an empty name of the left slot', () => {
    for (const fixture of Object.values(frame.fixtures)) expect(frameProblems(fixture)).toEqual([]);
    expect(frameProblems({ leftLabel: ' ', rightLabel: '', skipLabel: '' })).toEqual([
      'leftLabel: the text is empty',
    ]);
  });

  it('refuses the side controls of a right slot with no name', () => {
    const props = { leftLabel: 'Site', sideControls: true };
    expect(frameProblems(props)).toEqual([]);
    expect(frameProblems(props, true)).toEqual([
      'rightLabel: the controls of the right slot have no name',
    ]);
    expect(frameProblems({ leftLabel: 'Site' }, true)).toEqual([]);
    expect(frameProblems(frame.fixtures.sideControls, true)).toEqual([]);
  });

  it('Q-28 has a fixture of the right slot that shows on a wide screen only', () => {
    expect(frame.fixtures.rightWideOnly).toEqual({
      ...frame.fixtures.default,
      rightWideOnly: true,
    });
  });
});
