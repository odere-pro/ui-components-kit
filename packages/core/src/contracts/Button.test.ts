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
    expect(buttonProblems({ label: ' ' })).toEqual(['label: the text is empty']);
  });

  it('gives each problem when more than one rule breaks', () => {
    expect(buttonProblems({ label: '', variant: 'chip', seal: true, pressed: true })).toHaveLength(
      3,
    );
  });
});

describe('Composer Q-1 Button: iconAlone shows only the icon and keeps the label as the name', () => {
  it('has the prop iconAlone as an optional boolean, on each kind of plain Button', () => {
    expect(button.props.iconAlone).toEqual({ type: 'boolean', optional: true });
    for (const props of [{}, { seal: true }, { large: true }, { pressed: true }])
      expect(buttonProblems({ label: 'Send', iconAlone: true, ...props })).toEqual([]);
  });

  it('refuses an icon alone with no label, because a screen reader then has no name', () => {
    expect(buttonProblems({ label: ' ', iconAlone: true })).toEqual(['label: the text is empty']);
  });
});

describe('BT-5 Button: describedBy points at the text that describes it', () => {
  it('has the prop describedBy as an optional string, and a described fixture', () => {
    expect(button.props.describedBy).toEqual({ type: 'string', optional: true });
    expect(button.fixtures.described).toEqual({ label: 'Accept', describedBy: 'change-1' });
    expect(fits(button.props, button.fixtures.described)).toEqual([]);
    expect(buttonProblems(button.fixtures.described)).toEqual([]);
  });
});

describe('BT-6 Button: current marks the item that the user sees, hidden keeps it off the page', () => {
  it('has the props current and hidden as optional booleans, with a fixture for each', () => {
    expect(button.props.current).toEqual({ type: 'boolean', optional: true });
    expect(button.props.hidden).toEqual({ type: 'boolean', optional: true });
    expect(button.fixtures.current).toEqual({ label: 'Button.astro', current: true });
    expect(button.fixtures.hidden).toEqual({ label: 'Save', hidden: true });
    for (const name of ['current', 'hidden'] as const) {
      expect(fits(button.props, button.fixtures[name])).toEqual([]);
      expect(buttonProblems(button.fixtures[name])).toEqual([]);
    }
  });

  it('refuses current on a seal Button, because the seal Button is never an item in a list', () => {
    expect(buttonProblems({ label: 'Commit', current: true, seal: true })).toEqual([
      'current: a current Button is an item in a list, never the seal Button',
    ]);
  });

  it('refuses current with a pressed value, because a current item is not a toggle', () => {
    expect(buttonProblems({ label: 'Pin', current: true, pressed: false })).toEqual([
      'current: a current Button is not a toggle, so it takes no pressed value',
    ]);
  });
});

describe('C-3 Button: submit sends the form that it is in', () => {
  it('has the prop submit as an optional boolean, on a quiet and on a seal Button', () => {
    expect(button.props.submit).toEqual({ type: 'boolean', optional: true });
    for (const props of [{}, { seal: true }, { large: true }, { disabled: true }, { hidden: true }])
      expect(buttonProblems({ label: 'Save', submit: true, ...props })).toEqual([]);
  });

  it('refuses submit on a chip, on a toggle and on the current item of a list', () => {
    expect(buttonProblems({ label: 'North', variant: 'chip', submit: true })).toEqual([
      'submit: only a plain Button submits a form',
    ]);
    expect(buttonProblems({ label: 'Pin', pressed: false, submit: true })).toEqual([
      'submit: a submit Button is not a toggle, so it takes no pressed value',
    ]);
    expect(buttonProblems({ label: 'Order', current: true, submit: true })).toEqual([
      'submit: a submit Button is not an item in a list, so it is never current',
    ]);
    expect(
      buttonProblems({ label: 'North', variant: 'chip', pressed: true, submit: false }),
    ).toEqual([]);
  });
});

describe('C-3 Button: new words while the app sends', () => {
  const label = 'Save the order';
  const sendingLabel = 'Saving the order';

  it('takes the words with and without submit, on a quiet and on a seal Button', () => {
    for (const props of [{}, { submit: true }, { seal: true }, { large: true }])
      for (const sending of [undefined, false, true])
        expect(
          buttonProblems({
            label,
            sendingLabel,
            ...props,
            ...(sending !== undefined && { sending }),
          }),
        ).toEqual([]);
    expect(buttonProblems({ label, sending: false })).toEqual([]);
  });

  it('refuses sending with no words, a chip, a toggle and an icon alone', () => {
    const noWords = ['sending: a Button that sends needs a sendingLabel'];
    expect(buttonProblems({ label, sending: true })).toEqual(noWords);
    expect(buttonProblems({ label, sending: true, sendingLabel: ' ' })).toEqual(noWords);
    expect(buttonProblems({ label, sendingLabel, variant: 'chip' })).toEqual([
      'sendingLabel: only a plain Button sends',
    ]);
    expect(buttonProblems({ label, sendingLabel, pressed: false })).toEqual([
      'sendingLabel: a Button that sends is not a toggle, so it takes no pressed value',
    ]);
    expect(buttonProblems({ label, sendingLabel, iconAlone: true })).toEqual([
      'sendingLabel: an icon alone cannot show the words, so show the label',
    ]);
  });
});
