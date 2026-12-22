import { test } from 'vitest';
import assert from 'node:assert/strict';
import * as entry from './index.ts';

test('L-5 the entry holds no export that only a test used', () => {
  const removed = {
    charts: ['parseGoal', 'firstNumber', 'percent', 'roundHalfEven'],
    csvTable: ['bindCsvTable', 'sortRows', 'toRecords'],
  };
  assert.equal('classNames' in entry, false);
  for (const [space, names] of Object.entries(removed)) {
    const held = Object.keys((entry as Record<string, object>)[space] ?? {});
    assert.equal(held.length > 0, true);
    assert.deepEqual(
      names.filter((name) => held.includes(name)),
      [],
    );
  }
});
