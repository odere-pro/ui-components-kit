import type { ReactNode } from 'react';
import type { CardGridProps } from '@odere-pro/ui-components-kit-core';
import CardGrid from '../components/CardGrid/CardGrid.tsx';

export default function StoryCards(given: CardGridProps & Record<string, unknown>) {
  const values = given.items.map(({ value }) => value);
  const props = Object.fromEntries(
    Object.entries(given).filter(([name]) => !values.includes(name)),
  ) as CardGridProps;
  return <CardGrid {...props} card={({ value }) => given[value] as ReactNode} />;
}
