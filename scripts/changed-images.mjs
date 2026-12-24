import { spawnSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const IMAGES = ':(glob)packages/*/visual/baselines/**/*.png';
const SHOWN = 60;
const WORDS = { A: 'new', M: 'changed', D: 'removed' };

function git(root, args) {
  const result = spawnSync('git', ['-C', root, ...args], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`git ${args[0]} failed: ${result.stderr.trim()}`);
  return result.stdout;
}

const COMMIT = /^[0-9a-f]{40}$/;

export const leftOut = (root, base) =>
  COMMIT.test(base) &&
  spawnSync('git', ['-C', root, 'merge-base', base, 'HEAD'], { stdio: 'ignore' }).status !== 0;

export function changedImages(root, base) {
  const before = git(root, ['merge-base', base, 'HEAD']).trim();
  const after = git(root, ['rev-parse', 'HEAD']).trim();
  const range = [before, after, '--', IMAGES];
  const out = git(root, ['diff', '--name-status', '--no-renames', '-z', ...range]).split('\0');
  const images = [];
  for (let index = 0; index + 1 < out.length; index += 2)
    images.push({ word: WORDS[out[index]] ?? out[index], path: out[index + 1] });
  return { before, after, images };
}

const listed = ({ word, path }) => `- ${word}: \`${path}\``;

export function summary({ before, after, images }, source) {
  if (images.length === 0) return 'No baseline image changed.\n';
  const cell = (path, commit, shown) =>
    shown ? `<img src="${source}/${commit}/${path}" width="320">` : '-';
  const row = ({ word, path }) => {
    const name = `${basename(dirname(path))}<br>${basename(path, '.png')}<br>${word}`;
    const old = cell(path, before, word !== 'new');
    return `| ${name} | ${old} | ${cell(path, after, word !== 'removed')} |`;
  };
  const rest = images.slice(SHOWN);
  return [
    `## Changed baseline images: ${images.length}`,
    '',
    'Look at each one before you approve. The visual test passes on a wrong baseline.',
    '',
    '| Image | Before | After |',
    '|---|---|---|',
    ...images.slice(0, SHOWN).map(row),
    ...(rest.length > 0 ? ['', `${rest.length} more, with no picture here:`, ''] : []),
    ...rest.map(listed),
    '',
  ].join('\n');
}

function main(env) {
  try {
    const base = env.TURBO_SCM_BASE || 'origin/main';
    if (leftOut(process.cwd(), base)) {
      const text = `the base commit ${base.slice(0, 8)} is not in this history, so there is no list`;
      console.log(`changed-images: ${text}`);
      if (env.GITHUB_STEP_SUMMARY)
        appendFileSync(env.GITHUB_STEP_SUMMARY, `Changed baseline images: ${text}.\n`);
      return 0;
    }
    const changed = changedImages(process.cwd(), base);
    console.log(`changed-images: ${changed.images.length} baseline images changed`);
    for (const image of changed.images) console.log(listed(image));
    if (env.GITHUB_STEP_SUMMARY) {
      const source = `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/raw`;
      appendFileSync(env.GITHUB_STEP_SUMMARY, summary(changed, source));
    }
    return 0;
  } catch (error) {
    console.error(`changed-images: ${error.message}`);
    return 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.env));
