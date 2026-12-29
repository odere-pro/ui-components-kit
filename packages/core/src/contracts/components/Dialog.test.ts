import { describe, expect, it } from 'vitest';
import { dialog, dialogEvents, dialogProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('K-8 Dialog: one question with 2 buttons', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(dialog.fixtures))
      expect(dialogProblems(fixture)).toEqual([]);
  });

  it('refuses an id that no control can name and an empty text', () => {
    expect(
      dialogProblems({ id: 'the dialog', title: ' ', text: '', confirmLabel: '', cancelLabel: '' }),
    ).toEqual([
      'id: the id "the dialog" is not the id of an element',
      'title: the text is empty',
      'confirmLabel: a Dialog with no closeLabel needs it',
      'cancelLabel: a Dialog with no closeLabel needs it',
    ]);
  });

  it('Q-8 takes 2 buttons or 1 close button, never both', () => {
    const { closeLabel } = dialog.fixtures;
    expect(dialogProblems({ ...closeLabel, confirmLabel: 'Save', destructive: true })).toEqual([
      'confirmLabel: a Dialog with closeLabel has no other button',
      'destructive: a Dialog with closeLabel does no action',
    ]);
  });

  it('names its 2 events', () => {
    expect(dialogEvents).toEqual(['confirm', 'dismiss']);
  });

  checkFixtures([dialog]);
  checkVocabulary([dialog]);
});
