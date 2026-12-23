import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeModel, makeProblems, readGroups, resolveMake } from './make-targets.mjs';

const here = join(dirname(fileURLToPath(import.meta.url)), '..');

function repo() {
  const root = mkdtempSync(join(tmpdir(), 'make-targets-'));
  mkdirSync(join(root, 'mk'));
  writeFileSync(join(root, 'Makefile'), 'include mk/help.mk\ncheck: docs.all\n\ttrue\n');
  writeFileSync(
    join(root, 'mk', 'help.mk'),
    'GROUPS := docs\nCMDS_docs := all vocab\nDEFAULT_docs := all\nX := 1\n',
  );
  writeFileSync(
    join(root, 'mk', 'docs.mk'),
    'docs.all: docs.vocab ## Run each\ndocs.vocab: ## Vocab\n\tnode a.mjs\n',
  );
  return root;
}

test('MK-1 makeModel reads the targets and the groups of Makefile and mk/*.mk', () => {
  const model = makeModel(repo());
  assert.ok(model.targets.has('check'));
  assert.ok(model.targets.has('docs.all'));
  assert.ok(model.targets.has('docs.vocab'));
  assert.equal(model.targets.has('X'), false);
  assert.deepEqual([...model.groups.get('docs').commands], ['all', 'vocab']);
  assert.equal(model.groups.get('docs').fallback, 'all');
});

test('MK-2 a group and a command resolve to the dotted target', () => {
  const model = makeModel(repo());
  assert.deepEqual(resolveMake('docs vocab', model), [
    { word: 'docs vocab', target: 'docs.vocab' },
  ]);
  assert.equal(resolveMake('docs vocab BASE=main', model)[0].target, 'docs.vocab');
});

test('MK-3 a bare group resolves to its default command', () => {
  assert.equal(resolveMake('docs', makeModel(repo()))[0].target, 'docs.all');
});

test('MK-4 help is valid at each level', () => {
  const model = makeModel(repo());
  assert.equal(resolveMake('docs help', model)[0].target, 'docs.help');
  assert.equal(resolveMake('docs vocab help', model)[0].target, 'docs.vocab');
});

test('MK-5 an unknown command, an old flat name and extra words fail', () => {
  const model = makeModel(repo());
  assert.deepEqual(makeProblems('docs nope', model), ['docs nope']);
  assert.deepEqual(makeProblems('docs-check', model), ['docs-check']);
  assert.deepEqual(makeProblems('docs vocab all', model), ['docs vocab all']);
  assert.deepEqual(makeProblems('docs help vocab', model), ['docs help vocab']);
});

test('MK-6 top-level and dotted goals are checked one by one', () => {
  const model = makeModel(repo());
  assert.deepEqual(makeProblems('check', model), []);
  assert.deepEqual(makeProblems('--no-print-directory -s docs.all docs.vocab', model), []);
  assert.deepEqual(makeProblems('docs.all nothing', model), ['nothing']);
});

test('MK-7 a repo with no help.mk has no groups', () => {
  assert.equal(readGroups('').size, 0);
});

test('MK-8 each group of this repo names its default among its commands', () => {
  const { groups, targets } = makeModel(here);
  assert.ok(groups.size > 0);
  for (const [name, group] of groups) {
    assert.ok(group.commands.has(group.fallback), `${name} default`);
    for (const command of group.commands) {
      assert.ok(targets.has(`${name}.${command}`), `${name}.${command} target`);
      assert.equal(['help', 'check', 'check-all'].includes(command), false, `${name} ${command}`);
    }
  }
});

test('MK-9 check-all runs the full form of each repo check', () => {
  const plan = execFileSync('make', ['-n', 'check-all'], { cwd: here, encoding: 'utf8' });
  for (const command of [
    'node scripts/design-check.mjs --all',
    'node scripts/vocab-check.mjs --all',
    'node scripts/spec-check.mjs --all',
    'node scripts/fixture-check.mjs',
  ])
    assert.ok(plan.includes(command), command);
});
