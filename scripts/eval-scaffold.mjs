import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';

export function repoFiles(caseDir) {
  const path = join(caseDir, 'repo-files');
  return existsSync(path)
    ? readFileSync(path, 'utf8')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : [];
}

export function scaffold(caseDir, work, repo = resolve(caseDir, '..', '..', '..')) {
  const files = repoFiles(caseDir);
  const missing = files.filter((file) => !existsSync(join(repo, file)));
  if (missing.length > 0)
    return missing.map((file) => `eval-scaffold: ${file} is not in the repository`);
  if (existsSync(join(caseDir, 'fixture')))
    cpSync(join(caseDir, 'fixture'), work, { recursive: true });
  for (const file of files) {
    mkdirSync(dirname(join(work, file)), { recursive: true });
    copyFileSync(join(repo, file), join(work, file));
  }
  const env = clearGitEnv({ ...process.env });
  const git = (...args) => execFileSync('git', args, { cwd: work, env, stdio: 'ignore' });
  git('init', '-q', '-b', 'main', '.');
  git('add', '.');
  git(
    '-c',
    'user.name=eval',
    '-c',
    'user.email=eval@localhost',
    '-c',
    'commit.gpgsign=false',
    'commit',
    '-q',
    '-m',
    'start',
  );
  if (existsSync(join(caseDir, 'change')))
    cpSync(join(caseDir, 'change'), work, { recursive: true });
  return [];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const caseDir = resolve(process.argv[2] || '.');
  const problems = scaffold(
    caseDir,
    process.cwd(),
    process.argv[3] ? resolve(process.argv[3]) : undefined,
  );
  problems.forEach((problem) => console.error(problem));
  process.exit(problems.length === 0 ? 0 : 2);
}
