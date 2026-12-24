import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

const lint = async (filePath, code) => {
  const { ESLint } = await import('eslint');
  const eslint = new ESLint({ cwd: ROOT });
  const [result] = await eslint.lintText(code, { filePath });
  return result.messages.filter((message) => message.ruleId?.startsWith('boundaries/'));
};

const status = () =>
  execFileSync('git', ['status', '--porcelain', '--', 'packages/'], {
    cwd: ROOT,
    encoding: 'utf8',
  });

test('F-15 tokens may not import from css', async () => {
  const before = status();
  const messages = await lint(
    'packages/tokens/src/virtual.ts',
    "import { x } from '../../css/src/index.ts';\nexport const y = x;\n",
  );
  assert.ok(messages.length >= 1);
  assert.equal(status(), before);
});

test('F-15 core may import from tokens', async () => {
  const messages = await lint(
    'packages/core/src/virtual.ts',
    "import { x } from '../../tokens/src/index.ts';\nexport const y = x;\n",
  );
  assert.deepEqual(messages, []);
});

test('F-15 a library may import from core', async () => {
  const messages = await lint(
    'packages/astro/src/virtual.ts',
    "import { x } from '../../core/src/index.ts';\nexport const y = x;\n",
  );
  assert.deepEqual(messages, []);
});

test('F-15 core may not import from a library', async () => {
  const messages = await lint(
    'packages/core/src/virtual.ts',
    "import { x } from '../../astro/src/index.ts';\nexport const y = x;\n",
  );
  assert.ok(messages.length >= 1);
});

for (const [from, to] of [
  ['svelte', 'astro'],
  ['astro', 'svelte'],
])
  test(`F-15 the ${from} library may not import from the ${to} library`, async () => {
    const messages = await lint(
      `packages/${from}/src/virtual.ts`,
      `import { x } from '../../${to}/src/index.ts';\nexport const y = x;\n`,
    );
    assert.ok(messages.length >= 1);
  });

test('F-15 the rule holds when lint runs inside a package folder', async () => {
  const { ESLint } = await import('eslint');
  const eslint = new ESLint({ cwd: `${ROOT}packages/tokens` });
  const [result] = await eslint.lintText(
    "import { x } from '../../css/src/index.ts';\nexport const y = x;\n",
    { filePath: `${ROOT}packages/tokens/src/virtual.ts` },
  );
  assert.ok(result.messages.some((message) => message.ruleId === 'boundaries/dependencies'));
});
