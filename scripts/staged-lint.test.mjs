import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planCommands } from './staged-lint.mjs';

test('F-4 planCommands sends each staged file to the tool that checks it', () => {
  const plan = planCommands(['a.mjs', 'b.ts', 'c.css', 'd.md', 'e.png', 'f.json']);
  assert.deepEqual(
    plan.map((item) => item.tool),
    ['eslint', 'stylelint', 'prettier'],
  );
  assert.deepEqual(plan[0].files, ['a.mjs', 'b.ts']);
  assert.deepEqual(plan[1].files, ['c.css']);
  assert.deepEqual(plan[2].files, ['a.mjs', 'b.ts', 'c.css', 'd.md', 'f.json']);
});

test('F-4 planCommands gives no command when no staged file is checkable', () => {
  assert.deepEqual(planCommands(['e.png']), []);
  assert.deepEqual(planCommands([]), []);
});

test('F-17 planCommands sends staged TypeScript files to ESLint', () => {
  const plan = planCommands(['a.ts', 'b.tsx', 'c.mts', 'd.css']);
  assert.deepEqual(plan[0], {
    tool: 'eslint',
    flags: ['--no-warn-ignored'],
    files: ['a.ts', 'b.tsx', 'c.mts'],
  });
});
