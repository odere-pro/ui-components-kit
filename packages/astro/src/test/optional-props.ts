import type { Contract, Field, Shape } from '@odere-pro/ui-components-kit-core';

export type Props = Readonly<Record<string, unknown>>;
export type Place = { readonly path: readonly string[]; readonly field: Field };
export type Needs = Readonly<Record<string, { readonly alone?: Props; readonly bare: Props }>>;
export type Case = { readonly name: string; readonly bare: Props; readonly alone: Props } & Place;

const isRecord = (value: unknown): value is Props => typeof value === 'object' && value !== null;

const placesOf = (shape: Shape, wanted: boolean, before: readonly string[] = []): Place[] =>
  Object.entries(shape).flatMap(([name, field]) => {
    const path = [...before, name];
    const own = field.optional === wanted ? [{ path, field }] : [];
    if (field.type === 'shape') return [...own, ...placesOf(field.fields, wanted, path)];
    if (field.type === 'list' && field.of.type === 'shape')
      return [...own, ...placesOf(field.of.fields, wanted, [...path, '0'])];
    return own;
  });

export const optionalPlaces = (shape: Shape): Place[] => placesOf(shape, true);
export const requiredPlaces = (shape: Shape): Place[] => placesOf(shape, false);

export const valueAt = (props: unknown, [name, ...rest]: readonly string[]): unknown => {
  if (name === undefined) return props;
  return isRecord(props) ? valueAt(props[name], rest) : undefined;
};

export const withValue = (
  props: unknown,
  [name, ...rest]: readonly string[],
  value: unknown,
): unknown => {
  if (name === undefined) return value;
  if (Array.isArray(props))
    return props.map((item: unknown, i) =>
      String(i) === name ? withValue(item, rest, value) : item,
    );
  const record = isRecord(props) ? props : {};
  return { ...record, [name]: withValue(record[name], rest, value) };
};

export const withoutValue = (props: Props, path: readonly string[]): Props => {
  const parent = path.slice(0, -1);
  const own = Object.entries(valueAt(props, parent) as Props);
  const rest = Object.fromEntries(own.filter(([name]) => name !== path.at(-1)));
  return withValue(props, parent, rest) as Props;
};

const bareOf = (shape: Shape, props: Props, keep: readonly string[]): Props =>
  Object.fromEntries(
    Object.entries(props).flatMap(([name, value]) => {
      const field = shape[name];
      const [kept, ...rest] = keep;
      if (field === undefined || (field.optional && name !== kept)) return [];
      return [[name, bareValue(field, value, name === kept ? rest : [])]];
    }),
  );

const bareValue = (field: Field, value: unknown, keep: readonly string[]): unknown => {
  if (field.type === 'shape') return bareOf(field.fields, value as Props, keep);
  if (field.type !== 'list' || !Array.isArray(value)) return value;
  return value.map((item: unknown, i) =>
    bareValue(field.of, item, String(i) === keep[0] ? keep.slice(1) : []),
  );
};

const sampleOf = (field: Field): unknown => {
  switch (field.type) {
    case 'string':
      return 'a';
    case 'number':
      return 2;
    case 'boolean':
      return true;
    case 'enum':
      return field.values[0];
    case 'list':
      return [sampleOf(field.of)];
    default:
      throw new Error(`a fixture must show a ${field.type}`);
  }
};

export const casesOf = (contract: Contract, samples: Props = {}, needs: Needs = {}): Case[] => {
  const fixtures: Props[] = Object.values(contract.fixtures);
  return optionalPlaces(contract.props).map((place) => {
    const { path, field } = place;
    const name = `${contract.name}.${path.join('.')}`;
    const shown = fixtures.find((fixture) => valueAt(fixture, path) !== undefined);
    const base = bareOf(contract.props, shown ?? contract.fixtures.default, path);
    const list = path.slice(0, -2);
    const held = shown ? undefined : samples[[contract.name, ...list].join('.')];
    const kept = held === undefined ? base : (withValue(base, list, held) as Props);
    const alone = shown ? kept : withValue(kept, path, samples[name] ?? sampleOf(field));
    const bare = shown ? withoutValue(kept, path) : kept;
    return {
      ...place,
      name,
      alone: { ...needs[name]?.alone, ...(alone as Props) },
      bare: { ...needs[name]?.bare, ...bare },
    };
  });
};
