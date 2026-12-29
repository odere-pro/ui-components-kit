import Section from '../components/Section/Section.tsx';

type Props = { paragraphs: string[]; prefix?: string; level?: 2 | 3; numbered?: boolean };

const parts = [
  { id: 'install', title: 'Install', number: '1.1' },
  { id: 'run', title: 'Run', number: '1.2' },
];

export default function SectionPair({ paragraphs, prefix = '', level, numbered = false }: Props) {
  const levels = level === undefined ? {} : { level };
  return parts.map(({ id, title, number }) => (
    <Section
      key={id}
      id={`${prefix}${id}`}
      title={title}
      {...levels}
      {...(numbered ? { number } : {})}
    >
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </Section>
  ));
}
