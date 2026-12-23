import type { Field, Infer, InferGiven, Shape } from './schema.ts';

type Values = Readonly<Record<string, unknown>>;

const isRecord = (value: unknown): value is Values =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const isEmpty = (field: Field, value: unknown): boolean => {
  if (value === undefined || value === null || Number.isNaN(value)) return true;
  if ((field.type === 'string' || field.type === 'list') && field.emptyMeans !== undefined)
    return false;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return isRecord(value) && Object.keys(value).length === 0;
};

const givenValue = (field: Field, value: unknown): unknown => {
  if (field.type === 'shape' && isRecord(value)) return givenIn(field.fields, value);
  if (field.type === 'list' && Array.isArray(value))
    return value.map((item: unknown) => givenValue(field.of, item));
  return value;
};

const givenIn = (shape: Shape, values: Values): Values =>
  Object.fromEntries(
    Object.entries(values).flatMap(([name, value]) => {
      const field = Object.hasOwn(shape, name) ? shape[name] : undefined;
      if (field === undefined) return [[name, value]];
      return field.optional && isEmpty(field, value) ? [] : [[name, givenValue(field, value)]];
    }),
  );

export const givenProps = <const S extends Shape, P extends object>(
  shape: S,
  props: P,
): InferGiven<S> & Omit<P, keyof S> =>
  givenIn(shape, props as Values) as InferGiven<S> & Omit<P, keyof S>;

type Fault = { readonly path: string; readonly text: string };
type Ask = (field: Field, value: unknown) => string | undefined;

const faultsIn = (ask: Ask, field: Field, value: unknown, path: string): Fault[] => {
  const text = ask(field, value);
  if (text !== undefined) return [{ path, text }];
  if (field.type === 'shape' && isRecord(value))
    return faultsOf(ask, field.fields, value, `${path}.`);
  if (field.type === 'list' && Array.isArray(value))
    return value.flatMap((item: unknown, i) => faultsIn(ask, field.of, item, `${path}[${i}]`));
  return [];
};

const faultsOf = (ask: Ask, shape: Shape, values: Values, path = ''): Fault[] =>
  Object.entries(shape).flatMap(([name, field]) =>
    field.optional && values[name] === undefined
      ? []
      : faultsIn(ask, field, values[name], `${path}${name}`),
  );

const missingWords: Ask = (field, value) => {
  if (value !== undefined && value !== null) return undefined;
  if (field.type === 'string') return 'the text is empty';
  return field.type === 'number'
    ? `${String(value)} is not a finite number`
    : 'the value is missing';
};

const emptyWords: Ask = (field, value) => {
  if (field.type === 'list')
    return field.emptyMeans === undefined && isEmpty(field, value)
      ? 'the list is empty'
      : undefined;
  if (typeof value !== 'string' || value.trim() !== '') return undefined;
  if (field.type === 'enum') return 'the value is missing';
  return field.type === 'string' && field.emptyMeans === undefined
    ? 'the text is empty'
    : undefined;
};

const textOf = ({ path, text }: Fault): string => `${path}: ${text}`;

export const problemsOf =
  <const S extends Shape, R extends unknown[]>(
    shape: S,
    check: (props: InferGiven<S>, ...rest: R) => string[] = () => [],
  ) =>
  (props: Infer<S>, ...rest: R): string[] => {
    const given = givenProps(shape, props);
    const missing = faultsOf(missingWords, shape, given as Values);
    if (missing.length > 0) return missing.map(textOf);
    const problems = check(given as InferGiven<S>, ...rest);
    const named = (path: string) =>
      [path, path.replace(/\[.*$/, '')].some((place) =>
        problems.some((problem) => problem.startsWith(`${place}: `)),
      );
    const empty = faultsOf(emptyWords, shape, given as Values).filter(({ path }) => !named(path));
    return [...empty.map(textOf), ...problems];
  };
