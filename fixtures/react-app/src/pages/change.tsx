import { useState } from 'react';
import Pair from '../lib/Pair.tsx';
import { countOf } from '../lib/samples.ts';
import type { PageProps } from '../site.tsx';

export { names } from '../lib/samples.ts';

export default function Change({ name }: PageProps) {
  const [index, setIndex] = useState(0);
  const [mounts, setMounts] = useState(0);
  const count = countOf(name);
  return (
    <>
      <button
        data-next-values
        data-count={count}
        onClick={() => setIndex((now) => (now + 1) % count)}
      >
        Next values
      </button>
      <button data-mount onClick={() => setMounts((now) => now + 1)}>
        Mount again
      </button>
      <Pair key={mounts} name={name} index={index} />
    </>
  );
}
