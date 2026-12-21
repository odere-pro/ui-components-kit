import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { addedLines, editResult, vocabReasons } from './vocab-edit.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const env = Object.fromEntries(
  Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')),
);

function root(files = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'vocab-edit-'));
  mkdirSync(join(dir, 'docs', 'standard'), { recursive: true });
  writeFileSync(
    join(dir, 'docs', 'standard', 'vocabulary-groups.csv'),
    'group,holds,checks\nvariant,A look,name; value\ncomponent,A component,prose; name\n',
  );
  writeFileSync(
    join(dir, 'docs', 'standard', 'vocabulary.csv'),
    'term,group,definition,do_not_use\nchip,variant,A look,pill\nBadge,component,A label,ThemeToggle\n',
  );
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

const edit = (path, oldString, newString) => ({
  tool_name: 'Edit',
  tool_input: { file_path: path, old_string: oldString, new_string: newString },
});

test('VE-1 addedLines gives the lines of the new text that the old text does not have', () => {
  assert.deepEqual([...addedLines('a\nb\nc\n', 'c\na\nx\nb\n')], [3]);
  assert.deepEqual([...addedLines('', 'a\nb')], [1, 2]);
  assert.deepEqual([...addedLines('a\na\n', 'a\na\na\n')], [3]);
});

test('VE-2 editResult builds the file after a Write, an Edit, a replace-all Edit and a MultiEdit', () => {
  assert.equal(editResult({ tool_name: 'Write', tool_input: { content: 'new' } }, 'old'), 'new');
  assert.equal(editResult(edit('f', 'b', 'x'), 'a b b'), 'a x b');
  const all = {
    tool_name: 'Edit',
    tool_input: { old_string: 'b', new_string: 'x', replace_all: true },
  };
  assert.equal(editResult(all, 'a b b'), 'a x x');
  const multi = {
    tool_name: 'MultiEdit',
    tool_input: {
      edits: [
        { old_string: 'a', new_string: 'b' },
        { old_string: 'b c', new_string: 'd' },
      ],
    },
  };
  assert.equal(editResult(multi, 'a c'), 'd');
  assert.equal(editResult(edit('f', 'missing', 'x'), 'a'), null);
});

test('VE-3 an edit that adds a Do not use word gives a DS-4 reason with the term', () => {
  const dir = root({ 'docs/a.md': '# A\n\nText.\n' });
  const reasons = vocabReasons(
    edit(join(dir, 'docs/a.md'), 'Text.', 'Text.\nSet `pill` here.'),
    dir,
    'docs/a.md',
  );
  assert.equal(reasons.length, 1);
  assert.match(reasons[0], /^DS-4: the change to docs\/a\.md uses a "Do not use" word/);
  assert.match(reasons[0], /line 4: 'pill', use 'chip' \(name\)/);
});

test('VE-3 an edit passes when the old lines hold a Do not use word and the new lines do not', () => {
  const dir = root({ 'docs/a.md': 'The ThemeToggle.\nText.\n' });
  assert.deepEqual(
    vocabReasons(edit(join(dir, 'docs/a.md'), 'Text.', 'Clean text.'), dir, 'docs/a.md'),
    [],
  );
});

test('VE-3 an edit passes outside the scope, on a missing vocabulary and on a broken vocabulary', () => {
  const dir = root({ 'scripts/t.mjs': '' });
  const write = (path) => ({
    tool_name: 'Write',
    tool_input: { file_path: path, content: "const a = 'pill';\n" },
  });
  assert.deepEqual(vocabReasons(write(join(dir, 'scripts/t.mjs')), dir, 'scripts/t.mjs'), []);
  const bare = mkdtempSync(join(tmpdir(), 'vocab-bare-'));
  assert.deepEqual(vocabReasons(write(join(bare, 'docs/a.ts')), bare, 'docs/a.ts'), []);
  writeFileSync(join(dir, 'docs', 'standard', 'vocabulary.csv'), 'broken\n');
  assert.deepEqual(vocabReasons(write(join(dir, 'packages/a.ts')), dir, 'packages/a.ts'), []);
});

test('VE-4 the Claude Code hook blocks an edit that adds a Do not use word, with exit 2', () => {
  const dir = root({ 'packages/a.ts': 'export const a = 1;\n' });
  const event = edit(join(dir, 'packages/a.ts'), 'export const a = 1;', "export const a = 'pill';");
  const run = (input) =>
    spawnSync(process.execPath, [join(here, 'hook-redlines.mjs')], {
      input: JSON.stringify(input),
      env: { ...env, CLAUDE_PROJECT_DIR: dir },
      encoding: 'utf8',
    });
  const blocked = run(event);
  assert.equal(blocked.status, 2);
  assert.match(blocked.stderr, /DS-4: the change to packages\/a\.ts/);
  assert.equal(
    run(edit(join(dir, 'packages/a.ts'), 'export const a = 1;', "export const a = 'chip';")).status,
    0,
  );
});
