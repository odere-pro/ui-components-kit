import type { PartEndProps, SearchDialogProps } from '@odere-pro/ui-components-kit-core';
import { sections as apiSections } from '../../compositions/api-reference/data.ts';
import { sections as budgetSections } from '../../compositions/budget-chart/data.ts';
import {
  commands,
  rowId,
  sections as commandSections,
} from '../../compositions/command-reference/data.ts';
import { sections as diagramSections } from '../../compositions/diagram-with-a-key/data.ts';
import { numberOfQuestion, questions } from '../../compositions/questions/data.ts';
import type { SectionEntry } from '../../compositions/shared/sections.ts';
import { sections as stepSections } from '../../compositions/steps-with-commands/data.ts';
import { sections as aboutSections } from './about.ts';
import { caseId, cases, sections as caseSections } from './cases.ts';
import { documents, documentHref, homeHref } from './documents.ts';

type Entry = { id: string; label: string; number: string };
type DocsPart = { id: string; number: string; title: string; time: string; items: Entry[] };

const entries = (part: string, sections: readonly SectionEntry[]): Entry[] =>
  sections.map(({ id, title }, index) => ({
    id,
    label: title,
    number: `${part}.${String(index + 1)}`,
  }));

const partOf = (
  number: string,
  id: string,
  title: string,
  time: string,
  sections: readonly SectionEntry[],
): DocsPart => ({ id, number, title, time, items: entries(number, sections) });

export const parts: readonly DocsPart[] = [
  partOf('1', 'about', 'About the service', '2 min', aboutSections),
  partOf('2', 'set-up', 'Set up', '4 min', stepSections),
  partOf('3', 'architecture', 'Architecture', '5 min', diagramSections),
  partOf('4', 'reference', 'Reference', '7 min', [...commandSections, ...apiSections]),
  {
    id: 'faq',
    number: '5',
    title: 'Questions',
    time: '3 min',
    items: questions.map(({ id, title }, index) => ({
      id,
      label: title,
      number: numberOfQuestion(index),
    })),
  },
  partOf('6', 'results', 'Results', '4 min', [...budgetSections, ...caseSections]),
];

export type PartId = 'about' | 'set-up' | 'architecture' | 'reference' | 'faq' | 'results';

export const partLinks = parts.map(({ id, number, title, time }) => ({
  id,
  number,
  label: title,
  time,
}));

export const part = (id: PartId): DocsPart => {
  const found = parts.find((one) => one.id === id);
  if (found === undefined) throw new Error(`no part ${id} in the page`);
  return found;
};

export const endOf = (id: PartId): PartEndProps => {
  const index = parts.findIndex((one) => one.id === id);
  const [previous, next] = [parts[index - 1], parts[index + 1]];
  return {
    label: `After: ${part(id).title}`,
    ...(previous && {
      previous: { href: `#${previous.id}`, label: `Previous: ${previous.title}` },
    }),
    ...(next && { next: { href: `#${next.id}`, label: `Next: ${next.title}` } }),
  };
};

export const readers = [
  {
    value: 'store',
    title: 'I work in a store',
    text: 'Find what the service does and what to do with a late order.',
    link: { href: '#about', label: 'Read part 1' },
  },
  {
    value: 'developer',
    title: 'I build the service',
    text: 'Start the service on your computer in 4 steps.',
    link: { href: '#set-up', label: 'Go to part 2' },
  },
  {
    value: 'owner',
    title: 'I own the numbers',
    text: 'See the time of a page and each test case with its result.',
    link: { href: '#results', label: 'Open part 6' },
  },
];

const groupsFrom = (page: string): SearchDialogProps['groups'] => [
  {
    label: 'Parts',
    items: parts.flatMap(({ id, number, title, items }) => [
      { label: `${number} ${title}`, href: `${page}#${id}`, filter: 'part' },
      ...(id === 'faq' ? [] : items).map((item) => ({
        label: `${item.number} ${item.label}`,
        href: `${page}#${item.id}`,
        context: title,
        filter: 'part',
      })),
    ]),
  },
  {
    label: 'Commands',
    items: commands.map(({ command, task }) => ({
      label: command,
      href: `${page}#${rowId(command)}`,
      context: task,
      filter: 'command',
    })),
  },
  {
    label: 'Questions',
    items: questions.map(({ id, title }, index) => ({
      label: `${numberOfQuestion(index)} ${title}`,
      href: `${page}#${id}`,
      filter: 'question',
    })),
  },
  {
    label: 'Test cases',
    items: cases.map(({ name, order }) => ({
      label: name,
      href: `${page}#${caseId(name)}`,
      context: order,
      filter: 'case',
    })),
  },
  {
    label: 'Documents',
    items: documents.map(({ name, label }) => ({
      label,
      href: documentHref(name),
      filter: 'document',
    })),
  },
];

export const searchId = 'docs-search';

export const searchFor = (isHome: boolean): SearchDialogProps => ({
  label: 'Search the docs',
  fieldLabel: 'Search parts, commands and questions',
  closeLabel: 'Close the search',
  resultsLabel: 'Results',
  count: 'Results: {shown}',
  emptyText: 'Nothing matches. Try a command or the title of a part.',
  controlKey: 'Ctrl',
  filtersLabel: 'Type of result',
  filters: [
    { value: '', label: 'All' },
    { value: 'part', label: 'Parts' },
    { value: 'command', label: 'Commands' },
    { value: 'question', label: 'Questions' },
    { value: 'case', label: 'Test cases' },
    { value: 'document', label: 'Documents' },
  ],
  groups: groupsFrom(isHome ? '' : homeHref),
  omitButton: true,
  markFirst: true,
});

export const pageFoot = {
  name: 'Store orders docs',
  version: {
    text: 'Built from commit {version} of {date}',
    label: 'a1b2c3d',
    href: 'https://example.com/store-orders/commit/a1b2c3d',
    date: '2026-12-18',
  },
  topLabel: 'Back to top',
  topHref: '#main',
};
