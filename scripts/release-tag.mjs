import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RELEASE_TAG = /^v(\d+\.\d+\.\d+)$/;

function publicPackages(root) {
  const dir = join(root, 'packages');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .map((name) => join(dir, name, 'package.json'))
    .filter((file) => existsSync(file))
    .map((file) => JSON.parse(readFileSync(file, 'utf8')))
    .filter((manifest) => manifest.private !== true);
}

function waitingChangesets(root) {
  const dir = join(root, '.changeset');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((name) => name.endsWith('.md') && name !== 'README.md');
}

function isOnMain(root) {
  try {
    execFileSync('git', ['-C', root, 'merge-base', '--is-ancestor', 'HEAD', 'origin/main'], {
      stdio: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}

export function tagProblems(root, tag) {
  const version = tag.match(RELEASE_TAG)?.[1];
  if (version === undefined)
    return [`the tag ${tag} is not v and a version of 3 numbers, such as v1.2.3`];
  const manifests = publicPackages(root);
  const problems = manifests
    .filter((manifest) => manifest.version !== version)
    .map(
      (manifest) => `${manifest.name} has the version ${manifest.version}, and the tag is ${tag}`,
    );
  if (manifests.length === 0) problems.push('packages/ holds no public package');
  const waiting = waitingChangesets(root);
  if (waiting.length > 0)
    problems.push(`${waiting.length} changesets wait for a version: ${waiting.sort().join(', ')}`);
  if (!isOnMain(root)) problems.push(`the commit of the tag ${tag} is not on main`);
  return problems;
}

function main(args) {
  const [tag] = args;
  if (!tag) {
    console.error('release-tag: give the name of the tag');
    return 2;
  }
  const problems = tagProblems(process.cwd(), tag);
  for (const problem of problems) console.error(`release-tag: ${problem}`);
  if (problems.length === 0) console.log(`release-tag: ${tag} is the version of each package`);
  return problems.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
