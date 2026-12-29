import type { PartMenuProps } from '@odere-pro/ui-components-kit-core';
import Part from '../../Part/Part.tsx';
import Section from '../../Section/Section.tsx';
import PartMenu from '../PartMenu.tsx';

export default function MenuPart({ menu }: { menu: PartMenuProps }) {
  return (
    <Part id="start" number="1" kicker="Part 1" title="Start">
      <PartMenu {...menu} />
      {menu.items.map(({ id, label }) => (
        <Section key={id} id={id} title={label}>
          <p>The steps for the store.</p>
        </Section>
      ))}
    </Part>
  );
}
