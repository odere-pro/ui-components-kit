import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ESLINT = /\.(mjs|cjs|js|ts|tsx|mts)$/;
const STYLELINT = /\.css$/;
const PRETTIER = /\.(mjs|cjs|js|ts|tsx|jsx|css|json|md|yml|yaml)$/;

export const planCommands = (files) => {
  const rules = [
    ['eslint', ESLINT, ['--no-warn-ignored']],
    ['stylelint', STYLELINT, ['--allow-empty-input']],
    ['prettier', PRETTIER, ['--check', '--ignore-unknown']],
  ];
  return rules
    .map(([tool, pattern, flags]) => ({
      tool,
      flags,
      files: files.filter((file) => pattern.test(file)),
    }))
    .filter((item) => item.files.length > 0);
};

const stagedFiles = () => {
  const result = spawnSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'], {
    encoding: 'utf8',
  });
  return result.status === 0 ? result.stdout.split('\0').filter(Boolean) : [];
};

const main = () => {
  let failed = false;
  for (const { tool, flags, files } of planCommands(stagedFiles())) {
    const result = spawnSync('pnpm', ['exec', tool, ...flags, ...files], { stdio: 'inherit' });
    if (result.status !== 0) failed = true;
  }
  return failed ? 1 : 0;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main());
