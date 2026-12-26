type Props = { items: string[] };

export default function StoryList({ items }: Props) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
