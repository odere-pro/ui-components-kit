import { describe, expect, it } from 'vitest';
import { emptyText } from './problems.ts';

describe('W21-8 emptyText names each text prop that is empty', () => {
  it('gives one problem for each listed key that is empty or white space', () => {
    expect(
      emptyText({ label: ' ', done: 'Copied', error: '' }, ['label', 'done', 'error']),
    ).toEqual(['label: the text is empty', 'error: the text is empty']);
  });

  it('gives no problem when each listed text has a character', () => {
    expect(emptyText({ text: 'Part 1' }, ['text'])).toEqual([]);
  });

  it('skips a listed key with no value, because the schema checks a required prop', () => {
    const props: { label: string; externalHint?: string } = { label: 'Docs' };
    expect(emptyText(props, ['label', 'externalHint'])).toEqual([]);
  });
});
