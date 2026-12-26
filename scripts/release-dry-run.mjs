import { execFileSync } from 'node:child_process';
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const STEPS = [
  { name: 'Install', command: ['make', 'dev', 'install'], where: 'checkout' },
  {
    name: 'Check the repository field',
    command: ['node', 'scripts/release-check.mjs'],
    where: 'checkout',
  },
  { name: 'All checks', command: ['make', 'check-all'], where: 'checkout', checks: true },
  {
    name: 'Version the packages',
    command: ['pnpm', 'exec', 'changeset', 'version', '--allow-no-changes'],
    where: 'copy',
  },
  { name: 'Build', command: ['pnpm', 'exec', 'turbo', 'run', 'build'], where: 'copy' },
  { name: 'Pack check', command: ['make', 'pkg', 'pack'], where: 'copy' },
];

const COPY_INSTALL = ['pnpm', 'install', '--frozen-lockfile', '--prefer-offline'];

export function runCommand(command, args, cwd, options = {}) {
  const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', TURBO_TELEMETRY_DISABLED: '1' };
  if (options.capture)
    return execFileSync(command, args, {
      cwd,
      env,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'inherit'],
    });
  execFileSync(command, args, { cwd, env, stdio: 'inherit' });
  return undefined;
}

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

export function changelogSection(text, version) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line.trim() === `## ${version}`);
  if (start === -1) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  return (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
}

export function packages(root) {
  const dir = join(root, 'packages');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => existsSync(join(dir, name, 'package.json')))
    .sort()
    .map((name) => {
      const manifest = readJson(join(dir, name, 'package.json'));
      return {
        dir: join(dir, name),
        path: `packages/${name}`,
        name: manifest.name,
        version: manifest.version,
        private: manifest.private === true,
      };
    })
    .filter((pkg) => !pkg.private);
}

function changelogOf(pkg) {
  const file = join(pkg.dir, 'CHANGELOG.md');
  return existsSync(file) ? changelogSection(readFileSync(file, 'utf8'), pkg.version) : null;
}

export function releaseNotes(root, tag) {
  const at = tag.lastIndexOf('@');
  const name = tag.slice(0, at);
  const version = tag.slice(at + 1);
  const pkg = at > 0 ? packages(root).find((item) => item.name === name) : undefined;
  if (pkg === undefined || version === '') throw new Error('the tag names no package of this repo');
  return changelogOf({ ...pkg, version }) ?? `No changelog entry for ${tag}.`;
}

export function packageTags(root) {
  const existing = new Set(
    execFileSync('git', ['-C', root, 'tag', '--list'], { encoding: 'utf8' }).split('\n'),
  );
  const wanted = packages(root).map((pkg) => `${pkg.name}@${pkg.version}`);
  return {
    made: wanted.filter((tag) => existing.has(tag)),
    missing: wanted.filter((tag) => !existing.has(tag)),
  };
}

function tagsCommand(root, all) {
  const { made, missing } = packageTags(root);
  if (made.length === 0 || (all && missing.length > 0)) {
    console.error(`release-dry-run: git has no tag for ${missing.join(', ') || 'any package'}`);
    return 1;
  }
  if (!all) for (const tag of made) console.log(tag);
  return 0;
}

function headVersion(root, path) {
  try {
    const text = execFileSync('git', ['-C', root, 'show', `HEAD:${path}/package.json`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return JSON.parse(text).version;
  } catch {
    return 'none';
  }
}

export function report(dir, before, run, packDir) {
  const list = packages(dir);
  const out = [
    '# Release dry run',
    '',
    '## Versions',
    '',
    '| Package | Version now | Next version |',
    '|---|---|---|',
  ];
  for (const pkg of list) out.push(`| ${pkg.name} | ${before(pkg)} | ${pkg.version} |`);
  out.push('', '## Changelog');
  for (const pkg of list) {
    out.push(
      '',
      `### ${pkg.name} ${pkg.version}`,
      '',
      changelogOf(pkg) ?? 'No changelog entry for this version.',
    );
  }
  out.push('', '## Package contents');
  mkdirSync(packDir, { recursive: true });
  for (const pkg of list) {
    const packed = JSON.parse(
      run('pnpm', ['pack', '--pack-destination', packDir, '--json'], pkg.dir, { capture: true }),
    );
    const files = (packed.files ?? []).map((file) => file.path).sort();
    out.push(
      '',
      `### ${packed.name} ${packed.version} (${files.length} files)`,
      '',
      ...files.map((file) => `- ${file}`),
    );
  }
  return out.join('\n');
}

function trackedAndNew(root) {
  return execFileSync('git', ['-C', root, 'ls-files', '-co', '--exclude-standard', '-z'], {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  })
    .split('\0')
    .filter((file) => file !== '' && existsSync(join(root, file)));
}

function copyCheckout(root, copy) {
  for (const file of trackedAndNew(root)) {
    mkdirSync(dirname(join(copy, file)), { recursive: true });
    cpSync(join(root, file), join(copy, file), { verbatimSymlinks: true });
  }
}

function publish(text) {
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
}

export async function dryRun({ root, run = runCommand, skipChecks = false, keep = false }) {
  const work = mkdtempSync(join(tmpdir(), 'release-dry-run-'));
  const copy = join(work, 'repo');
  try {
    let copied = false;
    for (const step of STEPS) {
      if (step.checks && skipChecks) continue;
      if (step.where === 'copy' && !copied) {
        copyCheckout(root, copy);
        run(COPY_INSTALL[0], COPY_INSTALL.slice(1), copy);
        copied = true;
      }
      console.log(`release-dry-run: ${step.name}`);
      run(step.command[0], step.command.slice(1), step.where === 'copy' ? copy : root);
    }
    const before = (pkg) =>
      existsSync(join(root, pkg.path, 'package.json'))
        ? readJson(join(root, pkg.path, 'package.json')).version
        : 'none';
    publish(report(copy, before, run, join(work, 'packs')));
    console.log('release-dry-run: published nothing, pushed no tag, left the checkout as it was');
    return 0;
  } finally {
    if (keep) console.log(`release-dry-run: kept ${work}`);
    else rmSync(work, { recursive: true, force: true });
  }
}

async function main(args) {
  const root = process.cwd();
  if (args.includes('--tags')) return tagsCommand(root, false);
  if (args.includes('--check-tags')) return tagsCommand(root, true);
  const notes = args.indexOf('--notes');
  if (notes !== -1) {
    try {
      console.log(releaseNotes(root, args[notes + 1] ?? ''));
      return 0;
    } catch (error) {
      console.error(`release-dry-run: ${error.message}`);
      return 1;
    }
  }
  if (args.includes('--report')) {
    const packDir = mkdtempSync(join(tmpdir(), 'release-report-'));
    try {
      publish(report(root, (pkg) => headVersion(root, pkg.path), runCommand, packDir));
    } finally {
      rmSync(packDir, { recursive: true, force: true });
    }
    return 0;
  }
  return dryRun({
    root,
    skipChecks: args.includes('--skip-checks'),
    keep: args.includes('--keep'),
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(await main(process.argv.slice(2)));
}
