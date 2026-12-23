import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { changedFiles } from './fixture-check.mjs';

const SOURCES = [
  '.claude-plugin/',
  'mk/plugins.mk',
  'plugins/',
  'pyproject.toml',
  'scripts/plugins-changed.mjs',
  'tests/',
  'uv.lock',
];

export const touchesPlugins = (files) =>
  files.some((file) => SOURCES.some((source) => file === source || file.startsWith(source)));

export function main(files, check) {
  if (files !== null && !touchesPlugins(files)) {
    console.log('plugins-changed: no change in the plugins, skipped');
    return 0;
  }
  return check();
}

function pluginCheck() {
  const { status } = spawnSync('make', ['--no-print-directory', 'plugin.all'], {
    stdio: 'inherit',
  });
  return status ?? 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.env.TURBO_SCM_BASE || 'origin/main';
  process.exitCode = main(changedFiles(process.cwd(), base), pluginCheck);
}
