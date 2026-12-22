import { parseCsv, toRecords } from '../behaviours/csv-table.ts';

export type Term = { term: string; group: string; definition: string; do_not_use: string };

export const readTerms = (csv: string): Term[] => toRecords(parseCsv(csv)) as Term[];

export type Group = { group: string; holds: string; checks: string };

export const readGroups = (csv: string): Group[] => toRecords(parseCsv(csv)) as Group[];
