import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { planCommands } from './staged-lint.mjs';

clearGitEnv();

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

test('L-19 the staged lint fails when git cannot list the staged files', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'staged-lint-'));
  const script = fileURLToPath(new URL('./staged-lint.mjs', import.meta.url));
  const run = () => spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });
  const failed = run();
  assert.equal(failed.status, 1);
  assert.match(failed.stderr, /staged-lint: cannot list the staged files/);
  spawnSync('git', ['-C', cwd, 'init', '-q']);
  assert.equal(run().status, 0);
});

test('M-12 a staged Astro file goes to ESLint and Prettier, and starts the type check', () => {
  const file = 'packages/astro/src/components/Badge/Badge.astro';
  const plan = planCommands([file, 'docs/a.png']);
  assert.deepEqual(
    plan.map((item) => item.tool),
    ['eslint', 'prettier', 'turbo'],
  );
  assert.deepEqual(plan[0].files, [file]);
  assert.deepEqual(plan[1].files, [file]);
  assert.ok(plan[2].flags.includes('typecheck'));
  assert.ok(plan[2].flags.includes('--filter=@odere-pro/ui-components-kit-astro'));
  assert.ok(!planCommands(['packages/core/src/a.ts']).some((item) => item.tool === 'turbo'));
});

test('a staged Svelte file goes to ESLint and Prettier, and starts the type check of its library only', () => {
  const file = 'packages/svelte/src/components/Badge/Badge.svelte';
  const plan = planCommands([file, 'docs/a.png']);
  assert.deepEqual(
    plan.map((item) => item.tool),
    ['eslint', 'prettier', 'turbo'],
  );
  assert.deepEqual(plan[0].files, [file]);
  assert.deepEqual(plan[1].files, [file]);
  const filters = (files) =>
    planCommands(files)
      .find((item) => item.tool === 'turbo')
      ?.flags.filter((flag) => flag.startsWith('--filter='));
  assert.deepEqual(filters([file]), ['--filter=@odere-pro/ui-components-kit-svelte']);
  assert.deepEqual(filters([file, 'packages/astro/src/form/A.astro']), [
    '--filter=@odere-pro/ui-components-kit-astro',
    '--filter=@odere-pro/ui-components-kit-svelte',
  ]);
  assert.equal(filters(['fixtures/sveltekit-app/src/routes/+page.svelte']), undefined);
});

test('a staged .ts or .tsx file of React starts the type check of React only', () => {
  for (const file of [
    'packages/react/src/components/Badge/Badge.tsx',
    'packages/react/src/checked.ts',
  ]) {
    const turbo = planCommands([file]).find((item) => item.tool === 'turbo');
    assert.deepEqual(
      turbo?.flags.filter((flag) => flag.startsWith('--filter=')),
      ['--filter=@odere-pro/ui-components-kit-react'],
      file,
    );
  }
  for (const file of ['packages/react/README.md', 'fixtures/react/a.tsx'])
    assert.ok(!planCommands([file]).some((item) => item.tool === 'turbo'), file);
});
