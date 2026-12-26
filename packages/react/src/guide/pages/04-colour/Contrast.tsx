import './colour.css';
import KitContrast from '../../kit/KitContrast.tsx';
import KitContrastHelp from '../../kit/KitContrastHelp.tsx';
import { uses } from '../../kit/contrast.ts';
import { markPairs, textPairs } from './colours.ts';

const least = (use: 'text' | 'mark'): string => `${String(uses[use].need)}:1 or more`;
const groups = [
  {
    title: `Text: ${least('text')}`,
    text: 'These pairs are safe in both themes and both modes. On a wash or on a quiet button, take the text colour. There the muted colour can be too weak in the dark mode.',
    pairs: textPairs,
    use: 'text' as const,
  },
  {
    title: `Edges, icons and bars: ${least('mark')}`,
    text: 'Each series colour is safe too, on the page and on a card. The line colour is not: it is decoration only.',
    pairs: markPairs,
    use: 'mark' as const,
  },
];

export default function Contrast() {
  return (
    <>
      <KitContrastHelp />
      <div className="colour-pairs">
        {groups.map(({ title, text, pairs, use }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            {pairs.map((entry) => (
              <KitContrast key={entry.pair} {...entry} use={use} />
            ))}
            {use === 'mark' && (
              <KitContrast
                text="line"
                ground="page"
                pair="A field with an edge in the line colour. Take the subtle colour"
                use="mark"
              />
            )}
          </div>
        ))}
      </div>
    </>
  );
}
