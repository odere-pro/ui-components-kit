import { describe, expect, it } from 'vitest';
import { fits } from '../schema.ts';
import {
  taskCard,
  taskCardEvents,
  taskCardFiles,
  taskCardProblems,
  type TaskCardProps,
} from './TaskCard.ts';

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

  it('gives each fixture the 3 dt texts, and the word of the agent only with an agent', () => {
    for (const fixture of Object.values(taskCard.fixtures)) {
      expect(fixture.texts).toEqual({
        ...('agent' in fixture && { agent: 'Agent' }),
        age: 'Age',
        branch: 'Branch',
        diffSize: 'Diff size',
        added: 'Added',
        removed: 'Removed',
        filesChanged: 'in {count} files',
      });
    }
  });
});

describe('TC-FILES the number of files is optional (A-5)', () => {
  it('puts the count in the text', () => {
    expect(taskCardFiles(base)).toBe('in 2 files');
  });

  it('gives no text when the number of files is not set', () => {
    expect(taskCard.props.filesChanged).toMatchObject({ type: 'number', optional: true });
    expect(taskCard.fixtures.done).not.toHaveProperty('filesChanged');
    expect(taskCardFiles(taskCard.fixtures.done)).toBeUndefined();
  });

  it('refuses a broken count, and a text with no {count}', () => {
    const { filesChanged, ...texts } = base.texts;
    expect(filesChanged).toBe('in {count} files');
    expect(taskCardProblems({ ...base, filesChanged: 0.5 })).toEqual([
      'filesChanged: the count is not a whole number of 0 or more',
    ]);
    expect(taskCardProblems({ ...base, texts })).toEqual([]);
    expect(taskCardFiles({ filesChanged: 2, texts })).toBeUndefined();
    expect(
      taskCardProblems({ ...base, texts: { ...texts, filesChanged: 'in some files' } }),
    ).toEqual(['texts.filesChanged: the text has no {count}']);
  });
});

describe('C-8 the name of the agent is optional (A-5)', () => {
  it('takes a name with its hidden word, and no name', () => {
    expect(taskCard.props.agent).toMatchObject({ type: 'string', optional: true });
    expect(taskCard.fixtures.default).not.toHaveProperty('agent');
    for (const agent of [undefined, '', ' '])
      expect(taskCardProblems({ ...base, ...(agent !== undefined && { agent }) })).toEqual([]);
  });

  it('refuses a name with no hidden word', () => {
    expect(taskCardProblems({ ...base, agent: 'agent-2' })).toEqual([
      'texts.agent: the name of an agent needs its hidden word',
    ]);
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
