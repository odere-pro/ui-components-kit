import { spawnSync } from 'node:child_process';
import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FOR_TESTS =
  /^(a11y-fault|compositions|guide|screens|test)(\/|$)|\/(example|stories)(\/|$)|\.(stories|test)\.tsx?$|\.md$/;
const STYLE_IMPORT = /^import '[^']+\.css';\n/gm;

export const isShipped = (path: string): boolean => !FOR_TESTS.test(path);

export const withoutStyles = (types: string): string => types.replace(STYLE_IMPORT, '');

const build = (): number => {
  const folder = fileURLToPath(new URL('.', import.meta.url));
  rmSync(`${folder}dist`, { recursive: true, force: true });
  const { status } = spawnSync('tsc', ['-p', 'tsconfig.build.json'], {
    cwd: folder,
    stdio: 'inherit',
  });
  for (const file of globSync('dist/**/*.d.ts', { cwd: folder }))
    writeFileSync(`${folder}${file}`, withoutStyles(readFileSync(`${folder}${file}`, 'utf8')));
  return status ?? 1;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = build();
