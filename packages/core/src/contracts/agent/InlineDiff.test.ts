import { describe, expect, it } from 'vitest';
import { fits } from '../schema.ts';
import {
  inlineDiff,
  inlineDiffEvents,
  inlineDiffProblems,
  type InlineDiffProps,
} from './InlineDiff.ts';

const base = inlineDiff.fixtures.default;

describe('ID-SPOKEN the InlineDiff contract gives a word for each changed line (owner answer ID-Q8 A)', () => {
  it.each(['removed', 'added'])('requires the text %s in texts', (key) => {
    const texts: Record<string, string> = { ...base.texts };
    delete texts[key];
    expect(fits(inlineDiff.props, { ...base, texts })).toContain(`props.texts.${key}: missing`);
  });

  it('gives each fixture the words Removed and Added', () => {
    for (const fixture of Object.values(inlineDiff.fixtures)) {
      expect(fixture.texts).toMatchObject({ removed: 'Removed', added: 'Added' });
    }
  });

  it('refuses an empty word', () => {
    const props: InlineDiffProps = { ...base, texts: { ...base.texts, added: '' } };
    expect(inlineDiffProblems(props)).toEqual(['texts.added: the text is empty']);
  });
});

describe('ID-UNDO the InlineDiff contract gives Undo', () => {
  it.each(['undo', 'accepted', 'rejected', 'allAccepted', 'undone'])(
    'requires the text %s in texts',
    (key) => {
      expect(inlineDiff.props.texts).toMatchObject({
        fields: { [key]: { type: 'string', optional: false } },
      });
      const texts: Record<string, string> = { ...base.texts };
      delete texts[key];
      expect(fits(inlineDiff.props, { ...base, texts })).toContain(`props.texts.${key}: missing`);
    },
  );

  it('gives each fixture the label Undo, the 2 decision words and the 2 messages', () => {
    for (const fixture of Object.values(inlineDiff.fixtures)) {
      expect(fixture.texts).toMatchObject({
        undo: 'Undo',
        accepted: 'Accepted',
        rejected: 'Rejected',
        allAccepted: 'All changes accepted',
        undone: 'Undone',
      });
    }
  });

  it('names the 4 events, with undo for a hunk that is put back', () => {
    expect(inlineDiffEvents).toEqual(['accept', 'reject', 'acceptAll', 'undo']);
  });
});

describe('ID-PROBLEMS the InlineDiff refuses props that it cannot show', () => {
  it('finds no problem in a fixture', () => {
    for (const fixture of Object.values(inlineDiff.fixtures)) {
      expect(inlineDiffProblems(fixture)).toEqual([]);
    }
  });

  it('refuses 2 hunks with the same id', () => {
    const hunk = base.hunks[0];
    if (hunk === undefined) throw new Error('the default fixture has no hunk');
    const props: InlineDiffProps = { ...base, hunks: [hunk, hunk] };
    expect(inlineDiffProblems(props)).toEqual(['hunks: the id h1 is not unique']);
    const thrice: InlineDiffProps = { ...base, hunks: [hunk, hunk, hunk] };
    expect(inlineDiffProblems(thrice)).toEqual(['hunks: the id h1 is not unique']);
  });

  it('refuses an empty text of a button', () => {
    const props: InlineDiffProps = { ...base, texts: { ...base.texts, undo: ' ' } };
    expect(inlineDiffProblems(props)).toEqual(['texts.undo: the text is empty']);
  });

  it('L-3 refuses an empty file name', () => {
    expect(inlineDiffProblems({ ...base, file: ' ' })).toEqual(['file: the text is empty']);
  });

  it('M-5 takes a hunk header as an id', () => {
    const hunks = base.hunks.map((hunk) => ({ ...hunk, id: '@@ -1,4 +1,6 @@' }));
    expect(inlineDiffProblems({ ...base, hunks })).toEqual([]);
  });

  it('refuses an empty list of hunks', () => {
    expect(inlineDiffProblems({ ...base, hunks: [] })).toEqual(['hunks: the list is empty']);
  });
});

describe('ID-COUNT the InlineDiff counts the reviewed parts (A-5)', () => {
  it('takes a text for the count and the parts that the user reviewed before', () => {
    expect(inlineDiff.props.reviewedBefore).toMatchObject({ type: 'number', optional: true });
    expect(inlineDiff.props.texts).toMatchObject({
      fields: { count: { type: 'string', optional: true } },
    });
    const count = '{reviewed} of {total} parts reviewed';
    for (const fixture of Object.values(inlineDiff.fixtures)) {
      expect(fixture.texts).toMatchObject({ count });
    }
    expect(inlineDiff.fixtures.reviewedBefore?.reviewedBefore).toBe(2);
  });

  it.each(['reviewed', 'total'])('refuses a count with no place for {%s}', (key) => {
    const count = '{reviewed} of {total}'.replace(`{${key}}`, '3');
    expect(inlineDiffProblems({ ...base, texts: { ...base.texts, count } })).toEqual([
      `texts.count: the text has no {${key}}`,
    ]);
  });

  it('refuses an empty count and a number of parts that is not whole', () => {
    expect(inlineDiffProblems({ ...base, texts: { ...base.texts, count: ' ' } })).toContain(
      'texts.count: the text is empty',
    );
    expect(inlineDiffProblems({ ...base, reviewedBefore: 1.5 })).toEqual([
      'reviewedBefore: the count is not a whole number of 0 or more',
    ]);
  });

  it('works with no count', () => {
    const texts = { ...base.texts };
    delete texts.count;
    expect(fits(inlineDiff.props, { ...base, texts })).toEqual([]);
    expect(inlineDiffProblems({ ...base, texts })).toEqual([]);
  });
});
