import type { Contract } from '@odere-pro/ui-components-kit-core';
import { readDocument, readRows } from './markdown.ts';
import { propRows } from './props.ts';
import { isInternal, plain, table } from './text.ts';

export interface Sources {
  readonly contract: Contract;
  readonly spec: string;
  readonly advice: string;
  readonly source: string;
  readonly example: string;
}

export const REQUIRED = ['Use it when', 'Use something else when', 'Accessibility', 'Mistakes'];
const OPTIONAL = ['Slots', 'Needs'];
const SLOT = /<slot\b([^>]*)>/g;
const RENDERED = /(?:const (\w+Content) =[^;]*?)?Astro\.slots\.render\((?:'([^']+)'|(\w+))\)/g;
const NAME = /(?:^|\s)name="([^"]+)"/;

export const slotsOf = (source: string): string[] => {
  const names = [...source.matchAll(SLOT)].map(([, attributes = '']) => NAME.exec(attributes)?.[1]);
  const rendered = [...source.matchAll(RENDERED)].map(
    ([, prop, name, variable]) => name ?? prop ?? `{${variable ?? ''}}`,
  );
  return [...new Set([...names, ...rendered].map((name) => name ?? 'default'))].sort();
};

const code = (text: string): string => `\`${text}\``;
const bare = (text = ''): string => text.replaceAll('`', '').trim();

const propTable = ({ contract, spec }: Sources): string => {
  const types = new Map(propRows(contract).map((row) => [row.name, row]));
  const rows = readRows(readDocument(spec).sections.get('Props') ?? '', 'Prop').map((row) => {
    const name = bare(row.Prop);
    const known = types.get(name);
    const type = known ? code(known.type) : plain(row.Values ?? '');
    const start = known ? known.fallback : plain(row.Default ?? '');
    const value = known?.fallback === 'optional' ? plain(row.Default ?? '') : start;
    return [code(name), type, value === '' ? 'No value' : value, plain(row.Definition ?? '')];
  });
  return rows.length === 0 ? 'No props.' : table(['Prop', 'Type', 'Default', 'What it does'], rows);
};

const eventTable = ({ spec }: Sources): string | undefined => {
  const rows = readRows(readDocument(spec).sections.get('Props') ?? '', 'Event').map((row) => [
    code(bare(row.Event)),
    plain(row.Payload ?? 'None'),
    plain(row.When ?? ''),
  ]);
  return rows.length === 0 ? undefined : table(['Event', '`event.detail`', 'When'], rows);
};

export const adviceProblems = ({ contract, advice, source }: Sources): string[] => {
  const { description, sections } = readDocument(advice);
  const known = [...REQUIRED, ...OPTIONAL];
  const problems = REQUIRED.filter((name) => !sections.get(name)).map(
    (name) => `the section "${name}" is missing or empty`,
  );
  if (description === '') problems.push('the front matter has no description');
  for (const name of sections.keys())
    if (!known.includes(name)) problems.push(`the section "${name}" is not known`);
  const listed = [...(sections.get('Slots') ?? '').matchAll(/^- `([^`]+)`/gm)]
    .map(([, name]) => name)
    .sort();
  const slots = slotsOf(source);
  if (listed.join() !== slots.join())
    problems.push(`the slots are "${slots.join(', ')}", the section names "${listed.join(', ')}"`);
  for (const line of advice.split('\n'))
    if (isInternal(line)) problems.push(`an internal word is in "${line.trim()}"`);
  return problems.map((problem) => `${contract.name}: ${problem}`);
};

export const componentPage = (sources: Sources): string => {
  const { name } = sources.contract;
  const { description, sections } = readDocument(sources.advice);
  const part = (title: string, body: string | undefined): string[] =>
    body ? [`## ${title}`, body] : [];
  return [
    `# ${name}`,
    description,
    `\`import ${name} from '@odere-pro/ui-components-kit-astro/${name}.astro';\``,
    ...part('Use it when', sections.get('Use it when')),
    ...part('Use something else when', sections.get('Use something else when')),
    ...part('Needs', sections.get('Needs')),
    ...part('Props', propTable(sources)),
    ...part('Slots', sections.get('Slots')),
    ...part('Events', eventTable(sources)),
    ...part('Accessibility', sections.get('Accessibility')),
    ...part('Mistakes', sections.get('Mistakes')),
    ...part('Example', `\`\`\`astro\n${sources.example.trim()}\n\`\`\``),
  ]
    .join('\n\n')
    .concat('\n');
};
