import { describe, expect, it } from 'vitest';
import { fits } from '../schema.ts';
import {
  changePreview,
  changePreviewEvents,
  changePreviewProblems,
  changePreviewState,
} from './ChangePreview.ts';

const base = changePreview.fixtures.default;

describe('CP-TITLE the ChangePreview contract has a title (owner answer CT-2d A)', () => {
  it('requires the title', () => {
    expect(changePreview.props.title).toEqual({ type: 'string', optional: false });
    const rest: Record<string, unknown> = { ...base };
    delete rest.title;
    expect(fits(changePreview.props, rest)).toContain('props.title: missing');
  });

  it('gives each fixture a title', () => {
    for (const fixture of Object.values(changePreview.fixtures)) {
      expect(fixture.title.trim()).not.toBe('');
    }
  });

  it('names the 2 events', () => {
    expect(changePreviewEvents).toEqual(['apply', 'discard']);
  });
});

describe('CP-PROBLEMS the ChangePreview refuses props that it cannot show', () => {
  it('finds no problem in a fixture', () => {
    for (const fixture of Object.values(changePreview.fixtures)) {
      expect(changePreviewProblems(fixture)).toEqual([]);
    }
  });

  it.each([
    'title',
    'file',
    'applyLabel',
    'discardLabel',
    'acceptedText',
    'rejectedText',
    'removedText',
    'addedText',
  ] as const)('refuses an empty %s', (key) => {
    expect(changePreviewProblems({ ...base, [key]: ' ' })).toEqual([`${key}: the text is empty`]);
  });

  it('allows an empty list of lines', () => {
    expect(changePreviewProblems({ ...base, lines: [] })).toEqual([]);
  });
});

describe('CP-DECISION the ChangePreview shows the decision (owner answer CP-Q3 A)', () => {
  it('takes an optional decision of accepted or rejected', () => {
    expect(changePreview.props.decision).toMatchObject({
      type: 'enum',
      values: ['accepted', 'rejected'],
      optional: true,
    });
    expect(fits(changePreview.props, { ...base, decision: 'pending' })).not.toEqual([]);
  });

  it('requires a word for each decision and each changed line', () => {
    for (const key of ['acceptedText', 'rejectedText', 'removedText', 'addedText'] as const) {
      const rest: Record<string, unknown> = { ...base };
      delete rest[key];
      expect(fits(changePreview.props, rest)).toContain(`props.${key}: missing`);
    }
  });

  it.each(['accepted', 'rejected'] as const)('has a fixture %s', (decision) => {
    expect(changePreview.fixtures[decision]?.decision).toBe(decision);
    expect(fits(changePreview.props, changePreview.fixtures[decision])).toEqual([]);
  });
});

describe('CP-FILE the file name is optional (CP-Q7)', () => {
  it('takes a change with no file name and refuses an empty one', () => {
    const rest: Partial<typeof base> = { ...base };
    delete rest.file;
    expect(fits(changePreview.props, rest)).toEqual([]);
    expect(changePreviewProblems(rest as typeof base)).toEqual([]);
    expect(changePreviewProblems({ ...base, file: '' })).toEqual(['file: the text is empty']);
  });
});

describe('CP-AGENT the state of the agent follows the decision (AgentLine Q-4 B)', () => {
  it('waits for input until the user decides, and is done after each decision', () => {
    expect(changePreviewState(undefined)).toBe('waiting-for-input');
    expect(changePreviewState('accepted')).toBe('done');
    expect(changePreviewState('rejected')).toBe('done');
  });

  it('takes a change with no agent line and refuses each empty text of the line', () => {
    const rest: Partial<typeof base> = { ...base };
    delete rest.agentLine;
    expect(fits(changePreview.props, rest)).toEqual([]);
    expect(changePreviewProblems(rest as typeof base)).toEqual([]);
    const agentLine = {
      label: '',
      stateLabels: { 'waiting-for-input': ' ', done: '' },
      time: '',
    };
    expect(changePreviewProblems({ ...base, agentLine })).toEqual([
      'agentLine.label: the text is empty',
      'agentLine.time: the text is empty',
      'agentLine.stateLabels.waiting-for-input: the text is empty',
      'agentLine.stateLabels.done: the text is empty',
    ]);
  });
});
