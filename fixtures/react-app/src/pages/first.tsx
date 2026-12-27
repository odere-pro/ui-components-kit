import Pair from '../lib/Pair.tsx';
import type { PageProps } from '../site.tsx';

export { names } from '../lib/samples.ts';

export default function First({ name }: PageProps) {
  return (
    <>
      <a data-next href={`/second/${name}/`}>
        Next page
      </a>
      <Pair name={name} />
    </>
  );
}
