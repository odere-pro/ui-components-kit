import { describe, expect, it } from 'vitest';
import {
  agents,
  allSteps,
  pathsOf,
  seriesKeys,
  steps,
  topOf,
  withColours,
  withOther,
} from './chart-data.ts';

const line = (label: string, ...values: number[]) => ({ label, values });

describe('the series of the Charts page', () => {
  it('keeps the largest lines and adds the others together on each day', () => {
    const lines = [line('a', 1, 2), line('b', 9, 9), line('c', 5, 5), line('d', 2, 1)];
    expect(withOther(lines, 3)).toEqual([
      line('b', 9, 9),
      line('c', 5, 5),
      { label: 'Other (2)', values: [3, 3] },
    ]);
  });

  it('changes nothing when each line has a colour', () => {
    const lines = [line('small', 1), line('large', 9)];
    expect(withOther(lines)).toEqual(lines);
  });

  it('brings the 8 agents of the page down to 1 line for each colour', () => {
    expect(agents.length).toBeGreaterThan(seriesKeys.length);
    expect(withColours(withOther(agents)).map(({ key }) => key)).toEqual(seriesKeys);
  });

  it('refuses more lines than colours', () => {
    expect(() => withColours(agents)).toThrow('6 series colours');
  });

  it('draws a low line low when 2 charts share 1 scale', () => {
    const [high, low] = [line('a', 0, 10), line('b', 0, 5)];
    const top = topOf([high, low]);
    expect(pathsOf([high], top)).toEqual(['M0.00 100.00L100.00 0.00']);
    expect(pathsOf([low], top)).toEqual(['M0.00 100.00L100.00 50.00']);
  });

  it('shows a total that is the sum of its steps', () => {
    expect(allSteps).toBe(1.6);
    expect(steps.map(({ value }) => value)).toEqual([0.5, 1.1]);
  });

  it('draws 0 at the bottom and the highest value at the top, also with no line', () => {
    expect(pathsOf([line('a', 0, 10)])).toEqual(['M0.00 100.00L100.00 0.00']);
    expect(pathsOf([])).toEqual([]);
  });
});
