import { test } from 'vitest';
import assert from 'node:assert/strict';
import { group, read, resolve, section } from './testing/rules.js';

const rule = section(read('docs/design/agent-parts.md'), '## Agent aura (A-4)');
const found = (pattern: RegExp): number => {
  const match = pattern.exec(rule);
  assert.ok(match, `A-4 has no ${String(pattern)}`);
  return Number(match[1]);
};

const values = {
  'aura.turn': `${String(found(/one turn in (\d+) s/) * 1000)}ms`,
  'aura.pulse': `${String(found(/and back in (\d+) s/) * 1000)}ms`,
  'aura.motion': `${String(found(/motion stops after (\d+) s/) * 1000)}ms`,
  'aura.rest': found(/opacity goes from (\d+)%/) / 100,
  'aura.peak': found(/to (\d+)% and back/) / 100,
  'aura.edge': found(/at (\d+)% of its strength/) / 100,
  'aura.blur': `${String(found(/a blur of (\d+) px/))}px`,
};

test('A-4 each aura token has the value of the rule, and no other aura token is there', () => {
  assert.deepEqual(group('aura').sort(), Object.keys(values).sort());
  for (const [path, value] of Object.entries(values))
    assert.equal(resolve(path).$value, value, path);
});

test('A-4 the pulse stops at the time when the line stops turning', () => {
  assert.equal(found(/It pulses for (\d+) s/), found(/motion stops after (\d+) s/));
});
