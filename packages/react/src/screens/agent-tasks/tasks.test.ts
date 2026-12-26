import { agentStates } from '@odere-pro/ui-components-kit-core';
import { describe, expect, it } from 'vitest';
import { tasks } from './data.ts';
import { countIn, figuresOf, stateOf, summaryOf } from './tasks.ts';

const placed = tasks.map((task) => ({ task, phase: task.phases[0] }));
const states = placed.map(({ phase }) => stateOf(phase));

describe('the tasks of the agents', () => {
  it('start in each of the 4 states', () => {
    expect([...new Set(states)].sort()).toEqual([...agentStates].sort());
    expect(agentStates.reduce((sum, state) => sum + countIn(states, state), 0)).toBe(
      countIn(states, ''),
    );
  });

  it('give figures that follow a commit', () => {
    const valuesOf = (all: typeof placed) => figuresOf(all).map(({ value }) => value);
    expect(valuesOf(placed)).toEqual(['5', '2', '7', '50']);
    const after = placed.map((one) =>
      one.task.id === 'delivery-day' ? { ...one, phase: 'done' as const } : one,
    );
    expect(valuesOf(after)).toEqual(['4', '1', '5', '46']);
  });

  it('writes 1 file and 2 files in the right form', () => {
    const task = tasks.find(({ id }) => id === 'delivery-day');
    expect(task && summaryOf(task)).toMatchObject({
      duration: '55 s',
      texts: { filesRead: '{count} files read', commands: '{count} command' },
    });
  });
});
