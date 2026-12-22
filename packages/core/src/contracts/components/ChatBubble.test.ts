import { describe, expect, it } from 'vitest';
import { chatBubble, chatBubbleProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('ChatBubble: a message of the user with the word for its writer', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(chatBubble.fixtures))
      expect(chatBubbleProblems(fixture)).toEqual([]);
  });

  it('refuses an empty author, because the place alone does not tell who wrote it', () => {
    expect(chatBubbleProblems({ author: ' ' })).toEqual(['author: the text is empty']);
  });

  checkFixtures([chatBubble]);
  checkVocabulary([chatBubble]);
});
