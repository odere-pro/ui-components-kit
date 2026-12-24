import { isEmpty } from './given.ts';

export type Field =
  | { readonly type: 'string'; readonly optional: boolean; readonly emptyMeans?: string }
  | { readonly type: 'number'; readonly optional: boolean }
  | { readonly type: 'boolean'; readonly optional: boolean }
  | {
      readonly type: 'enum';
      readonly values: readonly string[];
      readonly fallback?: string;
      readonly optional: boolean;
    }
  | {
      readonly type: 'list';
      readonly of: Field;
      readonly optional: boolean;
      readonly emptyMeans?: string;
    }
  | { readonly type: 'shape'; readonly fields: Shape; readonly optional: boolean }
  | { readonly type: 'map'; readonly of: Field; readonly optional: boolean };

export type Shape = { readonly [name: string]: Field };

type Empty = null | undefined;

type Value<F, E> = [Field] extends [F]
  ? unknown
  : F extends { type: 'string' }
    ? string
    : F extends { type: 'number' }
      ? number
      : F extends { type: 'boolean' }
        ? boolean
        : F extends { type: 'enum'; values: readonly (infer V)[] }
          ? V
          : F extends { type: 'list'; of: infer O }
            ? Value<O, E>[]
            : F extends { type: 'shape'; fields: infer S }
              ? Props<S, E>
              : F extends { type: 'map'; of: infer O }
                ? Record<string, Value<O, E>>
                : never;

type RequiredPart<S, E> = {
  [K in keyof S as S[K] extends { optional: true } ? never : K]: Value<S[K], E>;
};
type OptionalPart<S, E> = {
  [K in keyof S as S[K] extends { optional: true } ? K : never]?: Value<S[K], E> | E;
};
type Simplify<T> = { [K in keyof T]: T[K] } & {};
type Props<S, E> = Simplify<RequiredPart<S, E> & OptionalPart<S, E>>;

export type Infer<S> = Props<S, Empty>;
export type InferGiven<S> = Props<S, never>;

export const string = () => ({ type: 'string', optional: false }) as const;
export const number = () => ({ type: 'number', optional: false }) as const;
export const boolean = () => ({ type: 'boolean', optional: false }) as const;
export const oneOf = <const V extends readonly string[]>(values: V, fallback?: V[number]) =>
  fallback === undefined
    ? ({ type: 'enum', values, optional: false } as const)
    : ({ type: 'enum', values, fallback, optional: false } as const);
export const listOf = <const F extends Field>(of: F) =>
  ({ type: 'list', of, optional: false }) as const;
export const shape = <const S extends Shape>(fields: S) =>
  ({ type: 'shape', fields, optional: false }) as const;
export const mapOf = <const F extends Field>(of: F) =>
  ({ type: 'map', of, optional: false }) as const;
export const optional = <const F extends Field>(field: F) =>
  ({ ...field, optional: true }) as Omit<F, 'optional'> & { readonly optional: true };
export const mayBeEmpty = <const F extends Extract<Field, { type: 'string' | 'list' }>>(
  field: F,
  emptyMeans: string,
) => ({ ...field, emptyMeans }) as F & { readonly emptyMeans: string };
export const optionalText = (emptyMeans: string) =>
  ({ type: 'string', optional: true, emptyMeans }) as const;

export type ContractGroup = 'component' | 'layout';

export type Fixtures<P> = { readonly default: P } & { readonly [name: string]: P };

export type Contract<S extends Shape = Shape> = {
  readonly name: string;
  readonly group: ContractGroup;
  readonly props: S;
  readonly fixtures: Fixtures<Infer<S>>;
  readonly iconLabels?: readonly (keyof S & string)[];
};

export type PropsOf<C> = C extends Contract<infer S> ? Infer<S> : never;
export type GivenOf<C> = C extends Contract<infer S> ? InferGiven<S> : never;

export const defineContract = <const S extends Shape>(contract: {
  name: string;
  group: ContractGroup;
  props: S;
  fixtures: Fixtures<Infer<S>>;
  iconLabels?: readonly (keyof S & string)[];
}): Contract<S> => contract;

const typeOf = (value: unknown): string => {
  if (Array.isArray(value)) return 'list';
  if (value === null) return 'null';
  return typeof value === 'object' ? 'shape' : typeof value;
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeOf(value) === 'shape';

function fitsField(field: Field, value: unknown, path: string): string[] {
  switch (field.type) {
    case 'string':
    case 'number':
    case 'boolean':
      return typeof value === field.type
        ? []
        : [`${path}: expected ${field.type}, got ${typeOf(value)}`];
    case 'enum':
      return typeof value === 'string' && field.values.includes(value)
        ? []
        : [`${path}: expected one of ${field.values.join(', ')}, got ${String(value)}`];
    case 'list':
      return Array.isArray(value)
        ? value.flatMap((item, i) => fitsField(field.of, item, `${path}[${i}]`))
        : [`${path}: expected list, got ${typeOf(value)}`];
    case 'map':
      return isRecord(value)
        ? Object.entries(value).flatMap(([key, item]) =>
            fitsField(field.of, item, `${path}.${key}`),
          )
        : [`${path}: expected map, got ${typeOf(value)}`];
    case 'shape':
      return fits(field.fields, value, path);
  }
}

export function fits(props: Shape, value: unknown, path = 'props'): string[] {
  if (!isRecord(value)) return [`${path}: expected shape, got ${typeOf(value)}`];
  const problems: string[] = [];
  for (const [name, field] of Object.entries(props)) {
    if (!(name in value)) {
      if (!field.optional) problems.push(`${path}.${name}: missing`);
      continue;
    }
    if (field.optional && isEmpty(field, value[name])) continue;
    problems.push(...fitsField(field, value[name], `${path}.${name}`));
  }
  for (const name of Object.keys(value)) {
    if (!(name in props)) problems.push(`${path}.${name}: unknown prop`);
  }
  return problems;
}
