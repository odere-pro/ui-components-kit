import { compile, parse, type AST } from 'svelte/compiler';
import type { Contract, Field } from '@odere-pro/ui-components-kit-core';

export interface Known {
  readonly contract: Contract;
  readonly snippets: readonly string[];
  readonly events: readonly string[];
}

type Given = readonly [name: string, value: unknown];
type Use = { name: string; props: Given[]; snippets: string[]; isSpread: boolean };
type Node = AST.Fragment['nodes'][number];

const PACKAGE = '@odere-pro/ui-components-kit-svelte/';
const NATIVE = /^(?:id|class|hidden|style|autocomplete|data-[\w-]+|aria-[\w-]+|onclick)$/;
const DYNAMIC = Symbol('dynamic');

const literalOf = (value: AST.Attribute['value']): unknown => {
  if (value === true) return true;
  const parts = Array.isArray(value) ? value : [value];
  const [part] = parts;
  if (parts.length !== 1 || part === undefined) return DYNAMIC;
  if (part.type === 'Text') return part.data;
  return part.expression.type === 'Literal' ? part.expression.value : DYNAMIC;
};

const useOf = (node: AST.Component): Use => {
  const own = node.fragment.nodes;
  const named = own.flatMap((child) =>
    child.type === 'SnippetBlock' ? [child.expression.name] : [],
  );
  const hasContent = own.some(
    (child) =>
      child.type !== 'SnippetBlock' && !(child.type === 'Text' && child.data.trim() === ''),
  );
  return {
    name: node.name,
    props: node.attributes.flatMap((given): Given[] =>
      given.type === 'Attribute' ? [[given.name, literalOf(given.value)]] : [],
    ),
    snippets: hasContent ? [...named, 'children'] : named,
    isSpread: node.attributes.some(({ type }) => type === 'SpreadAttribute'),
  };
};

const isNode = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && 'type' in value;

const usesIn = (value: unknown): Use[] => {
  if (Array.isArray(value)) return value.flatMap(usesIn);
  if (!isNode(value)) return [];
  const own = value.type === 'Component' ? [useOf(value)] : [];
  return [...own, ...Object.values(value).flatMap(usesIn)];
};

const fitsType = (field: Field, value: unknown): boolean => {
  if (value === DYNAMIC) return true;
  if (field.type === 'enum') return (field.values as readonly unknown[]).includes(value);
  return typeof value === field.type;
};

const useProblems = (
  { name, props, snippets, isSpread }: Use,
  known: Known | undefined,
): string[] => {
  if (known === undefined) return [`${name} is not a component of the library`];
  const shape: Readonly<Record<string, Field>> = known.contract.props;
  const names = props.map(([prop]) => prop);
  return [
    ...props.flatMap(([prop, value]) => {
      const field = Object.hasOwn(shape, prop) ? shape[prop] : undefined;
      if (field !== undefined)
        return fitsType(field, value) ? [] : [`${name}.${prop} has a wrong value`];
      const isKnown = NATIVE.test(prop) || known.events.some((event) => prop === `on${event}`);
      return isKnown ? [] : [`${name} has no prop ${prop}`];
    }),
    ...Object.entries(shape).flatMap(([prop, field]) =>
      field.optional || isSpread || names.includes(prop) ? [] : [`${name} needs the prop ${prop}`],
    ),
    ...snippets
      .filter((snippet) => !known.snippets.includes(snippet))
      .map((snippet) => `${name} has no snippet ${snippet}`),
  ];
};

const importsOf = (root: AST.Root): ReadonlyMap<string, string> =>
  new Map(
    (root.instance?.content.body ?? []).flatMap((line) =>
      line.type === 'ImportDeclaration' && String(line.source.value).startsWith(PACKAGE)
        ? line.specifiers.map(({ local }) => [local.name, String(line.source.value)] as const)
        : [],
    ),
  );

const compileProblems = (source: string, filename: string): string[] =>
  (['client', 'server'] as const).flatMap((generate) =>
    compile(source, { filename, generate, runes: true }).warnings.map(({ code }) => code),
  );

export const exampleProblems = (
  source: string,
  filename: string,
  known: ReadonlyMap<string, Known>,
): string[] => {
  const root = parse(source, { modern: true });
  const imports = importsOf(root);
  const uses = usesIn(root.fragment);
  const used = new Set(uses.map(({ name }) => name));
  return [
    ...compileProblems(source, filename),
    ...[...imports].flatMap(([name, path]) => [
      ...(path === `${PACKAGE}${name}.svelte` ? [] : [`${name} comes from ${path}`]),
      ...(used.has(name) ? [] : [`${name} is not used`]),
    ]),
    ...uses.flatMap((use) => [
      ...(imports.has(use.name) ? [] : [`${use.name} has no import`]),
      ...useProblems(use, known.get(use.name)),
    ]),
  ];
};
