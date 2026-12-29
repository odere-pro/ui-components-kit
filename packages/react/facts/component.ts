import type { Contract } from '@odere-pro/ui-components-kit-core';
import { readDocument, readRows } from './markdown.ts';
import { propRows } from './props.ts';
import { reactWords } from './react-words.ts';
import { controlRows, controlText, controlledOf } from './control-props.ts';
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
const OWN_PROPS = /^type Own = ([\s\S]*?\});?$/m;
const SLOT = /(\w+)\?:\s*(?:\([^)]*\) => )?ReactNode\b/g;
const CLIENT = /^'use client';$/m;
const LISTED = /^- `([^`]+)`:/gm;

const namesIn = (text: string, pattern: RegExp): string[] =>
  [...text.matchAll(pattern)].map(([, name = '']) => name).sort();

export const slotsOf = (source: string): string[] =>
  namesIn(OWN_PROPS.exec(source)?.[1] ?? '', SLOT);

export const listedSlots = (advice: string): string[] =>
  namesIn(reactWords(readDocument(advice).sections.get('Slots') ?? ''), LISTED);

const code = (text: string): string => `\`${text}\``;
const bare = (text = ''): string => text.replaceAll('`', '').trim();
const words = (text = ''): string => reactWords(plain(text));

const propTable = ({ contract, spec, source }: Sources): string => {
  const types = new Map(propRows(contract).map((row) => [row.name, row]));
  const controlled = controlledOf(source);
  const rows = readRows(readDocument(spec).sections.get('Props') ?? '', 'Prop').map((row) => {
    const name = bare(row.Prop);
    const known = types.get(name);
    const type = known ? code(known.type) : words(row.Values);
    const definition = words(row.Definition);
    const isControlled = name === controlled?.name;
    const does = isControlled ? controlText(definition) : definition;
    const start = known ? known.fallback : words(row.Default);
    const isNeeded = isControlled && start === 'required';
    const value = start === 'optional' ? words(row.Default) : start;
    return [
      code(name),
      type,
      isNeeded ? `required, or \`${controlled.first}\`` : value || 'No value',
      does,
    ];
  });
  const own = controlled === undefined ? [] : controlRows(controlled);
  const all = [...rows, ...own.map(([name, type, ...rest]) => [code(name), code(type), ...rest])];
  return all.length === 0 ? 'No props.' : table(['Prop', 'Type', 'Default', 'What it does'], all);
};

const eventRows = (spec: string) =>
  readRows(readDocument(spec).sections.get('Props') ?? '', 'Event');

const listenerOf = (event: string): string => `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;

const eventTable = ({ spec }: Sources): string | undefined => {
  const rows = eventRows(spec).map((row) => [
    code(bare(row.Event)),
    code(listenerOf(bare(row.Event))),
    words(row.Payload ?? 'None'),
    words(row.When),
  ]);
  return rows.length === 0 ? undefined : table(['Event', 'Prop', '`event.detail`', 'When'], rows);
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
  if (source === '') problems.push('no component in packages/react/src/components/');
  const listed = listedSlots(advice);
  const slots = slotsOf(source);
  if (listed.join() !== slots.join())
    problems.push(`the slots are "${slots.join(', ')}", the section names "${listed.join(', ')}"`);
  for (const line of advice.split('\n'))
    if (isInternal(line)) problems.push(`an internal word is in "${line.trim()}"`);
  return problems.map((problem) => `${contract.name}: ${problem}`);
};

export const isClient = (source: string): boolean => CLIENT.test(source);

const placeOf = (source: string): string =>
  isClient(source)
    ? "This is a Client Component. A Server Component can draw it, but only a file that starts with `'use client'` can give it a function."
    : "This is a Shared Component: its file has no `'use client'`, so it also runs as a Server Component.";

export const componentPage = (sources: Sources): string => {
  const { name } = sources.contract;
  const { description, sections } = readDocument(reactWords(sources.advice));
  const part = (title: string, body: string | undefined): string[] =>
    body ? [`## ${title}`, body] : [];
  return [
    `# ${name}`,
    description,
    `\`import ${name} from '@odere-pro/ui-components-kit-react/${name}';\``,
    placeOf(sources.source),
    ...part('Use it when', sections.get('Use it when')),
    ...part('Use something else when', sections.get('Use something else when')),
    ...part('Needs', sections.get('Needs')),
    ...part('Props', propTable(sources)),
    ...part('Slots', sections.get('Slots')),
    ...part('Events', eventTable(sources)),
    ...part('Accessibility', sections.get('Accessibility')),
    ...part('Mistakes', sections.get('Mistakes')),
    ...part('Example', `\`\`\`tsx\n${sources.example.trim()}\n\`\`\``),
  ]
    .join('\n\n')
    .concat('\n');
};
