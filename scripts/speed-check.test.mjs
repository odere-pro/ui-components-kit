import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateSummary, parseSummary } from './speed-check.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'speed-check.mjs');

const summary = (cached, total) =>
  ` Tasks:    ${total} successful, ${total} total\nCached:    ${cached} cached, ${total} total\n  Time:    75ms\n`;

const runFromFile = (text) => {
  const file = join(mkdtempSync(join(tmpdir(), 'speed-')), 'summary.txt');
  writeFileSync(file, text);
  return spawnSync(process.execPath, [SCRIPT, '--from-file', file], { encoding: 'utf8' });
};

test('F-4 parseSummary reads the cached and total counts', () => {
  assert.deepEqual(parseSummary(summary(9, 10)), { cached: 9, total: 10 });
});

test('F-4 parseSummary returns null when no summary line exists', () => {
  assert.equal(parseSummary('no summary here'), null);
});

test('F-4 evaluateSummary accepts a full cache hit', () => {
  assert.equal(evaluateSummary({ cached: 10, total: 10 }).ok, true);
});

test('F-4 evaluateSummary rejects a cache miss and an empty run', () => {
  assert.equal(evaluateSummary({ cached: 9, total: 10 }).ok, false);
  assert.equal(evaluateSummary({ cached: 0, total: 0 }).ok, false);
  assert.equal(evaluateSummary(null).ok, false);
});

test('F-4 the script exits 0 on a full cache hit', () => {
  assert.equal(runFromFile(summary(10, 10)).status, 0);
});

test('F-4 the script exits non-zero on a summary with 1 cache miss', () => {
  assert.notEqual(runFromFile(summary(9, 10)).status, 0);
});
