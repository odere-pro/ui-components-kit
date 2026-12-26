type Props = { start: string; end: string };

export default function StoryBar({ start, end }: Props) {
  return (
    <div style={{ display: 'flex', flex: 1, justifyContent: 'space-between' }}>
      <span>{start}</span>
      <span>{end}</span>
    </div>
  );
}
