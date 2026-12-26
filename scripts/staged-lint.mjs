import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { stagedFiles } from './repo.mjs';

const ESLINT = /\.(mjs|cjs|js|ts|tsx|mts|astro|svelte)$/;
const STYLELINT = /\.css$/;
const PRETTIER = /\.(mjs|cjs|js|ts|tsx|jsx|css|json|md|yml|yaml|astro|svelte)$/;
const LIBRARY_PART = /^packages\/(?:(astro|svelte)\/.*\.\1|(react)\/.*\.tsx?)$/;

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
  const libraries = new Set(
    files.flatMap((file) => LIBRARY_PART.exec(file)?.slice(1).filter(Boolean) ?? []),
  );
  if (libraries.size > 0)
    plan.push({
      tool: 'turbo',
      flags: [
        ...['run', 'typecheck'],
        ...[...libraries].sort().map((name) => `--filter=@odere-pro/ui-components-kit-${name}`),
        '--output-logs=errors-only',
      ],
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
