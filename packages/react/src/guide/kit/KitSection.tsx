import type { ReactNode } from 'react';
import Section from '../../components/Section/Section.tsx';
import { useSection } from './page-sections.tsx';

type Props = { id: string; title: string; text?: string; children?: ReactNode };

export default function KitSection({ id, title, text, children }: Props) {
  useSection(id);
  return (
    <Section id={id} title={title}>
      <div className="kit-body">
        {text !== undefined && <p>{text}</p>}
        {children}
      </div>
    </Section>
  );
}
