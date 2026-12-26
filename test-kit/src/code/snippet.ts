import { componentText, jsxOf } from './jsx.ts';
import { besideOf, fileEnding, importOf, SCOPE } from './libraries.ts';
import type { CodeFile, Library, NamedPart } from './types.ts';
import { tagOf } from './tag.ts';
import { attributeText, tagText } from './values.ts';

type Args = Readonly<Record<string, unknown>>;
type Slot = { component?: unknown; props?: Args; slots?: Args };

export type SnippetInput = {
  readonly library: Library;
  readonly name: string;
  readonly args: Args;
  readonly parts: readonly NamedPart[];
  readonly icons: Readonly<Record<string, unknown>>;
  readonly from?: string;
};

const isSame = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  const [one, other] = [a, b].map((item) => (item as { moduleId?: string } | null)?.moduleId);
  return one !== undefined && one === other;
};

const htmlText = (text: string): string => text.replace(/[{}]/g, (sign) => `{'${sign}'}`);
const without = (args: Args): Args =>
  Object.fromEntries(
    Object.entries(args).filter(([key, value]) => key !== 'slots' && value !== undefined),
  );

export const snippetOf = ({
  library,
  name,
  args,
  parts,
  icons,
  from = importOf(library, name),
}: SnippetInput): CodeFile[] => {
  const imports = new Map<string, string>([[name, from]]);
  const usedIcons = new Set<string>();
  const files = new Map<string, CodeFile>();
  const isAstro = library === 'astro';
  const isReact = library === 'react';

  const iconText = (svg: unknown): string | undefined => {
    const icon = Object.keys(icons).find((key) => icons[key] === svg);
    if (icon === undefined) return undefined;
    usedIcons.add(icon);
    if (isReact) {
      imports.set('Icon', importOf(library, 'Icon'));
      return `<Icon svg={${icon}} />`;
    }
    return isAstro ? `<Fragment set:html={${icon}} />` : `{@html ${icon}}`;
  };

  const partText = ({ component, props = {}, slots = {} }: Slot, indent: string): string => {
    const icon = 'svg' in props ? iconText(props.svg) : undefined;
    if (icon !== undefined) return `${indent}${icon}`;
    const known = parts.find(({ part }) => isSame(part, component));
    if (known === undefined) throw new Error(`${name}: a slot holds a part that no import names`);
    if (known.files.length === 0) imports.set(known.name, importOf(library, known.name));
    else imports.set(known.name, besideOf(library, known.files[0]?.name ?? ''));
    for (const file of known.files) files.set(file.name, file);
    return markup(known.name, { ...props, slots }, indent);
  };

  const contentText = (value: unknown, indent: string): string => {
    if (Array.isArray(value)) return value.map((item) => contentText(item, indent)).join('\n');
    if (typeof value === 'string') return `${indent}${isReact ? jsxOf(value) : htmlText(value)}`;
    const isSlot = typeof value === 'object' && value !== null && 'component' in value;
    return partText(isSlot ? value : { component: value }, indent);
  };

  const slotText = (slot: string, value: unknown, indent: string): string => {
    if (slot === 'default') return contentText(value, indent);
    const content = contentText(value, `${indent}  `);
    return isAstro
      ? `${indent}<Fragment slot="${slot}">\n${content}\n${indent}</Fragment>`
      : `${indent}{#snippet ${slot}()}\n${content}\n${indent}{/snippet}`;
  };

  const slotProp = (slot: string, value: unknown, indent: string): string => {
    const isAlone = typeof value !== 'string' && !Array.isArray(value);
    const inner = contentText(value, isAlone ? `${indent}  ` : `${indent}    `);
    if (isAlone)
      return inner.includes('\n')
        ? `${slot}={\n${inner}\n${indent}}`
        : `${slot}={${inner.trimStart()}}`;
    return `${slot}={\n${indent}  <>\n${inner}\n${indent}  </>\n${indent}}`;
  };

  const markup = (part: string, given: Args, indent: string): string => {
    const slots = Object.entries((given.slots ?? {}) as Args).filter(
      ([, value]) => value !== undefined,
    );
    const isProp = ([slot]: [string, unknown]): boolean => isReact && slot !== 'default';
    return tagText(
      part,
      [
        ...Object.entries(without(given)).map(([key, value]) =>
          attributeText(key, value, `${indent}  `),
        ),
        ...slots.filter(isProp).map(([slot, value]) => slotProp(slot, value, `${indent}  `)),
      ],
      slots
        .filter((slot) => !isProp(slot))
        .map(([slot, value]) => slotText(slot, value, `${indent}  `))
        .join('\n'),
      indent,
    );
  };

  const body = markup(name, args, '');
  const lines = [
    ...(usedIcons.size > 0
      ? [`import { ${[...usedIcons].sort().join(', ')} } from '${SCOPE}icons';`]
      : []),
    ...[...imports].map(([part, path]) => `import ${part} from '${path}';`),
  ];
  if (isReact)
    return [
      { name: `${name}Example.tsx`, code: componentText(`${name}Example`, lines, body) },
      ...files.values(),
    ];
  const head = isAstro
    ? `---\n${lines.join('\n')}\n---\n\n`
    : `<script lang="ts">\n${lines.map((line) => `  ${line}`).join('\n')}\n</script>\n\n`;
  return [
    { name: `${name}Example${fileEnding(library)}`, code: `${head}${body}\n` },
    ...files.values(),
  ];
};

export const changedExample = (source: string, name: string, start: Args, now: Args): string => {
  const tag = tagOf(source, name);
  if (tag === undefined) return source;
  const changed = [...new Set([...Object.keys(start), ...Object.keys(now)])].filter(
    (key) => JSON.stringify(start[key]) !== JSON.stringify(now[key]),
  );
  if (changed.length === 0) return source;
  const line = source.lastIndexOf('\n', tag.start) + 1;
  const indent = /^\s*/.exec(source.slice(line))?.[0] ?? '';
  const kept = tag.attributes.flatMap(({ name: key, start: from, end }) => {
    if (!changed.includes(key)) return [source.slice(from, end)];
    return now[key] === undefined || now[key] === false
      ? []
      : [attributeText(key, now[key], `${indent}  `)];
  });
  const added = changed
    .filter((key) => !tag.attributes.some((attribute) => attribute.name === key))
    .filter((key) => now[key] !== undefined && now[key] !== false)
    .map((key) => attributeText(key, now[key], `${indent}  `));
  const isClosed = source[tag.end] === '/';
  const text = tagText(name, [...kept, ...added], isClosed ? '' : '\0', indent);
  const opened = isClosed ? text : text.slice(0, text.indexOf('\0') - 1);
  return `${source.slice(0, tag.start)}${opened.slice(indent.length)}${source.slice(tag.end + (isClosed ? 2 : 1))}`;
};
