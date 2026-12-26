import Button from '../../Button/Button.tsx';

type Props = { items: string[] };

export default function StoryBarList({ items }: Props) {
  return (
    <>
      <Button label="Pages" aria-expanded="true" aria-controls="story-bar-list" />
      <ul
        id="story-bar-list"
        style={{ position: 'absolute', insetBlockStart: 55, insetInline: 0, margin: 0 }}
      >
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </>
  );
}
