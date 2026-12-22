import { describe, expect, it } from 'vitest';
import { fits } from '../index.ts';
import { progressLog, progressLogProblems } from './ProgressLog.ts';
import { agentStates, stateLabels } from './states.ts';

describe('W24-5 ProgressLog contract gives each row its words', () => {
  it('has the required prop stateLabels, with one word for each of the 4 agent states', () => {
    const field = progressLog.props.stateLabels;
    expect(field.optional).toBe(false);
    expect(Object.keys(field.fields)).toEqual([...agentStates]);
  });

  it('has the required prop callLabels, with the labels of the input and the output', () => {
    const field = progressLog.props.callLabels;
    expect(field.optional).toBe(false);
    expect(Object.keys(field.fields)).toEqual(['input', 'output']);
  });

  it('lets a call say that its output is code', () => {
    const call = progressLog.props.steps.of.fields.call;
    expect(call.fields.outputIsCode).toEqual({ type: 'boolean', optional: true });
  });

  it('lets a step give its command and its run time, for the row of A-5', () => {
    const { fields } = progressLog.props.steps.of;
    expect(fields.command).toEqual({ type: 'string', optional: true });
    expect(fields.duration).toEqual({ type: 'string', optional: true });
  });

  it('gives each fixture the state words of the vocabulary and the call labels', () => {
    for (const fixture of Object.values(progressLog.fixtures)) {
      expect(fixture.stateLabels).toEqual(stateLabels);
      expect(fixture.callLabels).toEqual({ input: 'Input', output: 'Output' });
    }
  });

  it('refuses a log with no state words', () => {
    const rest = Object.fromEntries(
      Object.entries(progressLog.fixtures.default).filter(([key]) => key !== 'stateLabels'),
    );
    expect(fits(progressLog.props, rest)).toContain('props.stateLabels: missing');
  });
});

describe('L-4 the ProgressLog refuses props that it cannot show', () => {
  const base = progressLog.fixtures.default;

  it('finds no problem in a fixture', () => {
    for (const fixture of Object.values(progressLog.fixtures)) {
      expect(progressLogProblems(fixture)).toEqual([]);
    }
  });

  it('refuses an empty command and an empty run time of a step', () => {
    const steps = [
      { id: 's1', title: 'Read the report', state: 'done' as const, command: ' ' },
      { id: 's2', title: 'Count the open orders', state: 'working' as const, duration: '' },
    ];
    expect(progressLogProblems({ ...base, steps })).toEqual([
      'steps.0.command: the text is empty',
      'steps.1.duration: the text is empty',
    ]);
  });

  it('refuses an empty label, state word and call label', () => {
    expect(
      progressLogProblems({
        ...base,
        label: '',
        stateLabels: { ...base.stateLabels, 'waiting-for-input': ' ' },
        callLabels: { input: 'Input', output: '' },
      }),
    ).toEqual([
      'label: the text is empty',
      'stateLabels.waiting-for-input: the text is empty',
      'callLabels.output: the text is empty',
    ]);
  });
});
