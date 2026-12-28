import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const workflow = readFileSync(join(ROOT, '.github/workflows/ci.yml'), 'utf8');
const jobs = new Map(
  workflow
    .slice(workflow.indexOf('\njobs:\n'))
    .split(/^ {2}(?=[\w-]+:$)/m)
    .slice(1)
    .map((text) => [text.slice(0, text.indexOf(':')), text]),
);
const passed = jobs.get('passed') ?? '';

test('CI-PASS the last job waits for each other job of ci.yml', () => {
  const needs = /^ {4}needs: \[([^\]]+)\]$/m.exec(passed)?.[1].split(', ') ?? [];
  assert.deepEqual(needs.sort(), [...jobs.keys()].filter((name) => name !== 'passed').sort());
});

test('CI-PASS the last job always runs, because GitHub takes a skipped required check as passed', () => {
  assert.match(passed, /^ {4}if: always\(\)$/m);
  assert.match(passed, /^ {4}name: CI passed$/m);
});

test('CI-PASS the last job fails when a job failed, was cancelled or was skipped', () => {
  const condition = /^ {6}- if: (.+)\n {8}run: exit 1$/m.exec(passed)?.[1] ?? '';
  const stops = condition.split(' || ').sort();
  const results = ['cancelled', 'failure', 'skipped'];
  assert.deepEqual(
    stops,
    results.map((result) => `contains(needs.*.result, '${result}')`),
  );
});
