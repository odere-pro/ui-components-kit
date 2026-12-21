import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadSections } from './design-rules.mjs';

export const REFS_PATH = '.claude/skills/ds-design-drift/references/rules.md';
export const AUTO = {
  'L-1': 'spacing steps of padding, margin and gap',
  'L-4': 'border width, focus ring width and offset, a removed outline',
  'L-5': 'corner radius steps, no pill radius',
  'T-1': 'font family',
  'T-2': 'font size, weight and line height',
  'C-1': 'colours of the light palette',
  'C-2': 'colours of the dark palette',
  'M-3': 'motion times and curves',
  'M-5': 'a reduced-motion rule next to each motion',
  'K-2': 'no shrink when pressed',
  'S-3': 'no glass',
};
const LINK = /\]\(((?!https?:|#)[^)\s]+)\)/g;
const ORDER = ['P', 'T', 'L', 'C', 'K', 'A', 'M', 'S'];
const rank = (id) => ORDER.indexOf(id[0]) * 1000 + Number(id.slice(2));

function relink(line, file) {
  const from = posix.dirname(REFS_PATH);
  return line.replace(LINK, (_, target) => {
    const [path, anchor] = target.split('#');
    const absolute = posix.normalize(posix.join(posix.dirname(file), path));
    return `](${posix.relative(from, absolute)}${anchor ? `#${anchor}` : ''})`;
  });
}

export function renderRefs(root) {
  const sections = loadSections(root).sort((a, b) => rank(a.id) - rank(b.id));
  const out = [
    '# Design rules',
    '',
    `Bottom line: this file is a copy of each rule of \`docs/design/\`, made by \`node scripts/design-refs.mjs\`. Do not edit it. Change the rule in its home, then run \`make design-refs\`.`,
    '',
    'Each rule has an ID. "auto" means that `scripts/design-check.mjs` finds a break of the rule. "manual" means that a person or an agent checks it with [checklist.md](checklist.md).',
    '',
    '| ID | Rule | Home | Check |',
    '|---|---|---|---|',
  ];
  for (const section of sections) {
    const home = posix.relative(posix.dirname(REFS_PATH), section.file);
    out.push(
      `| ${section.id} | ${section.title} | [${posix.basename(section.file)}](${home}) | ${AUTO[section.id] ? `auto: ${AUTO[section.id]}` : 'manual'} |`,
    );
  }
  for (const section of sections) {
    out.push('', `## ${section.id}: ${section.title}`, '');
    const body = section.lines.map((line) => relink(line, section.file));
    while (body.length && !body[0].trim()) body.shift();
    while (body.length && !body[body.length - 1].trim()) body.pop();
    out.push(...body);
  }
  return `${out.join('\n')}\n`;
}

export function main(argv, root = process.cwd()) {
  const text = renderRefs(root);
  const path = join(root, REFS_PATH);
  if (argv.includes('--write')) {
    writeFileSync(path, text);
    process.stdout.write(`design-refs: wrote ${REFS_PATH}\n`);
    return 0;
  }
  const current = existsSync(path) ? readFileSync(path, 'utf8') : '';
  if (current === text) {
    process.stdout.write('design-refs: ok\n');
    return 0;
  }
  process.stderr.write(
    `design-refs: ${REFS_PATH} is not the copy of docs/design. Run make design-refs\n`,
  );
  return 1;
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && pathToFileURL(process.argv[1]).href === pathToFileURL(self).href)
  process.exitCode = main(process.argv.slice(2), join(dirname(self), '..'));
