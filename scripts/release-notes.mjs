import { existsSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { changelogSection, packages } from './release-dry-run.mjs';

const KINDS = [
  { heading: 'Major Changes', title: 'Breaking changes' },
  { heading: 'Minor Changes', title: 'New' },
  { heading: 'Patch Changes', title: 'Fixes and small changes' },
];
const DEPENDENCY = /^(?:Updated dependencies\b|@[\w-]+\/[\w-]+@\d)/;

function sectionOf(pkg, version) {
  const file = join(pkg.dir, 'CHANGELOG.md');
  return existsSync(file) ? changelogSection(readFileSync(file, 'utf8'), version) : null;
}

function changesOf(section, heading) {
  const part = section.split(/^### /m).find((text) => text.startsWith(`${heading}\n`));
  if (part === undefined) return [];
  return part
    .split(/^- /m)
    .slice(1)
    .map((text) => text.trim().replace(/^[0-9a-f]{7,40}: /, ''))
    .filter((text) => !DEPENDENCY.test(text));
}

export function kitNotes(root, tag) {
  const list = packages(root);
  const version = list[0]?.version;
  if (version === undefined || list.some((pkg) => `v${pkg.version}` !== tag))
    throw new Error(`${tag} is not the version of each package`);

  const read = list.map((pkg) => ({ name: basename(pkg.dir), section: sectionOf(pkg, version) }));
  const absent = read.filter((pkg) => pkg.section === null).map((pkg) => pkg.name);
  if (absent.length > 0)
    throw new Error(`no changelog section for ${version}: ${absent.join(', ')}`);

  const changed = new Set();
  const out = [
    `All ${list.length} packages of ui-components-kit are on npm in version ${version}.`,
  ];
  for (const { heading, title } of KINDS) {
    const changes = new Map();
    for (const { name, section } of read)
      for (const text of changesOf(section, heading)) {
        changes.set(text, [...(changes.get(text) ?? []), name]);
        changed.add(name);
      }
    if (changes.size === 0) continue;
    const lines = [...changes].map(([text, names]) => `- **${names.join(', ')}:** ${text}`);
    out.push(`## ${title}`, lines.join('\n'));
  }
  const same = read.filter((pkg) => !changed.has(pkg.name)).map((pkg) => pkg.name);
  if (same.length > 0) out.push(`No change of their own: ${same.join(', ')}.`);
  return out.join('\n\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    console.log(kitNotes(process.cwd(), process.argv[2]));
  } catch (error) {
    console.error(`release-notes: ${error.message}`);
    process.exit(1);
  }
}
