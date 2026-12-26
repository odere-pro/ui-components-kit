import './words.css';
import { wordsOf, type WordId } from './words.ts';

type Props = { terms?: readonly WordId[] };

export default function KitWords({ terms }: Props) {
  return (
    <dl className="kit-words">
      {wordsOf(terms).map(({ term, meaning }) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
