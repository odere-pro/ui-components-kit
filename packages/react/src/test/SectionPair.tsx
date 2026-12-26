import Section from '../components/Section/Section.tsx';

type Props = { paragraphs: string[]; prefix?: string; level?: 2 | 3 };

const parts = [
  { id: 'install', title: 'Install' },
  { id: 'run', title: 'Run' },
];

export default function SectionPair({ paragraphs, prefix = '', level }: Props) {
  const levels = level === undefined ? {} : { level };
  return parts.map(({ id, title }) => (
    <Section key={id} id={`${prefix}${id}`} title={title} {...levels}>
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </Section>
  ));
}
