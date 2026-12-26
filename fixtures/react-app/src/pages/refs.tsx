import Sample from '../lib/Sample.tsx';
import { names, pairOf } from '../lib/samples.ts';

const held = new Set<string>();

const tell = () => {
  document.documentElement.dataset.held = String(held.size);
};

const refs = Object.fromEntries(
  names.map((name) => [
    name,
    (element: Element) => {
      element.setAttribute('data-referred', '');
      held.add(name);
      tell();
      return () => {
        held.delete(name);
        tell();
      };
    },
  ]),
);

export default function Refs() {
  return (
    <>
      <a data-next href="/none/">
        Next page
      </a>
      {names.map((name) => (
        <Sample key={name} name={name} values={{ ...pairOf(name)[0], ref: refs[name] }} />
      ))}
    </>
  );
}
