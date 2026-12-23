import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCsv, loadGroups, loadVocab, keepList, readKeep, writeKeep } from './vocab-data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const HEADER = 'term,group,definition,do_not_use';
const csv = (...rows) => [HEADER, ...rows].join('\n') + '\n';
const groups = loadGroups(
  [
    'group,holds,checks',
    'component,A component,prose; name',
    'anatomy,A part,name; path',
    'state,A state,name; value',
    'variant,A look,name; value',
  ].join('\n') + '\n',
);
const load = (text) => loadVocab(text, groups);

test('V-6 loadGroups reads each group and its checks, and fails on a check that the code does not know', () => {
  assert.deepEqual(groups.errors, []);
  assert.deepEqual(groups.checks.get('anatomy'), ['name', 'path']);
  const bad = loadGroups('group,holds,checks\nx,y,colour\nx,y,name\n');
  assert.match(bad.errors.join('\n'), /line 2: check "colour"/);
  assert.match(bad.errors.join('\n'), /line 3: group "x" is also on line 2/);
  assert.match(loadGroups('a,b\n').errors[0], /header/);
});

test('V-1 parseCsv reads quotes, doubled quotes, commas and CRLF', () => {
  const rows = parseCsv('a,"b, c","say ""hi"""\r\nd,e,f\r\n');
  assert.deepEqual(rows, [
    ['a', 'b, c', 'say "hi"'],
    ['d', 'e', 'f'],
  ]);
});

test('V-1 parseCsv fails on a quote that does not close', () => {
  assert.throws(() => parseCsv('a,"b\n'), /quote/);
});

test('V-2 loadVocab fails on a wrong header', () => {
  assert.match(load('term,group\nA,component\n').errors.join('\n'), /header/);
});

test('V-2 loadVocab fails on a group or a cell count that is not in the schema', () => {
  const { errors } = load(csv('A,widget,def,', 'C,component,def'));
  assert.equal(errors.length, 2);
  assert.match(errors[0], /line 2: group "widget"/);
  assert.match(errors[1], /line 3: 4 cells/);
});

test('V-2 loadVocab fails on an empty definition and a term that is there 2 times', () => {
  const { errors } = load(csv('A,component,,', 'a,state,def,'));
  assert.equal(errors.length, 2);
  assert.match(errors.join('\n'), /line 2: empty definition/);
  assert.match(errors.join('\n'), /line 3: term "a" is also on line 2/);
});

test('V-3 the group gives the checks, and the deny list drops qualified words and words equal to a term', () => {
  const vocab = load(
    csv(
      'Badge,component,A label,Tag; Pill; key (for a look)',
      'key,anatomy,An entry,swatch; Tag',
      'chip,variant,A look,pill button',
    ),
  );
  assert.deepEqual(vocab.errors, []);
  const words = Object.fromEntries(
    vocab.deny.map((entry) => [entry.word, [entry.term, [...entry.checks].sort().join(';')]]),
  );
  assert.deepEqual(words, {
    Tag: ['Badge', 'name;path;prose'],
    Pill: ['Badge', 'name;prose'],
    swatch: ['key', 'name;path'],
    'pill button': ['chip', 'name;value'],
  });
});

test('V-7 a group with no checks gives terms for the keep list and no deny word', () => {
  const withConcept = loadGroups(
    'group,holds,checks\nconcept,An idea,\ncomponent,A component,prose; name\n',
  );
  assert.deepEqual(withConcept.errors, []);
  const vocab = loadVocab(
    csv('check,concept,A code check,evaluation; review', 'Badge,component,A label,Tag'),
    withConcept,
  );
  assert.deepEqual(vocab.errors, []);
  assert.deepEqual(
    vocab.deny.map((entry) => entry.word),
    ['Tag'],
  );
  assert.deepEqual(keepList(vocab), ['badge', 'check']);
});

test('V-4 keepList gives each term once, lower case and sorted', () => {
  const vocab = load(csv('Badge,component,d,', 'focus ring,anatomy,d,'));
  assert.deepEqual(keepList(vocab), ['badge', 'focus ring']);
});

test('V-4 readKeep reads the ste_keep list of the lints table, and gives null without it', () => {
  const toml =
    '[project]\napps = ["."]\n\n[lints]\nste_glossary = ["DTCG"]\nste_keep = [\n  "a",\n  "b c",\n]\n';
  assert.deepEqual(readKeep(toml), ['a', 'b c']);
  assert.equal(readKeep('[project]\nste_keep = ["x"]\n'), null);
});

test('V-4 writeKeep replaces the list and keeps the other keys and tables', () => {
  const toml =
    '[lints]\nste_glossary = ["DTCG"]\nste_keep = ["old"]\n\n[verify]\nfull = "make check"\n';
  const next = writeKeep(toml, ['a', 'b']);
  assert.deepEqual(readKeep(next), ['a', 'b']);
  assert.match(next, /ste_glossary = \["DTCG"\]/);
  assert.match(next, /\[verify\]\nfull = "make check"/);
});

test('V-4 writeKeep adds the lints table or the key when it is missing', () => {
  assert.deepEqual(readKeep(writeKeep('[project]\napps = ["."]\n', ['a'])), ['a']);
  const added = writeKeep('[lints]\nste_glossary = []\n\n[verify]\nfull = "x"\n', ['a']);
  assert.deepEqual(readKeep(added), ['a']);
  assert.match(added, /\[verify\]\nfull = "x"/);
});

test('V-5 the vocabulary of the repo loads with 0 errors and devkit.toml keeps each term', () => {
  const read = (name) => readFileSync(join(root, 'docs', 'standard', name), 'utf8');
  const repoGroups = loadGroups(read('vocabulary-groups.csv'));
  assert.deepEqual(repoGroups.errors, []);
  const vocab = loadVocab(read('vocabulary.csv'), repoGroups);
  assert.deepEqual(vocab.errors, []);
  assert.ok(vocab.rows.length >= 60);
  assert.deepEqual(readKeep(readFileSync(join(root, 'devkit.toml'), 'utf8')), keepList(vocab));
});
