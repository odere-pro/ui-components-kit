import { describe, expect, it } from 'vitest';
import { fits } from '../index.ts';
import { toolCallCard, toolCallCardProblems } from './ToolCallCard.ts';

describe('W24-4 ToolCallCard contract', () => {
  it('has the 8 props of the spec, with outputIsCode an optional boolean', () => {
    expect(Object.keys(toolCallCard.props).sort()).toEqual(
      [
        'input',
        'inputLabel',
        'output',
        'outputIsCode',
        'outputLabel',
        'state',
        'stateLabel',
        'tool',
      ].sort(),
    );
    expect(toolCallCard.props.outputIsCode).toEqual({ type: 'boolean', optional: true });
    expect(toolCallCard.props.output.optional).toBe(true);
    expect(toolCallCard.props.outputLabel.optional).toBe(true);
  });

  it('has a working fixture with no output and no output label', () => {
    const fixture = toolCallCard.fixtures.working;
    expect(fixture?.state).toBe('working');
    expect(fixture).not.toHaveProperty('output');
    expect(fixture).not.toHaveProperty('outputLabel');
  });

  it('has a long fixture with an input of 120 characters and an output of 10 lines', () => {
    const fixture = toolCallCard.fixtures.long;
    expect(fixture?.input).toHaveLength(120);
    expect(fixture?.output?.split('\n')).toHaveLength(10);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(toolCallCard.fixtures)) {
      expect(fits(toolCallCard.props, fixture)).toEqual([]);
      expect(toolCallCardProblems(fixture)).toEqual([]);
    }
  });

  it('needs an output label when the output has a value', () => {
    const props = { ...toolCallCard.fixtures.default, outputLabel: undefined };
    expect(toolCallCardProblems(props)).toEqual(['outputLabel: an output needs its label']);
    expect(toolCallCardProblems({ ...props, outputLabel: ' ' })).toContain(
      'outputLabel: an output needs its label',
    );
  });

  it('counts an empty output as no output, so it needs no label', () => {
    const props = { ...toolCallCard.fixtures.default, output: '' };
    delete props.outputLabel;
    expect(toolCallCardProblems(props)).toEqual([]);
  });

  it('refuses an empty tool, state word or input label', () => {
    expect(
      toolCallCardProblems({
        ...toolCallCard.fixtures.working,
        tool: '',
        stateLabel: ' ',
        inputLabel: '',
      }),
    ).toEqual([
      'tool: the text is empty',
      'stateLabel: the text is empty',
      'inputLabel: the text is empty',
    ]);
  });
});
