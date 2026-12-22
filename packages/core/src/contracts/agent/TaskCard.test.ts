import { describe, expect, it } from 'vitest';
import { fits } from '../schema.ts';
import { taskCard, taskCardEvents, taskCardProblems, type TaskCardProps } from './TaskCard.ts';

const base = taskCard.fixtures.default;

describe('TC-TEXTS the TaskCard contract gives the text of each dt', () => {
  it.each(['age', 'branch', 'diffSize', 'added', 'removed'])(
    'requires the text %s in texts',
    (key) => {
      expect(taskCard.props.texts).toMatchObject({
        fields: { [key]: { type: 'string', optional: false } },
      });
      const texts: Record<string, string> = { ...base.texts };
      delete texts[key];
      expect(fits(taskCard.props, { ...base, texts })).toContain(`props.texts.${key}: missing`);
    },
  );

  it('gives each fixture the 3 dt texts', () => {
    for (const fixture of Object.values(taskCard.fixtures)) {
      expect(fixture.texts).toEqual({
        age: 'Age',
        branch: 'Branch',
        diffSize: 'Diff size',
        added: 'Added',
        removed: 'Removed',
      });
    }
  });
});

describe('TC-EVENTS the TaskCard sends one event', () => {
  it('names the event review', () => {
    expect(taskCardEvents).toEqual(['review']);
  });
});

describe('TC-PROBLEMS the TaskCard refuses empty texts', () => {
  it('finds no problem in a fixture', () => {
    for (const fixture of Object.values(taskCard.fixtures)) {
      expect(taskCardProblems(fixture)).toEqual([]);
    }
  });

  it.each(['title', 'stateLabel', 'age', 'branch', 'openLabel'] as const)(
    'reports an empty %s',
    (key) => {
      const props: TaskCardProps = { ...base, [key]: ' ' };
      expect(taskCardProblems(props)).toEqual([`${key}: the text is empty`]);
    },
  );

  it.each(['age', 'branch', 'diffSize', 'added', 'removed'] as const)(
    'reports an empty texts.%s',
    (key) => {
      const props: TaskCardProps = { ...base, texts: { ...base.texts, [key]: '' } };
      expect(taskCardProblems(props)).toEqual([`texts.${key}: the text is empty`]);
    },
  );

  it('reports a negative or broken count', () => {
    expect(taskCardProblems({ ...base, added: -1 })).toEqual([
      'added: the count is not a whole number of 0 or more',
    ]);
    expect(taskCardProblems({ ...base, removed: 1.5 })).toEqual([
      'removed: the count is not a whole number of 0 or more',
    ]);
  });
});
