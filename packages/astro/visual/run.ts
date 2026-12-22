import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nameFailureImages } from './failureImages.ts';

const PLATFORM = 'linux/arm64';
const MAX_BUFFER = 1024 * 1024 * 1024;

type Command = 'compare' | 'update';
type Options = { root: string; packageDir: string; env?: NodeJS.ProcessEnv };

const isCommand = (value: unknown): value is Command => value === 'compare' || value === 'update';

const versionOf = (text: string, pattern: RegExp, name: string): string => {
  const version = pattern.exec(text)?.[1];
  if (version === undefined) throw new Error(`visual: no pinned version of ${name}`);
  return version;
};

export const runVisual = (command: Command, { root, packageDir, env = process.env }: Options) => {
  const folder = relative(root, packageDir);
  const visual = join(packageDir, 'visual');
  const image = `design-library-visual:${createHash('sha256').update(packageDir).digest('hex').slice(0, 12)}`;
  const container = `design-library-visual-${randomUUID()}`;
  const workDir = `${container}:/work/${folder}/visual`;

  const run = (program: string, args: string[], input?: Buffer) => {
    const stdin = input === undefined ? 'ignore' : 'pipe';
    const result = spawnSync(program, args, {
      cwd: root,
      env: { ...env, COPYFILE_DISABLE: '1' },
      input,
      stdio: [stdin, 'inherit', 'inherit'],
    });
    if (result.error) throw result.error;
    return result.status ?? 1;
  };

  const read = (program: string, args: string[], input?: string | Buffer) => {
    const result = spawnSync(program, args, {
      cwd: root,
      env: { ...env, COPYFILE_DISABLE: '1' },
      input,
      maxBuffer: MAX_BUFFER,
      stdio: ['pipe', 'pipe', 'inherit'],
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`visual: ${program} ${args[0]} failed`);
    return result.stdout;
  };

  const must = (program: string, args: string[], input?: Buffer) => {
    if (run(program, args, input) !== 0) throw new Error(`visual: ${program} ${args[0]} failed`);
  };

  const sources = read('git', ['ls-files', '-co', '--exclude-standard', '-z'])
    .toString()
    .split('\0')
    .filter((path) => path !== '' && existsSync(join(root, path)))
    .filter((path) => command === 'compare' || !path.startsWith(`${folder}/visual/baselines/`));
  const context = read(
    'tar',
    ['--no-xattrs', '--null', '-cf', '-', '-T', '-'],
    `${sources.join('\0')}\0`,
  );
  const playwright = versionOf(
    readFileSync(join(root, 'pnpm-workspace.yaml'), 'utf8'),
    /^ {2}playwright: (\S+)$/m,
    'playwright',
  );
  const pnpm = versionOf(
    readFileSync(join(root, 'package.json'), 'utf8'),
    /"packageManager": "pnpm@([^"+]+)/,
    'pnpm',
  );
  must(
    'docker',
    [
      ...['build', '--platform', PLATFORM, '--tag', image, '--file', `${folder}/visual/Dockerfile`],
      ...['--build-arg', `PLAYWRIGHT_VERSION=${playwright}`],
      ...['--build-arg', `PNPM_VERSION=${pnpm}`, '--build-arg', `PACKAGE=${folder}`, '-'],
    ],
    context,
  );

  const vitest = ['pnpm', 'exec', 'vitest', 'run', '--config', 'visual/vitest.config.ts'];
  const flags = command === 'update' ? ['--update'] : [];
  const create = ['create', '--name', container, '--platform', PLATFORM, '--init', '--ipc=host'];
  must('docker', [...create, image, ...vitest, ...flags]);
  try {
    const status = run('docker', ['start', '--attach', container]);
    const out = join(visual, 'out');
    rmSync(out, { recursive: true, force: true });
    mkdirSync(out, { recursive: true });
    if (command === 'compare') {
      if (status !== 0) {
        run('docker', ['cp', `${workDir}/out/.`, out]);
        nameFailureImages(out, join(visual, 'baselines'));
      }
      return status;
    }
    if (status !== 0) return status;
    const fresh = join(out, 'baselines');
    must('docker', ['cp', `${workDir}/baselines`, fresh]);
    rmSync(join(visual, 'baselines'), { recursive: true, force: true });
    cpSync(fresh, join(visual, 'baselines'), { recursive: true });
    rmSync(out, { recursive: true });
    return 0;
  } finally {
    read('docker', ['rm', '--force', container]);
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const command = process.argv[2];
  if (!isCommand(command)) throw new Error('visual: use compare or update');
  const packageDir = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
  const root = fileURLToPath(new URL('../../..', import.meta.url)).replace(/\/$/, '');
  process.exitCode = runVisual(command, { root, packageDir });
}
