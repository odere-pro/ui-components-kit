import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const TURBO = ['exec', 'turbo', 'run', 'lint', 'typecheck', 'test'];

export const parseSummary = (text) => {
  const match = /Cached:\s+(\d+) cached, (\d+) total/.exec(text);
  return match ? { cached: Number(match[1]), total: Number(match[2]) } : null;
};

export const evaluateSummary = (summary) => {
  if (!summary) return { ok: false, message: 'no cache summary found' };
  if (summary.total === 0) return { ok: false, message: 'no task ran' };
  const missed = summary.total - summary.cached;
  return missed === 0
    ? { ok: true, message: `${summary.cached} of ${summary.total} tasks cached` }
    : { ok: false, message: `${missed} of ${summary.total} tasks missed the cache` };
};

const runTurbo = () => {
  const result = spawnSync('pnpm', TURBO, {
    encoding: 'utf8',
    env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' },
  });
  return { status: result.status, output: `${result.stdout}\n${result.stderr}` };
};

const main = () => {
  const fileFlag = process.argv.indexOf('--from-file');
  let output;
  if (fileFlag > 0) {
    output = readFileSync(process.argv[fileFlag + 1], 'utf8');
  } else {
    const first = runTurbo();
    if (first.status !== 0) {
      console.error('speed-check: the first run failed');
      return 1;
    }
    const second = runTurbo();
    if (second.status !== 0) {
      console.error('speed-check: the second run failed');
      return 1;
    }
    output = second.output;
  }
  const verdict = evaluateSummary(parseSummary(output));
  (verdict.ok ? console.log : console.error)(`speed-check: ${verdict.message}`);
  return verdict.ok ? 0 : 1;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main());
