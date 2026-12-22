import { parseCsv } from '../behaviours/csv-table.ts';

export function toRecords(rows: string[][]): Record<string, string>[] {
  const [head = [], ...data] = rows;
  return data.map((row) => Object.fromEntries(head.map((name, i) => [name, row[i] ?? ''])));
}

export type Term = { term: string; group: string; definition: string; do_not_use: string };

export const readTerms = (csv: string): Term[] => toRecords(parseCsv(csv)) as Term[];

export type Group = { group: string; holds: string; checks: string };

export const readGroups = (csv: string): Group[] => toRecords(parseCsv(csv)) as Group[];
