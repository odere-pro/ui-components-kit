import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const PLATFORM = 'linux/arm64';
const MAX_BUFFER = 1024 * 1024 * 1024;

export type Place = { root: string; packageDir: string; env?: NodeJS.ProcessEnv };

const versionOf = (text: string, pattern: RegExp, name: string): string => {
  const version = pattern.exec(text)?.[1];
  if (version === undefined) throw new Error(`visual: no pinned version of ${name}`);
  return version;
};

export const imageTag = (packageDir: string): string =>
  `ui-components-kit-visual:${createHash('sha256').update(packageDir).digest('hex').slice(0, 12)}`;

export const containerOf = ({ root, packageDir, env = process.env }: Place) => {
  const folder = relative(root, packageDir);
  const image = imageTag(packageDir);
  const name = `ui-components-kit-visual-${randomUUID()}`;
  const environment = { ...env, COPYFILE_DISABLE: '1' };

  const run = (program: string, args: string[], input?: Buffer) => {
    const stdin = input === undefined ? 'ignore' : 'pipe';
    const result = spawnSync(program, args, {
      cwd: root,
      env: environment,
      input,
      stdio: [stdin, 'inherit', 'inherit'],
    });
    if (result.error) throw result.error;
    return result.status ?? 1;
  };

  const read = (program: string, args: string[], input?: string | Buffer) => {
    const result = spawnSync(program, args, {
      cwd: root,
      env: environment,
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

  const build = (keep: (path: string) => boolean) => {
    const sources = read('git', ['ls-files', '-co', '--exclude-standard', '-z'])
      .toString()
      .split('\0')
      .filter((path) => path !== '' && existsSync(join(root, path)))
      .filter(keep);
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
        ...[
          'build',
          '--platform',
          PLATFORM,
          '--tag',
          image,
          '--file',
          `${folder}/visual/Dockerfile`,
        ],
        ...['--build-arg', `PLAYWRIGHT_VERSION=${playwright}`],
        ...['--build-arg', `PNPM_VERSION=${pnpm}`, '--build-arg', `PACKAGE=${folder}`, '-'],
      ],
      context,
    );
  };

  const create = (command: string[], variables: Record<string, string> = {}) =>
    must('docker', [
      ...['create', '--name', name, '--platform', PLATFORM, '--init', '--ipc=host'],
      ...Object.entries(variables).flatMap(([key, value]) => ['--env', `${key}=${value}`]),
      image,
      ...command,
    ]);

  return {
    folder,
    build,
    create,
    start: () => run('docker', ['start', '--attach', name]),
    copyOut: (from: string, to: string) =>
      run('docker', ['cp', `${name}:/work/${folder}/${from}`, to]),
    remove: () => {
      read('docker', ['rm', '--force', name]);
    },
  };
};
