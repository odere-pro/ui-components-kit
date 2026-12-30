import type { AppNavProps } from '@odere-pro/ui-components-kit-core';
import reports from './reports.md?raw';
import sentOrders from './sent-orders.md?raw';

export const documents = [
  {
    name: 'sent-orders',
    label: 'Sent orders',
    group: 'Guides',
    story: 'document-page',
    text: sentOrders,
  },
  {
    name: 'reports',
    label: 'Reports',
    group: 'Reference',
    story: 'second-document',
    text: reports,
  },
] as const;

export type DocumentName = (typeof documents)[number]['name'];

const storyHref = (story: string): string => `./?path=/story/examples-live-docs--${story}`;

export const homeHref = storyHref('default');

export const documentOf = (name: DocumentName) => {
  const found = documents.find((one) => one.name === name);
  if (found === undefined) throw new Error(`no document ${name}`);
  return found;
};

export const documentHref = (name: DocumentName): string => storyHref(documentOf(name).story);

export const documentLinks = (current: DocumentName): AppNavProps['items'] =>
  documents.map(({ name, label, group }) => ({
    label,
    group,
    href: documentHref(name),
    ...(name === current ? { current: true } : {}),
  }));
