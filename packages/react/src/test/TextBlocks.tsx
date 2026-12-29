import List from '../components/List/List.tsx';
import Quote from '../components/Quote/Quote.tsx';

type Props = { text: string };

export default function TextBlocks({ text }: Props) {
  return (
    <>
      <p>{text}</p>
      <List items={[{ text }]} />
      <Quote text={text} />
    </>
  );
}
