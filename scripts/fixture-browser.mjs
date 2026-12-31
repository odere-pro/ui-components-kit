import { execFileSync } from 'node:child_process';

export const WEBKIT_IMAGE =
  'mcr.microsoft.com/playwright:v1.66.1-resolute@sha256:07fc423d482c7c7f6d901f2f0ed3b1c8d091210f10d413a4ea03d8d3a24ec8d7';

export function browserCommands(browser, app, ci) {
  if (browser === 'webkit' && ci)
    return [
      [
        'docker',
        [
          ...['run', '--rm', '--init', '--ipc=host'],
          ...['--volume', `${app}:${app}`, '--workdir', app],
          ...['--env', 'CI', '--env', 'FIXTURE_BROWSER'],
          WEBKIT_IMAGE,
          ...['node', '--run', 'test'],
        ],
      ],
    ];
  return [
    ['pnpm', ['exec', 'playwright', 'install', '--only-shell', browser]],
    ['pnpm', ['run', 'test']],
  ];
}

export function testIn(browser, app, env = process.env) {
  console.log(`fixture-check: the browser tests in ${browser}`);
  for (const [command, args] of browserCommands(browser, app, Boolean(env.CI)))
    execFileSync(command, args, {
      cwd: app,
      stdio: 'inherit',
      env: { ...env, FIXTURE_BROWSER: browser },
    });
}
