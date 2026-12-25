import { spawnSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const FOR_TESTS =
  /^(a11y-fault|compositions|guide|screens|test)(\/|$)|\/(example|stories)(\/|$)|\.(stories|test)\.ts$|\.md$/;

export const isShipped = (path: string): boolean => !FOR_TESTS.test(path);

const build = () => {
  const source = fileURLToPath(new URL('./src', import.meta.url));
  const output = fileURLToPath(new URL('./dist', import.meta.url));
  const shipped = `${output}/shipped`;
  rmSync(output, { recursive: true, force: true });
  cpSync(source, shipped, {
    recursive: true,
    filter: (path) => isShipped(relative(source, path).replaceAll('\\', '/')),
  });
  const { status } = spawnSync(
    'svelte-package',
    [
      ...['--input', 'dist/shipped', '--output', 'dist'],
      ...['--preserve-output', '--tsconfig', 'tsconfig.build.json'],
    ],
    { cwd: fileURLToPath(new URL('.', import.meta.url)), stdio: 'inherit' },
  );
  rmSync(shipped, { recursive: true, force: true });
  return status ?? 1;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = build();
