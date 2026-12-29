import { describe, expect, it } from 'vitest';
import { copyButton, copyButtonProblems, fits } from './index.ts';

describe('W21-11 CopyButton: the result texts and the longer name', () => {
  it('has 4 required texts and 3 optional props', () => {
    expect(Object.keys(copyButton.props)).toEqual([
      'label',
      'done',
      'error',
      'errorLabel',
      'description',
      'language',
      'labelHidden',
    ]);
    expect(copyButton.props.description).toEqual({ type: 'string', optional: true });
    expect(copyButton.props.language).toEqual({ type: 'string', optional: true });
    expect(copyButton.props.labelHidden).toEqual({ type: 'boolean', optional: true });
  });

  it('has a fixture with a description, and each fixture fits and gives no problem', () => {
    expect(copyButton.fixtures.described?.description).toBe('the check command');
    for (const fixture of Object.values(copyButton.fixtures)) {
      expect(fits(copyButton.props, fixture)).toEqual([]);
      expect(
        copyButtonProblems(fixture ?? { label: '', done: '', error: '', errorLabel: '' }),
      ).toEqual([]);
    }
  });

  it('gives each fixture the word Error of the agent state error (K-5)', () => {
    for (const fixture of Object.values(copyButton.fixtures))
      expect(fixture?.errorLabel).toBe('Error');
  });

  it('refuses an empty label, done or error text', () => {
    expect(copyButtonProblems({ label: 'Copy', done: ' ', error: '', errorLabel: '' })).toEqual([
      'done: the text is empty',
      'error: the text is empty',
      'errorLabel: the text is empty',
    ]);
  });
});
