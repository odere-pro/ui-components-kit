import type { ReactNode } from 'react';
import Part from '../../components/Part/Part.tsx';
import PartEnd from '../../components/PartEnd/PartEnd.tsx';
import PartMenu from '../../components/PartMenu/PartMenu.tsx';
import { endOf, part, type PartId } from './page.ts';

type Props = { id: PartId; children: ReactNode };

export default function DocsPart({ id, children }: Props) {
  const { number, title, items } = part(id);
  return (
    <Part id={id} number={number} kicker="" title={title} showNumber level={2}>
      <PartMenu label="In this part" navLabel={`In this part: ${title}`} items={items} />
      {children}
      <PartEnd {...endOf(id)} />
    </Part>
  );
}
