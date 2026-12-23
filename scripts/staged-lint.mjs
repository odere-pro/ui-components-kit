import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { stagedFiles } from './repo.mjs';

const ESLINT = /\.(mjs|cjs|js|ts|tsx|mts|astro)$/;
const STYLELINT = /\.css$/;
const PRETTIER = /\.(mjs|cjs|js|ts|tsx|jsx|css|json|md|yml|yaml|astro)$/;
const ASTRO_TYPES = /^packages\/astro\/.*\.astro$/;

export const planCommands = (files) => {
  const rules = [
    ['eslint', ESLINT, ['--no-warn-ignored']],
    ['stylelint', STYLELINT, ['--allow-empty-input']],
    ['prettier', PRETTIER, ['--check', '--ignore-unknown']],
  ];
  const plan = rules
    .map(([tool, pattern, flags]) => ({
      tool,
      flags,
      files: files.filter((file) => pattern.test(file)),
    }))
    .filter((item) => item.files.length > 0);
  if (files.some((file) => ASTRO_TYPES.test(file)))
    plan.push({
      tool: 'turbo',
      flags: ['run', 'typecheck', '--filter=@odere-pro/astro', '--output-logs=errors-only'],
      files: [],
    });
  return plan;
};

const main = () => {
  let staged;
  try {
    staged = stagedFiles(process.cwd());
  } catch (error) {
    console.error(`staged-lint: cannot list the staged files: ${error.message}`);
    return 1;
  }
  const env = clearGitEnv({ ...process.env });
  let failed = false;
  for (const { tool, flags, files } of planCommands(staged)) {
    const result = spawnSync('pnpm', ['exec', tool, ...flags, ...files], { stdio: 'inherit', env });
    if (result.status !== 0) failed = true;
  }
  return failed ? 1 : 0;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main());
