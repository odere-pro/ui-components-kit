import { describe, expect, it } from 'vitest';
import { toast, toastEvents, toastProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('K-4 Toast: one message with one action', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(toast.fixtures)) expect(toastProblems(fixture)).toEqual([]);
  });

  it('refuses an empty text and an action with no message', () => {
    expect(toastProblems({ closeLabel: ' ' })).toEqual(['closeLabel: the text is empty']);
    expect(toastProblems({ closeLabel: 'Close', actionLabel: 'Undo' })).toEqual([
      'actionLabel: an action needs a message',
    ]);
  });

  it('names its 2 events', () => {
    expect(toastEvents).toEqual(['action', 'dismiss']);
  });

  checkFixtures([toast]);
  checkVocabulary([toast]);
});
