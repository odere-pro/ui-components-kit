import './colour.css';
import KitSwatch from '../../kit/KitSwatch.tsx';
import BothModes from './BothModes.tsx';

type Props = {
  list: readonly { colour: string; name: string; note: string }[];
};

export default function Swatches({ list }: Props) {
  return (
    <div className="kit-swatches">
      {list.map((entry) => (
        <div key={entry.colour} className="colour-swatch">
          <KitSwatch {...entry} />
          <BothModes colour={entry.colour} />
        </div>
      ))}
    </div>
  );
}
