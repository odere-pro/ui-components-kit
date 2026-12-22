import { describe, expect, it } from 'vitest';
import { button, buttonProblems, fits } from './index.ts';

describe('W21-3 Button: the seal look, the large control and their rules', () => {
  it('has the props seal and large as optional booleans', () => {
    expect(button.props.seal).toEqual({ type: 'boolean', optional: true });
    expect(button.props.large).toEqual({ type: 'boolean', optional: true });
  });

  it('has a seal fixture: a plain Button with no pressed value', () => {
    const fixture = button.fixtures.seal;
    expect(fixture).toEqual({ label: 'Save', seal: true });
    expect(buttonProblems(fixture ?? { label: '' })).toEqual([]);
  });

  it('has a large fixture and a large seal fixture that fit the props', () => {
    expect(button.fixtures.large).toEqual({ label: 'Save', large: true });
    expect(fits(button.props, button.fixtures.large)).toEqual([]);
    expect(button.fixtures.largeSeal).toEqual({ label: 'Save', large: true, seal: true });
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(button.fixtures))
      expect(buttonProblems(fixture)).toEqual([]);
  });

  it('refuses the seal look on a chip (BT-2c)', () => {
    expect(buttonProblems({ label: 'North', variant: 'chip', seal: true })).toEqual([
      'seal: only a plain Button takes the seal look',
    ]);
  });

  it('refuses the seal look with a pressed value (BT-2a)', () => {
    expect(buttonProblems({ label: 'Save', seal: true, pressed: false })).toEqual([
      'seal: a seal Button is never a toggle, so it takes no pressed value',
    ]);
  });

  it('refuses an empty label (M-1: an icon alone needs a text label)', () => {
    expect(buttonProblems({ label: ' ' })).toEqual(['label: the text label is empty']);
  });

  it('gives each problem when more than one rule breaks', () => {
    expect(buttonProblems({ label: '', variant: 'chip', seal: true, pressed: true })).toHaveLength(
      3,
    );
  });
});
