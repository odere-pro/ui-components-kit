import { execFileSync } from 'node:child_process';

const MAKE_VARIABLES = ['MAKEFLAGS', 'MFLAGS', 'MAKELEVEL', 'MAKEOVERRIDES'];
const PER_RUN = new Set(['BASE', 'TASKS', 'TURBO_SCM_BASE']);
const TURBO = /^pnpm exec turbo run ([\w -]+?) --affected$/;

const cleanEnv = (extra = {}) => ({
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) => !MAKE_VARIABLES.includes(name) && !PER_RUN.has(name),
    ),
  ),
  ...extra,
});

export function makeCommands(root, args, env) {
  const out = execFileSync('make', ['-n', '--no-print-directory', ...args], {
    cwd: root,
    encoding: 'utf8',
    env: cleanEnv(env),
  });
  const commands = new Set();
  for (const line of out.split('\n').map((text) => text.trim())) {
    if (line === '' || line === ':') continue;
    const tasks = TURBO.exec(line)?.[1].split(' ') ?? [];
    if (tasks.length === 0) commands.add(line);
    for (const task of tasks) commands.add(`turbo ${task} --affected`);
  }
  return commands;
}

export function workflowRuns(workflow) {
  const runs = [];
  for (const job of workflow.split(/^ {2}(?=[\w-]+:$)/m).slice(1)) {
    const tasks = /^ +task: \[([^\]]+)\]$/m.exec(job)?.[1].split(/,\s*/) ?? [];
    for (const [, run] of job.matchAll(/^ +(?:- )?run: (.+)$/gm)) {
      const perTask = run.includes('${{ matrix.task }}');
      for (const task of perTask ? tasks : [''])
        runs.push(run.replaceAll('${{ matrix.task }}', task));
    }
  }
  return runs;
}

export function missingInWorkflow(root, workflow) {
  const inWorkflow = new Set();
  for (const run of workflowRuns(workflow))
    if (run.startsWith('make '))
      for (const command of makeCommands(root, run.split(' ').slice(1))) inWorkflow.add(command);
  return [...makeCommands(root, ['check'])].filter((command) => !inWorkflow.has(command));
}
