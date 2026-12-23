import { describe, expect, it } from 'vitest';
import { fits } from '../schema.ts';
import {
  reviewPanel,
  reviewPanelEvents,
  reviewPanelProblems,
  type ReviewPanelProps,
} from './ReviewPanel.ts';

const base = reviewPanel.fixtures.default;

describe('RP-CLOSED the ReviewPanel contract has closedLabel (owner answer CT-2b A)', () => {
  it('requires closedLabel', () => {
    expect(reviewPanel.props.closedLabel).toEqual({ type: 'string', optional: false });
    const rest: Record<string, unknown> = { ...base };
    delete rest.closedLabel;
    expect(fits(reviewPanel.props, rest)).toContain('props.closedLabel: missing');
  });

  it('gives each fixture the closed text Committed', () => {
    for (const fixture of Object.values(reviewPanel.fixtures)) {
      expect(fixture.closedLabel).toBe('Committed');
    }
  });
});

describe('RP-FILES each file is a button that shows its changes (owner answer RP-Q6 B)', () => {
  it('names the events showFile and commit', () => {
    expect(reviewPanelEvents).toEqual(['showFile', 'commit']);
  });

  it('takes an optional currentFile', () => {
    expect(reviewPanel.props.currentFile).toEqual({ type: 'string', optional: true });
    expect(fits(reviewPanel.props, { ...base, currentFile: 'src/report.test.ts' })).toEqual([]);
  });
});

describe('RP-PROBLEMS the ReviewPanel refuses props that it cannot show', () => {
  it('finds no problem in a fixture', () => {
    for (const fixture of Object.values(reviewPanel.fixtures)) {
      expect(reviewPanelProblems(fixture)).toEqual([]);
    }
  });

  it.each(['task', 'commitLabel', 'closedLabel', 'addedText', 'removedText'] as const)(
    'refuses an empty %s',
    (key) => {
      expect(reviewPanelProblems({ ...base, [key]: ' ' })).toEqual([`${key}: the text is empty`]);
    },
  );

  it('refuses a currentFile that is not in files', () => {
    const props: ReviewPanelProps = { ...base, currentFile: 'src/other.ts' };
    expect(reviewPanelProblems(props)).toEqual(['currentFile: src/other.ts is not in files']);
  });

  it('L-3 refuses an empty file name and a count that is not a whole number of 0 or more', () => {
    const files = [
      { file: 'src/report.ts', added: 4, removed: 1 },
      { file: ' ', added: -1, removed: Number.NaN },
    ];
    expect(reviewPanelProblems({ ...base, files })).toEqual([
      'files[1].file: the text is empty',
      'files[1].added: the count is not a whole number of 0 or more',
      'files[1].removed: the count is not a whole number of 0 or more',
    ]);
  });

  it('reports each file name that shows more than once', () => {
    const file = { file: 'src/report.ts', added: 1, removed: 1 };
    expect(reviewPanelProblems({ ...base, files: [file, file, file] })).toEqual([
      'files: src/report.ts shows more than once',
    ]);
  });
});

describe('RP-WORDS the ReviewPanel contract gives the spoken words of the counts', () => {
  it.each(['addedText', 'removedText'] as const)('requires %s', (key) => {
    expect(reviewPanel.props[key]).toEqual({ type: 'string', optional: false });
    const rest: Record<string, unknown> = { ...base };
    delete rest[key];
    expect(fits(reviewPanel.props, rest)).toContain(`props.${key}: missing`);
  });

  it('gives each fixture the words Added and Removed', () => {
    for (const fixture of Object.values(reviewPanel.fixtures)) {
      expect([fixture.addedText, fixture.removedText]).toEqual(['Added', 'Removed']);
    }
  });
});
