import type { Contract } from '@odere-pro/ui-components-kit-core';
import { readDocument, readRows } from './markdown.ts';
import { propRows } from './props.ts';
import { svelteWords } from './svelte-words.ts';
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
const OWN_PROPS = /^\s*type Own = ([\s\S]*?\});?$/m;
const SNIPPET = /(\w+)\??:\s*Snippet\b/g;
const LISTED = /^- `([^`]+)`:/gm;

const namesIn = (text: string, pattern: RegExp): string[] =>
  [...text.matchAll(pattern)].map(([, name = '']) => name).sort();

export const snippetsOf = (source: string): string[] =>
  namesIn(OWN_PROPS.exec(source)?.[1] ?? '', SNIPPET);

export const listedSnippets = (advice: string): string[] =>
  namesIn(svelteWords(readDocument(advice).sections.get('Slots') ?? ''), LISTED);

const BINDABLE = /(\w+)(?:: \w+)? = \$bindable\(\)/g;

export const bindableOf = (source: string): string[] => namesIn(source, BINDABLE);

const code = (text: string): string => `\`${text}\``;
const bare = (text = ''): string => text.replaceAll('`', '').trim();
const words = (text = ''): string => svelteWords(plain(text));

const propTable = ({ contract, spec, source }: Sources): string => {
  const types = new Map(propRows(contract).map((row) => [row.name, row]));
  const bindable = bindableOf(source);
  const rows = readRows(readDocument(spec).sections.get('Props') ?? '', 'Prop').map((row) => {
    const name = bare(row.Prop);
    const known = types.get(name);
    const type = known ? code(known.type) : words(row.Values);
    const does = `${words(row.Definition)}${bindable.includes(name) ? `. Works with ${code(`bind:${name}`)}` : ''}`;
    const start = known ? known.fallback : words(row.Default);
    const value = known?.fallback === 'optional' ? words(row.Default) : start;
    return [code(name), type, value === '' ? 'No value' : value, does];
  });
  return rows.length === 0 ? 'No props.' : table(['Prop', 'Type', 'Default', 'What it does'], rows);
};

const eventRows = (spec: string) =>
  readRows(readDocument(spec).sections.get('Props') ?? '', 'Event');

export const eventsOf = (spec: string): string[] => eventRows(spec).map((row) => bare(row.Event));

const eventTable = ({ spec }: Sources): string | undefined => {
  const rows = eventRows(spec).map((row) => [
    code(bare(row.Event)),
    words(row.Payload ?? 'None'),
    words(row.When),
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
  if (source === '') problems.push('no component in packages/svelte/src/components/');
  const listed = listedSnippets(advice);
  const snippets = snippetsOf(source);
  if (listed.join() !== snippets.join())
    problems.push(
      `the snippets are "${snippets.join(', ')}", the section names "${listed.join(', ')}"`,
    );
  for (const line of advice.split('\n'))
    if (isInternal(line)) problems.push(`an internal word is in "${line.trim()}"`);
  return problems.map((problem) => `${contract.name}: ${problem}`);
};

export const componentPage = (sources: Sources): string => {
  const { name } = sources.contract;
  const { description, sections } = readDocument(svelteWords(sources.advice));
  const part = (title: string, body: string | undefined): string[] =>
    body ? [`## ${title}`, body] : [];
  return [
    `# ${name}`,
    description,
    `\`import ${name} from '@odere-pro/ui-components-kit-svelte/${name}.svelte';\``,
    ...part('Use it when', sections.get('Use it when')),
    ...part('Use something else when', sections.get('Use something else when')),
    ...part('Needs', sections.get('Needs')),
    ...part('Props', propTable(sources)),
    ...part('Slots', sections.get('Slots')),
    ...part('Events', eventTable(sources)),
    ...part('Accessibility', sections.get('Accessibility')),
    ...part('Mistakes', sections.get('Mistakes')),
    ...part('Example', `\`\`\`svelte\n${sources.example.trim()}\n\`\`\``),
  ]
    .join('\n\n')
    .concat('\n');
};
