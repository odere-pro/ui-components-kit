import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPOSITORY = 'odere-pro/ui-components-kit';

const addressOf = (repository) => `git+https://github.com/${repository}.git`;

function manifests(root) {
  const dir = join(root, 'packages');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => existsSync(join(dir, name, 'package.json')))
    .sort()
    .map((name) => ({
      path: `packages/${name}`,
      manifest: JSON.parse(readFileSync(join(dir, name, 'package.json'), 'utf8')),
    }));
}

export function repositoryProblems(packages, repository) {
  if (packages.length === 0) return ['packages/ holds no package'];
  const url = addressOf(repository);
  return packages.flatMap(({ path, manifest }) => {
    const { type, url: actual, directory } = manifest.repository ?? {};
    const problems = [];
    if (type !== 'git' || actual !== url)
      problems.push(`${manifest.name}: repository must have the type git and the url ${url}`);
    if (directory !== path) problems.push(`${manifest.name}: repository.directory must be ${path}`);
    return problems;
  });
}

const errorOf = (stdout) => {
  try {
    return JSON.parse(stdout).error?.code;
  } catch {
    return undefined;
  }
};

const nameProblem = (name) => {
  const { status, stdout } = spawnSync('npm', ['view', name, 'name', '--json'], {
    encoding: 'utf8',
  });
  if (status === 0 && stdout.includes(name)) return [];
  const code = errorOf(stdout ?? '');
  return code === 'E404'
    ? [`${name} is not on npm. The owner makes the name with version 0.0.0 first`]
    : [`cannot read ${name} on npm: ${code ?? 'no answer'}`];
};

function nameProblems(packages) {
  const open = packages.filter(({ manifest }) => manifest.private !== true);
  if (open.length === 0) return ['packages/ holds no public package'];
  return open.flatMap(({ manifest }) => nameProblem(manifest.name));
}

export function environmentProblems(environment, name) {
  const rules = environment?.protection_rules ?? [];
  const reviewed = rules.some(
    (rule) => rule.type === 'required_reviewers' && (rule.reviewers ?? []).length > 0,
  );
  return reviewed ? [] : [`the environment ${name} has no required reviewer`];
}

function readEnvironment(repository, name) {
  const path = `repos/${repository}/environments/${encodeURIComponent(name)}`;
  return JSON.parse(
    execFileSync('gh', ['api', path], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }),
  );
}

function checkEnvironment(repository, name) {
  let environment;
  try {
    environment = readEnvironment(repository, name);
  } catch {
    return [
      `cannot read the environment ${name} of ${repository}: it does not exist, or the token cannot read it`,
    ];
  }
  return environmentProblems(environment, name);
}

function problemsOf(args, repository) {
  if (args.includes('--names')) return nameProblems(manifests(process.cwd()));
  const at = args.indexOf('--environment');
  return at === -1
    ? repositoryProblems(manifests(process.cwd()), repository)
    : checkEnvironment(repository, args[at + 1]);
}

function main(args) {
  const repository = process.env.GITHUB_REPOSITORY || REPOSITORY;
  const at = args.indexOf('--environment');
  if (at !== -1 && !args[at + 1]) {
    console.error('release-check: --environment needs a name');
    return 2;
  }
  const problems = problemsOf(args, repository);
  for (const problem of problems) console.error(`release-check: ${problem}`);
  if (problems.length === 0) console.log('release-check: passed');
  return problems.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
