import './value.css';
import { pathOf, pixelsOf } from './tokens.ts';

type Props = { size: string; named?: boolean };

export default function KitValue({ size, named = false }: Props) {
  return (
    <span className="kit-value">
      {`${String(pixelsOf(size))} px${named ? ' ' : ''}`}
      {named && <code>{pathOf(size)}</code>}
    </span>
  );
}
