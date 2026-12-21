import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { clearGitEnv } from './git-env.mjs';
import { lintText, tokenNames } from './token-lint.mjs';
import { TOKEN_FILE } from './figma-check.mjs';

const script = join(dirname(fileURLToPath(import.meta.url)), 'token-lint.mjs');
const env = clearGitEnv({ ...process.env });

const tokens = {
  primitive: { ink: { 900: { $value: '#1A1A1A', $type: 'color' } } },
  semantic: {
    space: { $type: 'spacing', 1: { $value: '4px' }, 2: { $value: '8px' } },
    color: { agent: { 'pass-wash': { $value: '#E8F3EC', $type: 'color' } } },
  },
  light: { color: { text: { $value: '{ink.900}', $type: 'color' } } },
  $themes: [
    {
      name: 'light',
      selectedTokenSets: { primitive: 'source', semantic: 'enabled', light: 'enabled' },
    },
  ],
  $metadata: { tokenSetOrder: ['primitive', 'semantic', 'light'] },
};

const STYLE = 'packages/x/a.css';
const BASE_CSS = '.ui-a {\n  color: var(--ui-color-old);\n  gap: var(--ui-space-1);\n}\n';

const made = [];
after(() => made.forEach((root) => rmSync(root, { recursive: true, force: true })));

function repo({ withTokens = true } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'token-lint-'));
  made.push(root);
  const git = (...args) =>
    spawnSync(
      'git',
      [
        '-C',
        root,
        '-c',
        'user.name=t',
        '-c',
        'user.email=t@t.t',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      { env, encoding: 'utf8' },
    );
  git('init', '-q', '-b', 'main');
  mkdirSync(join(root, 'packages/x'), { recursive: true });
  mkdirSync(join(root, 'docs'), { recursive: true });
  if (withTokens) {
    mkdirSync(join(root, dirname(TOKEN_FILE)), { recursive: true });
    writeFileSync(join(root, TOKEN_FILE), JSON.stringify(tokens));
  }
  writeFileSync(join(root, STYLE), BASE_CSS);
  git('add', '.');
  git('commit', '-q', '-m', 'base');
  git('checkout', '-q', '-b', 'work');
  return root;
}

const run = (root, ...args) =>
  spawnSync(process.execPath, [script, '--root', root, '--base', 'main', ...args], {
    env,
    encoding: 'utf8',
  });

test('TL-1 a changed line that names a token of tokens.json passes', () => {
  const root = repo();
  writeFileSync(
    join(root, STYLE),
    BASE_CSS.replace(
      '}\n',
      '  padding: var(--ui-space-2, 8px);\n  color: var(--ui-color-text);\n}\n',
    ),
  );
  const result = run(root);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stderr, /1 files, 0 findings/);
});

test('TL-2 a changed line that names no token fails with the file, the line and the name', () => {
  const root = repo();
  writeFileSync(
    join(root, STYLE),
    BASE_CSS.replace('}\n', '  border-color: var(--ui-color-edge);\n}\n'),
  );
  writeFileSync(join(root, 'packages/x/b.tsx'), 'export const s = { gap: "var(--ui-space-9)" };\n');
  const result = run(root);
  assert.equal(result.status, 1);
  assert.deepEqual(result.stdout.trim().split('\n'), [
    `${STYLE}:4: --ui-color-edge is not a token of ${TOKEN_FILE}`,
    `packages/x/b.tsx:1: --ui-space-9 is not a token of ${TOKEN_FILE}`,
  ]);
});

test('TL-3 an unchanged line is not read, and --all reads it', () => {
  const root = repo();
  writeFileSync(join(root, STYLE), BASE_CSS.replace('}\n', '  margin: var(--ui-space-2);\n}\n'));
  const changed = run(root);
  assert.equal(changed.status, 0, changed.stdout);
  assert.doesNotMatch(changed.stdout, /color-old/);
  const all = run(root, '--all');
  assert.equal(all.status, 1);
  assert.match(all.stdout, new RegExp(`${STYLE}:2: --ui-color-old`));
});

test('TL-4 a file outside packages/ and a file that is not code are not read', () => {
  const root = repo();
  writeFileSync(join(root, 'docs/a.css'), '.a { color: var(--ui-nope); }\n');
  writeFileSync(join(root, 'packages/x/notes.md'), 'Use var(--ui-nope).\n');
  assert.equal(run(root).status, 0);
});

test('TL-5 the token names are the paths with dashes, and a built name is skipped', () => {
  const names = tokenNames(tokens);
  assert.ok(names.has('--ui-color-agent-pass-wash'));
  assert.ok(names.has('--ui-space-1'));
  assert.ok(names.has('--ui-ink-900'));
  const text = [
    'a { color: var( --ui-color-text ); }',
    'const v = `var(--ui-${name})`;',
    'const w = `var(--ui-color-${tone})`;',
    'b { color: var(--ui-color-gone); }',
  ].join('\n');
  assert.deepEqual(
    lintText('a.css', text, 'all', names).map((item) => `${item.line} ${item.name}`),
    ['4 --ui-color-gone'],
  );
  assert.deepEqual(lintText('a.css', text, new Set([1, 2]), names), []);
});

test('TL-6 a missing tokens.json exits 0, a bad option exits 2', () => {
  const root = repo({ withTokens: false });
  writeFileSync(join(root, STYLE), BASE_CSS.replace('}\n', '  color: var(--ui-nope);\n}\n'));
  const result = run(root);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /tokens\.json is missing, nothing to check/);
  assert.equal(run(root, '--nope').status, 2);
});
