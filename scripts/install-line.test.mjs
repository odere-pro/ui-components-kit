import { test } from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { importedNames } from './fixture-check.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCOPE = /@odere-pro\/[\w-]+/g;

function installed(readme) {
  return [...readme.matchAll(/^npm install (.+)$/gm)].flatMap(([, line]) => line.match(SCOPE));
}

for (const library of ['astro', 'svelte'])
  test(`F-6 the README of ${library} installs each package that an example imports`, () => {
    const folder = `${ROOT}packages/${library}`;
    const readme = readFileSync(`${folder}/README.md`, 'utf8');
    const [first] = readme.matchAll(/^npm install (.+)$/gm);
    const examples = globSync([
      `${folder}/src/components/*/example/*.${library}`,
      `${folder}/examples/patterns/*.${library}`,
    ]);
    const needed = new Set(
      examples.flatMap((path) => [...importedNames(readFileSync(path, 'utf8')).keys()]),
    );
    assert.ok(examples.length > 60);
    assert.deepEqual(
      [...needed].filter((name) => !first[1].match(SCOPE).includes(name)),
      [],
    );
    const own = [...importedNames(readme).keys()];
    assert.deepEqual(
      own.filter((name) => !installed(readme).includes(name)),
      [],
    );
  });
