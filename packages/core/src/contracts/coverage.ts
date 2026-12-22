import type { Contract } from './schema.ts';

export const fixtureName = (value: string): string =>
  value.replace(/[-\s]+(\w)/g, (_, letter: string) => letter.toUpperCase());

export function missingFixtures(contract: Contract): string[] {
  const missing: string[] = [];
  const fixtures: Readonly<Record<string, Readonly<Record<string, unknown>>>> = contract.fixtures;
  for (const [prop, field] of Object.entries(contract.props)) {
    if (field.type === 'enum') {
      for (const value of field.values) {
        const name = fixtureName(value);
        const fixture = fixtures[name];
        const set = fixture?.[prop];
        const shown = set === value || (set === undefined && field.fallback === value);
        if (!fixture || !shown) missing.push(`${contract.name}.${name}: ${prop} = ${value}`);
      }
    }
    if (field.type === 'boolean' && fixtures[prop]?.[prop] !== true) {
      missing.push(`${contract.name}.${prop}: ${prop} = true`);
    }
  }
  return missing;
}
